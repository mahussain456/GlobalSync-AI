import { getExchangeRate } from "@/lib/exchangeRates";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import {
  Calculator, Download, Send, Sparkles, FileText, Globe, DollarSign, Upload, Trash2, ShieldCheck, AlertCircle
} from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { toast } from "sonner";
import { fireAnalyticsEvent, markToolUsed } from "@/lib/analytics";
import { ToolHero, ToolSection, ToolFaq, RelatedTools, LinkList } from "@/components/tool/ToolPage";
import { getInvoiceSEO } from "@/lib/seo";

// Every statement below is checked against this page's own code: billing types,
// the 11 currencies in POPULAR_CURRENCIES, the 3-a-month browser limit, the
// "Powered by" line on free PDFs, and the shared live rate feed.
const INVOICE_HOW = [
  ["Add your details and your client's", "Your name or business, your client, and a short line about the work. There is no account to create."],
  ["Choose how you bill", "Hourly, monthly or per project. The builder multiplies quantity by rate and shows the amount due."],
  ["Pick the invoice currency and a second currency", "When they differ, the invoice adds a reference line in the second currency at the live mid-market rate, marked as before fees, so nobody has to look the rate up."],
  ["Download the PDF or send it", "The PDF is built in your browser. If you press Send, our mail service emails it to the address you enter."],
];

const INVOICE_FAQ = [
  { q: "Is this invoice generator really free?", a: "Yes. You can make three invoice PDFs a month in each browser with no account and no payment. Free PDFs carry a small Powered by GlobalSync AI line at the bottom." },
  { q: "Do I need to sign up?", a: "No. Open the page, fill it in and download the PDF. Nothing asks for an email address unless you choose to send the invoice by email." },
  { q: "Which currencies can I invoice in?", a: "USD, EUR, GBP, INR, PKR, PHP, NGN, CAD, AUD, AED and ZAR. To convert an amount into any of 160+ currencies, use the free currency converter." },
  { q: "Where does the reference exchange rate come from?", a: "From the same live mid-market feed as the currency converter, refreshed every minute and checked against a daily reference rate. Banks and payment apps add their own margin, so the amount that reaches you can be lower." },
  { q: "Does it add GST or VAT?", a: "No. The builder does not calculate tax. If your invoice needs a tax line or an export declaration, add it to the description and check the rules that apply to you." },
];

const INVOICE_GUIDES = [
  { to: "/guides/invoicing-international-clients-currency-guide", label: "Invoicing international clients", desc: "Currency, fees and timing" },
  { to: "/guides/invoice-us-client-from-pakistan", label: "Invoice a US client from Pakistan", desc: "Guide" },
  { to: "/guides/freelancer-rates-international-clients-currency", label: "What to charge international clients", desc: "Guide" },
  { to: "/freelance-rate", label: "Freelance rate calculators", desc: "By currency pair" },
];

const API = (process.env.REACT_APP_BACKEND_URL && process.env.NODE_ENV !== "production") ? `${process.env.REACT_APP_BACKEND_URL}/api` : "/api";

const POPULAR_CURRENCIES = ["USD", "EUR", "GBP", "INR", "PKR", "PHP", "NGN", "CAD", "AUD", "AED", "ZAR"];

export default function InvoicePage() {
  // Creator Info
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderCountry, setSenderCountry] = useState("US");

  // Client Info
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");

  // Invoice Details
  const [invoiceNumber, setInvoiceNumber] = useState("INV-001");
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split("T")[0]);
  const [dueDate, setDueDate] = useState("");
  const [description, setDescription] = useState("");
  const [hours, setHours] = useState(40);
  const [billingType, setBillingType] = useState("hourly");
  const quantityLabel = billingType === "hourly" ? "Hours" : billingType === "monthly" ? "Months" : "Projects";
  const rateLabel = billingType === "hourly" ? "Rate per Hour" : billingType === "monthly" ? "Monthly Rate" : "Project Fee";
  const [rate, setRate] = useState(50);

  // Currencies
  const [billingCurrency, setBillingCurrency] = useState("USD");
  const [payoutCurrency, setPayoutCurrency] = useState("USD");
  const [liveRate, setLiveRate] = useState(1);
  const [rateTimestamp, setRateTimestamp] = useState("");
  const [isLoadingRate, setIsLoadingRate] = useState(false);

  // Upgrade state
  const [isPaid, setIsPaid] = useState(false);
  const [customLogo, setCustomLogo] = useState(""); // base64 string

  // Invoice logs
  const [invoiceCount, setInvoiceCount] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);

  // Set default due date to Net 30
  useEffect(() => {
    const today = new Date();
    today.setDate(today.getDate() + 30);
    setDueDate(today.toISOString().split("T")[0]);
  }, []);

  // Load rate calculations and session states
  useEffect(() => {
    // Check paid state
    const paid = localStorage.getItem("gs_is_paid") === "true";
    setIsPaid(paid);

    // Pre-fill from rate converter cache if available
    const cachedRate = localStorage.getItem("gs_rate_amount");
    const cachedCurrency = localStorage.getItem("gs_rate_currency");
    if (cachedRate && Number.isFinite(Number(cachedRate)) && Number(cachedRate) >= 0) {
      setRate(Number(cachedRate));
      const type = localStorage.getItem("gs_rate_type");
      if (["monthly", "project"].includes(type)) { setBillingType(type); setHours(1); }
    }
    if (cachedCurrency) {
      setBillingCurrency(cachedCurrency);
      setPayoutCurrency(cachedCurrency);
    }

    // Load custom logo if paid
    if (paid) {
      const savedLogo = localStorage.getItem("gs_invoice_logo");
      if (savedLogo) setCustomLogo(savedLogo);
    }

    // Load monthly invoice count
    const monthKey = `gs_inv_count_${new Date().getMonth()}_${new Date().getFullYear()}`;
    const storedCount = localStorage.getItem(monthKey) || "0";
    setInvoiceCount(parseInt(storedCount, 10));

    // Prefill user details from onboarding
    const storedUser = localStorage.getItem("gs_user");
    if (storedUser) {
      try {
        const u = JSON.parse(storedUser);
        if (u.name && u.name !== "Guest") setSenderName(u.name.replace(" Owner", ""));
        if (u.email) setSenderEmail(u.email);
      } catch {}
    }
  }, []);

  // Increments monthly invoice count
  const incrementInvoiceCount = () => {
    const monthKey = `gs_inv_count_${new Date().getMonth()}_${new Date().getFullYear()}`;
    const nextCount = invoiceCount + 1;
    setInvoiceCount(nextCount);
    localStorage.setItem(monthKey, String(nextCount));
  };

  // Fetch next invoice number sequence from backend
  useEffect(() => {
    if (!senderEmail.trim()) return;

    const fetchNextInvoiceNumber = async () => {
      try {
        const res = await axios.get(`${API}/invoices/next-number`, {
          params: { email: senderEmail.trim() }
        });
        setInvoiceNumber(res.data.invoice_number);
      } catch {
        // Fallback local invoice number
        const year = new Date().getFullYear();
        const rand = Math.floor(1000 + Math.random() * 9000);
        setInvoiceNumber(`INV-${year}-${rand}`);
      }
    };
    fetchNextInvoiceNumber();
  }, [senderEmail]);

  useEffect(() => {
    let active = true;
    setIsLoadingRate(true);
    setLiveRate(null);
    getExchangeRate(billingCurrency, payoutCurrency).then(data => {
      if (active) {setLiveRate(data.rate); setRateTimestamp((data.isFallback ? "Cached · " : "") + data.source + " · " + data.date);}
    }).catch(error => { if (active) {setRateTimestamp(error.message); setLiveRate(null);} }).finally(() => { if (active) setIsLoadingRate(false); });
    return () => { active = false; };
  }, [billingCurrency, payoutCurrency]);

  // Handle Logo Upload
  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 80000) {
      toast.error("Logo must be smaller than 80KB.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setCustomLogo(reader.result);
      localStorage.setItem("gs_invoice_logo", reader.result);
      toast.success("Logo uploaded and saved to settings.");
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveLogo = () => {
    setCustomLogo("");
    localStorage.removeItem("gs_invoice_logo");
    toast.success("Logo removed.");
  };

  // Math Calculations
  const grossEarnings = hours * rate;

  const convertedGross = grossEarnings * liveRate;


  // Analytics triggers
  const fireInvoiceAnalytics = (action) => {
    markToolUsed("invoice");
    fireAnalyticsEvent("invoice_generated", {
      currency_pair: `${billingCurrency}/${payoutCurrency}`,
      has_fx_conversion: billingCurrency !== payoutCurrency,
      tier: isPaid ? "paid" : "free",
      action: action
    });
  };

  const fireUpgradeModalTrigger = (trigger) => {
    fireAnalyticsEvent("upgrade_modal_shown", {
      trigger: trigger
    });
  };

  const handleSimulatedUpgrade = () => { window.location.assign("/stripe-checkout"); };

  // PDF Generation Mechanics
  const buildPDF = () => {
    if (!Number.isFinite(grossEarnings) || hours <= 0 || rate < 0) throw new Error("Enter valid hours and a non-negative rate.");
    if (billingCurrency !== payoutCurrency && liveRate === null) throw new Error("Wait for a reference rate or use the billing currency before exporting.");
    const doc = new jsPDF({
      orientation: "portrait",
      unit: "mm",
      format: "a4"
    });

    // 210mm x 297mm A4 Dimensions
    // Draw background borders and clean accents
    doc.setFillColor(14, 42, 31); // gem-forest green accent bar at top
    doc.rect(0, 0, 210, 8, "F");

    // Title Section
    doc.setFont("helvetica", "bold");
    doc.setFontSize(26);
    doc.setTextColor(14, 42, 31);
    doc.text("INVOICE", 20, 28);

    // Custom Logo (Paid only)
    if (isPaid && customLogo) {
      try {
        doc.addImage(customLogo, "JPEG", 155, 15, 35, 18);
      } catch (err) {
        console.warn("Logo image drawing failed in PDF builder:", err);
      }
    }

    // Invoice Meta info
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(80, 80, 80);
    doc.text(`Invoice Number: ${invoiceNumber}`, 20, 36);
    doc.text(`Issue Date: ${issueDate}`, 20, 42);
    doc.text(`Due Date: ${dueDate}`, 20, 48);

    // Business details row
    doc.setDrawColor(229, 231, 235);
    doc.line(20, 54, 190, 54);

    // From / To sections
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(14, 42, 31);
    doc.text("FROM:", 20, 64);
    doc.text("BILL TO:", 110, 64);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);

    // Sender
    doc.text(senderName || "Your Name", 20, 70);
    doc.text(senderEmail || "your@email.com", 20, 75);
    doc.text(`Country: ${senderCountry}`, 20, 80);

    // Client
    doc.text(clientName || "Client Name", 110, 70);
    doc.text(clientEmail || "client@email.com", 110, 75);

    // Items table header
    doc.setFillColor(243, 244, 246);
    doc.rect(20, 92, 170, 8, "F");
    doc.setFont("helvetica", "bold");
    doc.setTextColor(14, 42, 31);
    doc.text("Item Description", 23, 97);
    doc.text(quantityLabel, 110, 97);
    doc.text("Rate", 140, 97);
    doc.text("Total", 170, 97);

    // Items table rows
    doc.setFont("helvetica", "normal");
    doc.setTextColor(80, 80, 80);
    doc.text(description || "Freelance Consultation Sync Services", 23, 110);
    doc.text(String(hours), 110, 110);
    doc.text(`${rate.toFixed(2)} ${billingCurrency}`, 140, 110);
    doc.text(`${grossEarnings.toFixed(2)} ${billingCurrency}`, 170, 110);

    doc.line(20, 116, 190, 116);

    // Financial calculations box
    doc.setFont("helvetica", "bold");
    doc.setTextColor(14, 42, 31);
    doc.text("Summary & Totals", 20, 130);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(80, 80, 80);

    let currentY = 138;
    doc.text(`Subtotal:`, 20, currentY);
    doc.text(`${grossEarnings.toFixed(2)} ${billingCurrency}`, 90, currentY);
    currentY += 6;

    doc.setFont("helvetica", "bold");
    doc.text("Amount due:", 20, currentY);
    doc.text(`${grossEarnings.toFixed(2)} ${billingCurrency}`, 90, currentY);
    currentY += 8;

    // Currency conversion details if applicable
    if (billingCurrency !== payoutCurrency) {
      doc.setDrawColor(200, 169, 106); // gold accent outline
      doc.setFillColor(244, 239, 230); // light gold/beige background
      doc.rect(20, currentY, 170, 18, "FD");

      doc.setFont("helvetica", "bold");
      doc.setTextColor(14, 42, 31);
      doc.text(`Reference conversion (before transfer fees)`, 24, currentY + 6);
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.text(`Exchange rate: 1 ${billingCurrency} = ${(liveRate === null ? "Unavailable" : liveRate.toFixed(4))} ${payoutCurrency} (Timestamp: ${rateTimestamp || "live"})`, 24, currentY + 11);
      doc.text(`Reference equivalent: ${convertedGross.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${payoutCurrency}`, 24, currentY + 15);

      doc.setFontSize(10);
      doc.setDrawColor(229, 231, 235); // restore border color
    }

    // Watermark branding (Removed for Paid)
    if (!isPaid) {
      doc.setFont("helvetica", "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(200, 169, 106); // gold watermark
      doc.text("Powered by GlobalSync AI. Invoice made free at globalsync-ai.com", 20, 275);
    }

    return doc;
  };

  // Export A4 PDF locally
  const handleExportPDF = () => {
    if (!isPaid && invoiceCount >= 3) {
      fireUpgradeModalTrigger("invoice_limit");
      toast.warning("Monthly limit reached (3 invoices in this browser). Pro upgrades are currently unavailable.", {
        action: {
          label: "View limits",
          onClick: () => handleSimulatedUpgrade()
        }
      });
      return;
    }

    setIsGenerating(true);
    try {
      const doc = buildPDF();
      doc.save(`${invoiceNumber}.pdf`);
      incrementInvoiceCount();
      fireInvoiceAnalytics("export");
      toast.success("PDF invoice generated successfully!");
    } catch (error) {
      toast.error(error.message || "Could not generate the PDF. Check the invoice details.");
    } finally {
      setIsGenerating(false);
    }
  };

  // Send PDF via Resend API
  const handleSendInvoiceEmail = async (e) => {
    e.preventDefault();
    if (!clientEmail.trim() || !clientName.trim()) {
      toast.error("Please provide client name and email address.");
      return;
    }
    if (!senderEmail.trim()) {
      toast.error("Please provide your sender email address.");
      return;
    }

    if (!isPaid && invoiceCount >= 3) {
      fireUpgradeModalTrigger("invoice_limit");
      toast.warning("Monthly limit reached (3 invoices in this browser). Pro upgrades are currently unavailable.", {
        action: {
          label: "View limits",
          onClick: () => handleSimulatedUpgrade()
        }
      });
      return;
    }

    setIsSending(true);
    try {
      const doc = buildPDF();
      // Generate base64 string
      const pdfBase64 = doc.output("datauristring").split(",")[1];

      const response = await axios.post(`${API}/invoices/send`, {
        sender_email: senderEmail.trim(),
        client_email: clientEmail.trim(),
        client_name: clientName.trim(),
        invoice_number: invoiceNumber,
        pdf_base64: pdfBase64
      });

      if (response.data?.success !== true) throw new Error('Unconfirmed delivery');
      incrementInvoiceCount();
      fireInvoiceAnalytics("email");
      toast.success(`Invoice ${invoiceNumber} successfully dispatched to ${clientEmail}!`);
    } catch (err) {
      const msg = err.response?.data?.detail || "Email delivery could not be confirmed. Download the PDF to send it yourself.";
      toast.error(msg);
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink relative flex flex-col justify-between">
      <SEOHead {...getInvoiceSEO({ faqs: INVOICE_FAQ })} />

      {/* Luxury Background Map */}
      <div className="hero-luxury-bg absolute top-0 left-0 right-0 h-[600px] pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 bg-wash z-10" />
        <div
          className="absolute inset-0 opacity-[0.10] mix-blend-screen"
          style={{
            backgroundImage: "url('/world-map-bg.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center 30%',
            maskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 75%)'
          }}
        />
      </div>

      <SiteNav />

      <main className="flex-1 w-full">
      <ToolHero wide title="Free Invoice Generator for Freelancers" intro="Prepare a clear client invoice with a billing total, a reference line in your client's currency at the live rate, and a downloadable PDF. Three free a month, no account.">
        {/* Builder Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Input Form */}
          <div onInputCapture={() => markToolUsed("invoice")} className="lg:col-span-6 bg-surface border border-line rounded-xl p-6  space-y-5">
            <h2 className="font-heading font-bold text-ink text-lg flex items-center gap-2 border-b border-line pb-4">
              <Calculator className="w-5 h-5 text-pine" /> Multi-Currency Invoice Line Details
            </h2>

            <div className="space-y-4">
              {/* Sender Info Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="invoicepage-field-1" className="text-quiet text-xs font-semibold mb-1 block uppercase">Your Name/Business</label>
                  <input id="invoicepage-field-1"
                    value={senderName}
                    onChange={e => setSenderName(e.target.value)}
                    placeholder="e.g. John Doe Consulting"
                    className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line"
                  />
                </div>
                <div>
                  <label htmlFor="invoicepage-field-2" className="text-quiet text-xs font-semibold mb-1 block uppercase">Your Email</label>
                  <input id="invoicepage-field-2"
                    type="email"
                    value={senderEmail}
                    onChange={e => setSenderEmail(e.target.value)}
                    placeholder="your@company.com"
                    className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line"
                  />
                </div>
              </div>

              {/* Country select for tax calculations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="invoicepage-field-3" className="text-quiet text-xs font-semibold mb-1 block uppercase">Your Country</label>
                  <select id="invoicepage-field-3"
                    value={senderCountry}
                    onChange={e => setSenderCountry(e.target.value)}
                    className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line cursor-pointer font-bold"
                  >
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom (Advisory Only)</option>
                    <option value="CA">Canada (Advisory Only)</option>
                    <option value="DE">Germany (Advisory Only)</option>
                    <option value="IN">India (Advisory Only)</option>
                    <option value="PK">Pakistan (Advisory Only)</option>
                    <option value="AE">United Arab Emirates (No Income Tax)</option>
                  </select>
                </div>
                <div>
                  <label className="text-quiet text-xs font-semibold mb-1 block uppercase flex items-center justify-between">
                    <span>Branding Logo</span>
                    {!isPaid && <span className="text-[9px] font-bold text-pine bg-gem-gold/10 px-1 rounded uppercase">Pro</span>}
                  </label>
                  {isPaid ? (
                    customLogo ? (
                      <div className="flex items-center justify-between bg-surface border border-line rounded-xl px-3 h-10">
                        <span className="text-[10px] text-quiet truncate font-bold">Logo Uploaded</span>
                        <button type="button" onClick={handleRemoveLogo} className="text-red-800 hover:text-red-800 p-1">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex items-center justify-center gap-1.5 h-10 border border-dashed border-line rounded-xl bg-surface text-quiet hover:border-line hover:bg-surface transition-all cursor-pointer text-xs font-bold">
                        <Upload className="w-4 h-4 text-pine" /> Upload Image
                        <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                      </label>
                    )
                  ) : (
                    <button
                      type="button"
                      onClick={handleSimulatedUpgrade}
                      className="w-full h-10 border border-dashed border-line rounded-xl bg-wash text-ink flex items-center justify-center gap-1.5 text-xs font-semibold opacity-60"
                    >
                      Upload custom logo (🔒 Pro Only)
                    </button>
                  )}
                </div>
              </div>

              {/* Client Info Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-line pt-4">
                <div>
                  <label className="text-quiet text-xs font-semibold mb-1 block uppercase">Client Name</label>
                  <input
                    aria-label="Client name" value={clientName}
                    onChange={e => setClientName(e.target.value)}
                    placeholder="Client Company Ltd."
                    className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line"
                  />
                </div>
                <div>
                  <label htmlFor="invoicepage-field-4" className="text-quiet text-xs font-semibold mb-1 block uppercase">Client Email</label>
                  <input id="invoicepage-field-4"
                    type="email"
                    value={clientEmail}
                    onChange={e => setClientEmail(e.target.value)}
                    placeholder="finance@client.com"
                    className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="invoice-billing-type" className="text-quiet text-xs font-semibold mb-1 block uppercase">Billing type</label>
                <select id="invoice-billing-type" value={billingType} onChange={e => { setBillingType(e.target.value); setHours(1); }} className="w-full h-10 px-2 bg-paper border border-line rounded-xl text-xs text-ink">
                  <option value="hourly">Hourly</option><option value="monthly">Monthly retainer</option><option value="project">Project fee</option>
                </select>
              </div>
              {/* Project line items details */}
              <div className="border-t border-line pt-4 space-y-3">
                <div>
                  <label htmlFor="invoicepage-field-5" className="text-quiet text-xs font-semibold mb-1 block uppercase">Work Description</label>
                  <input id="invoicepage-field-5"
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    placeholder="Freelance Consulting Sync Services"
                    className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="invoicepage-field-6" className="text-quiet text-xs font-semibold mb-1 block uppercase">{quantityLabel}</label>
                    <input id="invoicepage-field-6"
                      type="number"
                      value={hours}
                      onChange={e => setHours(Math.max(1, Number(e.target.value)))}
                      className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line"
                    />
                  </div>
                  <div>
                    <label htmlFor="invoicepage-field-7" className="text-quiet text-xs font-semibold mb-1 block uppercase">{rateLabel}</label>
                    <input id="invoicepage-field-7"
                      type="number"
                      value={rate}
                      onChange={e => setRate(Math.max(1, Number(e.target.value)))}
                      className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line"
                    />
                  </div>
                </div>
              </div>

              {/* Currency conversions */}
              <div className="grid grid-cols-2 gap-3 border-t border-line pt-4">
                <div>
                  <label htmlFor="invoicepage-field-8" className="text-quiet text-xs font-semibold mb-1 block uppercase">Billing Currency</label>
                  <select id="invoicepage-field-8"
                    value={billingCurrency}
                    onChange={e => setBillingCurrency(e.target.value)}
                    className="w-full h-10 px-2 bg-paper border border-line rounded-xl text-xs text-ink outline-none cursor-pointer"
                  >
                    {POPULAR_CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="invoicepage-field-9" className="text-quiet text-xs font-semibold mb-1 block uppercase">Client Currency (FX)</label>
                  <select id="invoicepage-field-9"
                    value={payoutCurrency}
                    onChange={e => setPayoutCurrency(e.target.value)}
                    className="w-full h-10 px-2 bg-paper border border-line rounded-xl text-xs text-ink outline-none cursor-pointer font-semibold"
                  >
                    {POPULAR_CURRENCIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-line pt-4">
                <div>
                  <label htmlFor="invoicepage-field-10" className="text-quiet text-xs font-semibold mb-1 block uppercase">Issue Date</label>
                  <input id="invoicepage-field-10"
                    type="date"
                    value={issueDate}
                    onChange={e => setIssueDate(e.target.value)}
                    className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line"
                  />
                </div>
                <div>
                  <label htmlFor="invoicepage-field-11" className="text-quiet text-xs font-semibold mb-1 block uppercase">Due Date</label>
                  <input id="invoicepage-field-11"
                    type="date"
                    value={dueDate}
                    onChange={e => setDueDate(e.target.value)}
                    className="w-full h-10 px-3 bg-paper border border-line rounded-xl text-xs text-ink outline-none focus:border-line"
                  />
                </div>
              </div>
            </div>

            {/* Action dispatch buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-line">
              <button
                type="button"
                onClick={handleExportPDF}
                disabled={isGenerating}
                className="flex-1 h-11 bg-surface border border-line text-quiet hover:text-ink hover:border-line rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download PDF
              </button>

              <button
                type="button"
                onClick={handleSendInvoiceEmail}
                disabled={isSending || !clientEmail}
                className="flex-1 h-11 btn-gradient text-gem-forest font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                {isSending ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4" /> Send Invoice</>}
              </button>
            </div>
          </div>

          {/* Right Column: Live Document Preview Panel */}
          <div className="lg:col-span-6 bg-surface border border-line rounded-xl p-6  space-y-4">
            <div className="flex justify-between items-center border-b border-line pb-3">
              <h2 className="font-heading font-bold text-ink text-lg flex items-center gap-2">
                <FileText className="w-5 h-5 text-pine" /> Real-Time Professional Invoice Preview
              </h2>
              {!isPaid && (
                <span className="text-[10px] text-quiet font-bold bg-surface border border-line px-2.5 py-0.5 rounded">
                  {invoiceCount}/3 Free Invoices
                </span>
              )}
            </div>

            {/* Simulated Light-Background A4 Sheet Paper */}
            <div className="bg-paper border border-line rounded-2xl p-6 text-slate-800 text-xs shadow-inner min-h-[520px] flex flex-col justify-between">
              <div className="space-y-6">

                {/* Header Row */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 leading-none">INVOICE</h3>
                    <p className="text-[10px] text-quiet font-mono mt-1">{invoiceNumber || "INV-2026-0001"}</p>
                    <div className="text-[9px] text-quiet mt-2 space-y-0.5">
                      <div>Issued: {issueDate}</div>
                      <div>Due: {dueDate}</div>
                    </div>
                  </div>

                  {/* Logo or Branded block */}
                  <div className="shrink-0">
                    {isPaid && customLogo ? (
                      <img src={customLogo} alt="Business logo" className="max-h-11 w-auto rounded object-contain border border-slate-100" />
                    ) : (
                      <div className="h-10 w-24 border border-dashed border-line rounded flex items-center justify-center text-[9px] text-slate-300 font-bold uppercase tracking-wider">
                        {senderName ? senderName.substring(0, 3) : "GS"} Logo
                      </div>
                    )}
                  </div>
                </div>

                {/* Sender & Receiver Address Details */}
                <div className="grid grid-cols-2 gap-4 border-t border-line pt-4 text-[10px]">
                  <div>
                    <span className="font-bold text-slate-900 block mb-1 text-[9px] uppercase tracking-wider">From:</span>
                    <div className="font-bold text-slate-800">{senderName || "Your Business Name"}</div>
                    <div className="text-quiet">{senderEmail || "your@email.com"}</div>
                    <div className="text-quiet">{senderCountry}</div>
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 block mb-1 text-[9px] uppercase tracking-wider">Bill To:</span>
                    <div className="font-bold text-slate-800">{clientName || "Client Business"}</div>
                    <div className="text-quiet">{clientEmail || "client@email.com"}</div>
                  </div>
                </div>

                {/* Line Items Table */}
                <div className="border border-line rounded-lg overflow-hidden text-[10px] ">
                  <div className="bg-slate-100 font-bold text-slate-800 flex border-b border-line py-1.5 px-3">
                    <span className="flex-1">Description</span>
                    <span className="w-12 text-center">{quantityLabel}</span>
                    <span className="w-20 text-right">Rate</span>
                    <span className="w-20 text-right">Total</span>
                  </div>
                  <div className="flex py-2 px-3 text-ink bg-white font-medium">
                    <span className="flex-1 truncate">{description || "Freelance Consultation Sync Services"}</span>
                    <span className="w-12 text-center">{hours}</span>
                    <span className="w-20 text-right">{rate.toFixed(2)} {billingCurrency}</span>
                    <span className="w-20 text-right">{grossEarnings.toFixed(2)} {billingCurrency}</span>
                  </div>
                </div>

                {/* Subtotal & Taxes breakdown */}
                <div className="border-t border-line pt-4 flex justify-end">
                  <div className="w-64 space-y-1.5 text-right font-medium text-[10px]">
                    <div className="flex justify-between text-quiet">
                      <span>Subtotal:</span>
                      <span>{grossEarnings.toFixed(2)} {billingCurrency}</span>
                    </div>

                    <div className="flex justify-between text-slate-900 font-bold border-t border-line pt-2">
                      <span>Amount due:</span><span>{grossEarnings.toFixed(2)} {billingCurrency}</span>
                    </div>

                  </div>
                </div>

                {/* Currency Conversion Display */}
                {billingCurrency !== payoutCurrency && liveRate !== null && (
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[10px] space-y-1 text-ink ">
                    <div className="font-bold text-slate-800">Reference conversion (before fees)</div>
                    <div className="text-[9px] text-quiet">
                      Converted at: 1 {billingCurrency} = {liveRate.toFixed(4)} {payoutCurrency}
                    </div>
                    <div className="font-bold text-indigo-700 mt-1">
                      Reference equivalent: {convertedGross.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {payoutCurrency}
                    </div>
                  </div>
                )}

              </div>

              {/* Watermark branding (Removed for Paid) */}
              {!isPaid && (
                <div className="pt-6 border-t border-line text-center text-[9px] text-quiet font-bold uppercase tracking-wider">
                  Powered by GlobalSync AI
                </div>
              )}
            </div>
          </div>

        </div>
      </ToolHero>

      <div className="tool-shell tool-body">
        <ToolSection id="invoice-how" title="How the invoice generator works">
          <ol className="tool-steps">
            {INVOICE_HOW.map(([t, d]) => <li key={t}><strong>{t}</strong><span>{d}</span></li>)}
          </ol>
        </ToolSection>

        <ToolSection id="invoice-guides" title="Getting paid by international clients" intro="Plain guides on currency, fees and what to put on the invoice.">
          <LinkList links={INVOICE_GUIDES} />
        </ToolSection>

        <ToolFaq faqs={INVOICE_FAQ} id="invoice-faq" />

        <RelatedTools links={[
          { to: "/currency-converter", label: "Currency converter" },
          { to: "/freelancer-rate-converter", label: "Freelance rate calculator" },
          { to: "/day-rate-calculator", label: "Day rate calculator" },
          { to: "/meeting-planner", label: "Meeting planner" },
          { to: "/guides", label: "Guides" },
        ]} />
      </div>
      </main>

      <SiteFooter />
    </div>
  );
}

// Simple loader icon
function Loader2({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  );
}

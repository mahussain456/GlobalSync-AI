import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft, BookOpen } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import { getStaticPageSEO } from "@/lib/seo";
import { GUIDES, CATEGORY_STYLES } from "@/data/guidesData";

const AUTHORS = {
  "ahmed-hussain": {
    name: "Ahmed Hussain",
    role: "Founder",
    bio: "Ahmed Hussain is the founder of GlobalSync AI. With over a decade of experience in software engineering and managing distributed international teams, he builds free tools for people who work across time zones and currencies.",
    avatar: "AH"
  }
};

export default function AuthorPage() {
  const { slug } = useParams();
  const author = AUTHORS[slug];

  if (!author) return <Navigate to="/guides" replace />;

  const seo = getStaticPageSEO(`author-${slug}`) || {
    rawTitle: `${author.name} | Author at GlobalSync AI`,
    description: `Read expert articles and remote work guides written by ${author.name}, ${author.role} at GlobalSync AI.`,
    canonical: `/authors/${slug}`,
    keywords: `${author.name}, author GlobalSync AI, remote work articles`,
    ogType: "profile",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "ProfilePage",
        "mainEntity": {
          "@type": "Person",
          "name": author.name,
          "description": author.bio,
          "jobTitle": author.role,
          "worksFor": {
            "@type": "Organization",
            "name": "GlobalSync AI"
          }
        }
      }
    ]
  };

  const authorPosts = GUIDES.filter(post => post.authorName === author.name);

  return (
    <div className="min-h-screen bg-paper text-ink relative">
      <SEOHead {...seo} />


      <SiteNav />

      <article className="max-w-4xl mx-auto px-6 pt-16 pb-12">
        <div className="bg-surface  rounded-xl border border-line p-8 flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
          <div className="w-32 h-32 bg-gem-gold/20 text-pine rounded-full flex items-center justify-center font-bold text-4xl shrink-0 border border-line">
            {author.avatar}
          </div>
          <div className="text-center md:text-left">
            <h1 className="font-heading text-4xl font-bold text-ink mb-2">
              About {author.name}: Founder of GlobalSync AI
            </h1>
            <div className="text-pine font-medium mb-4">{author.role}</div>
            <p className="text-quiet leading-relaxed max-w-2xl">
              {author.bio}
            </p>
          </div>
        </div>

        {/* Extended Bio and Experience Context Sections */}
        <div className="bg-surface  rounded-xl border border-line p-8 md:p-10 text-quiet text-sm leading-relaxed mb-12 space-y-6">
          <h2 className="font-heading text-2xl font-bold text-pine">Why I Built GlobalSync AI</h2>
          <p>
            Running teams split across North America, Europe and South Asia taught me how much time goes into time zone math. Missed meetings, invites set in the wrong zone and late-night calls were a weekly thing. I built GlobalSync AI so a distributed team can find a time and move on in a few seconds.
          </p>
          <p>
            Working as a contractor, I also saw how hard it is to price work for clients abroad. Bank margins, transfer fees and self-employment costs all eat into the number on the invoice. The rate and invoice tools here use the mid-market rate and show those costs plainly.
          </p>

          <h2 className="font-heading text-2xl font-bold text-pine pt-4">My Background & Expertise</h2>
          <p>
            The time zone tools use the IANA Time Zone Database, the same data your operating system uses, and exchange rates come from live market feeds checked against a daily reference rate.
          </p>
          <p>
            The AI question box only works out which tool you meant and what you typed into it. The answer is always calculated by the tool itself, never written by the AI.
          </p>
          <p>
            How the guides are researched and corrected is explained on the <Link to="/editorial-policy" className="text-pine hover:underline">Editorial Policy</Link> page. You can read more about the project on the <Link to="/about" className="text-pine hover:underline">About</Link> page, or send corrections and bug reports through the <Link to="/contact" className="text-pine hover:underline">Contact page</Link>.
          </p>
        </div>

        <h2 className="font-heading text-2xl font-bold text-ink mb-6 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-pine" /> Guides by {author.name}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {authorPosts.map(post => {
            const style = CATEGORY_STYLES[post.categoryColor];
            return (
              <Link
                key={post.slug}
                to={`/guides/${post.slug}`}
                className="bg-surface  rounded-xl border border-line p-6 hover:border-line transition-all group flex flex-col h-full"
              >
                <div className="mb-4">
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${style.badge} mb-3 inline-block`}>{post.category}</span>
                  <h3 className="font-bold text-lg text-ink leading-snug group-hover:text-quiet transition-colors mb-2">{post.title}</h3>
                  <p className="text-sm text-quiet line-clamp-2 leading-relaxed">{post.excerpt}</p>
                </div>
                <div className="mt-auto pt-4 border-t border-line flex items-center justify-between text-xs text-quiet">
                  <span>{post.publishDate}</span>
                  <span>{post.readTime}</span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-10 pt-6 border-t border-line">
          <Link to="/guides" className="flex items-center gap-2 text-sm text-quiet hover:text-ink transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to all guides
          </Link>
        </div>
      </article>

      <SiteFooter />
    </div>
  );
}

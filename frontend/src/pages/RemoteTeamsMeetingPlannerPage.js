import React from 'react';
import { Link } from "react-router-dom";
import { ArrowRight, Users, Clock } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import DesktopAppCTA from "@/components/DesktopAppCTA";
import { getStaticPageSEO } from "@/lib/seo";

export default function RemoteTeamsMeetingPlannerPage() {
  const seo = getStaticPageSEO("global-meeting-planner-for-remote-teams");
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink relative">
      <SEOHead {...seo} />


      <SiteNav />
      <main className="flex-1 max-w-4xl mx-auto px-6 pt-16 pb-12 w-full">
        <div className="mb-10 text-center">
          <h1 className="font-heading text-3xl md:text-5xl font-bold mb-4 text-ink">
            Global Meeting Planner for Remote Teams
          </h1>
          <p className="text-quiet text-lg max-w-2xl mx-auto">
            Stop guessing and start scheduling fair meetings. Our overlap calculator checks every city's working hours, so nobody is booked at 2 AM.
          </p>
          <Link
            to="/meeting-planner"
            className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-pine text-paper font-bold hover:opacity-90 transition-all "
          >
            <Users className="w-4 h-4" /> Go to Meeting Planner <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-surface  rounded-xl border border-line p-8 mb-12 ">
          <h2 className="text-2xl font-bold text-ink mb-4">How Remote Teams Schedule Fair Meetings</h2>
          <div className="prose meridian-prose max-w-none text-quiet">
            <p>
              With a team in New York, London and Tokyo, there is no time that suits everyone, so the real question is who takes the bad slot. If it is always the same people, the 7 AM and 10 PM calls add up and wear them down.
            </p>
            <h3 className="text-xl font-semibold text-ink mt-8 mb-3">1. Map the Overlap</h3>
            <p>
              Start by finding the hours when everyone is inside their normal working day, usually 9 AM to 5 PM local time. For some city combinations that window is a couple of hours. For others it does not exist.
            </p>
            <h3 className="text-xl font-semibold text-ink mt-8 mb-3">2. Rotate the Burden</h3>
            <p>
              If there is no shared window, rotate the meeting time so each region takes the early or late slot in turn, and write the rotation down so it actually happens.
            </p>
            <h3 className="text-xl font-semibold text-ink mt-8 mb-3">3. Let the Planner Check Every Slot</h3>
            <p>
              The meeting planner checks every 15-minute start time on the date you pick and only offers slots that fall inside everyone's working hours. If there is no such slot, it says so instead of quietly suggesting one at 2 AM.
            </p>
            <h3 className="text-xl font-semibold text-ink mt-8 mb-3">Related resources</h3>
            <ul>
              <li><Link to="/meeting-overlap/us-india" className="text-pine hover:text-pine">Best time for US and India meetings</Link></li>
              <li><Link to="/guides/best-timezone-tools-remote-teams-2026" className="text-pine hover:text-pine">Best time zone tools for remote teams</Link></li>
              <li><Link to="/methodology" className="text-pine hover:text-pine">How our overlap recommendations work</Link></li>
            </ul>
          </div>
        </div>
      </main>
      <DesktopAppCTA placement="remote_teams_meeting_planner" />
      <SiteFooter />
    </div>
  );
}

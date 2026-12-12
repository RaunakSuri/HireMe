import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { ArrowRight, Building2 } from "lucide-react";

const LatestJobs = () => {
  const { allJobs } = useSelector((store) => store.jobSlice);
  const featuredJob = allJobs?.[0];

  return (
    <section className="bg-[#F4F4F2] py-16 lg:py-20" id="jobs">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col items-start gap-6">
            <div className="inline-flex items-center gap-2.5 bg-white border-2 border-[#0A0A0A] px-4 py-1.5 shadow-[2px_2px_0px_#0A0A0A] rounded-[2px]">
              <span className="w-2 h-2 bg-[#EE344A] inline-block hero-pulse-dot" />
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
                Opportunities Waiting For You
              </span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold leading-[1.05] tracking-[-0.03em] text-[#0A0A0A]">
              Your Next Big
              <br />
              Opportunity
              <br />
              Starts Here<span className="text-[#EE344A]">.</span>
            </h2>

            <p className="text-base text-[#525252] max-w-xl leading-relaxed">
              Discover opportunities, connect with ambitious companies and build
              a career that moves you forward.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to="/jobs"
                className="neo-btn-crimson px-6 py-3.5 text-xs inline-flex items-center gap-2"
              >
                Explore Jobs <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/browse"
                className="neo-btn-outline px-6 py-3.5 text-xs shadow-[4px_4px_0px_#0A0A0A] hover:bg-[#F6D8DC]"
              >
                Browse Companies
              </Link>
            </div>
          </div>

          {/* Right Column: Asymmetric Floating Interface Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
            {/* 1. Featured Opportunity Card */}
            <div className="sm:col-span-12 lg:col-span-11 lg:ml-auto w-full neo-card-hover p-6 hero-float-1">
              <div className="flex items-start justify-between gap-3 mb-5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-[#0A0A0A] text-white flex items-center justify-center border-2 border-[#0A0A0A] font-bold text-sm shrink-0">
                    {featuredJob?.company?.name?.slice(0, 1)?.toUpperCase() ||
                      "K"}
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#0A0A0A] truncate">
                      {featuredJob?.company?.name || "KINETIX LABS"}
                    </p>
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#525252] truncate">
                      {featuredJob?.location || "Bengaluru, IN"}
                    </p>
                  </div>
                </div>
                <span className="neo-badge bg-[#F6D8DC] text-[#0A0A0A] px-2.5 py-1 shrink-0">
                  {featuredJob?.jobType || "FULL-TIME"}
                </span>
              </div>

              <h3 className="text-xl font-bold text-[#0A0A0A] mb-5 line-clamp-1">
                {featuredJob?.title || "Senior Frontend Engineer"}
              </h3>

              <div className="flex items-center justify-between pt-3 border-t-2 border-[#0A0A0A]">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252]">
                  Featured Role
                </span>
                <Link
                  to={
                    featuredJob?._id
                      ? `/description/${featuredJob._id}`
                      : "/jobs"
                  }
                  className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#EE344A] hover:underline underline-offset-4 inline-flex items-center gap-1"
                >
                  View Opportunity →
                </Link>
              </div>
            </div>

            {/* 2. Career Journey Card */}
            <div className="sm:col-span-6 neo-card-hover p-5 hero-float-2">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#525252]">
                  Career Journey
                </span>
                <span className="w-2 h-2 bg-[#EE344A] inline-block" />
              </div>
              <p className="text-lg font-bold text-[#0A0A0A] mb-4">
                Application Status
              </p>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                  <span className="text-[#0A0A0A]">01. Applied</span>
                  <span className="text-[#EE344A]">✓</span>
                </div>
                <div className="w-full h-2 bg-[#E5E5E2] border border-[#0A0A0A]">
                  <div className="w-2/3 h-full bg-[#EE344A]" />
                </div>
                <div className="flex items-center justify-between font-mono text-[11px] text-[#525252] pt-1">
                  <span className="text-[#0A0A0A] font-bold">Screening</span>
                  <span>→</span>
                  <span>Interview</span>
                </div>
              </div>
            </div>

            {/* 3. Company Discovery Card */}
            <div className="sm:col-span-6 sm:mt-6 bg-[#F6D8DC] border-2 border-[#0A0A0A] rounded-[2px] shadow-[4px_4px_0px_#0A0A0A] p-5 hero-float-3 transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
                  Verified Teams
                </span>
                <Building2 className="h-4 w-4 text-[#0A0A0A]" />
              </div>
              <p className="text-sm text-[#0A0A0A] leading-relaxed mb-4">
                Explore verified engineering &amp; design teams hiring directly.
              </p>
              <Link
                to="/browse"
                className="font-mono text-xs font-bold uppercase tracking-[0.06em] text-[#0A0A0A] hover:underline underline-offset-4 inline-flex items-center gap-1"
              >
                Explore companies →
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Strip: Three-Column Value Proposition */}
        <div className="mt-14 pt-6 border-t-2 border-[#0A0A0A] grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0">
          <div className="md:pr-6 md:border-r-2 border-[#0A0A0A] flex items-center gap-3">
            <span className="text-2xl font-bold text-[#EE344A] font-heading">
              01
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              — Discover Opportunities
            </span>
          </div>
          <div className="md:px-6 md:border-r-2 border-[#0A0A0A] flex items-center gap-3">
            <span className="text-2xl font-bold text-[#EE344A] font-heading">
              02
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              — Connect With Companies
            </span>
          </div>
          <div className="md:pl-6 flex items-center gap-3">
            <span className="text-2xl font-bold text-[#EE344A] font-heading">
              03
            </span>
            <span className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              — Build Your Career
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LatestJobs;

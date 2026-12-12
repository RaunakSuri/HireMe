import { ArrowRight, Search } from "lucide-react";
import { Button } from "../ui/button";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";
import { useNavigate } from "react-router-dom";

const HeroSection = () => {
  const [query, setQuery] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = () => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section className="bg-white border-b-2 border-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left 7 Columns — Swiss Editorial Hero */}
        <div className="lg:col-span-7">
          <div className="flex items-center gap-3 mb-3">
            <span className="swiss-eyebrow text-[#EE344A]">
              N° 01 — HireMe Job Portal
            </span>
          </div>
          <div className="w-full h-[2px] bg-[#0A0A0A] mb-8" />

          <h1 className="text-5xl sm:text-6xl font-bold leading-[1.02] tracking-[-0.04em] text-[#0A0A0A]">
            Search, Apply &amp;
            <br />
            Get Your Dream
            <br />
            Job<span className="text-[#EE344A]">.</span>
          </h1>

          <p className="mt-6 text-base text-[#525252] max-w-lg leading-relaxed">
            A precision-built career platform connecting ambitious talent with
            modern teams. No clutter, no noise — just verified roles and fast
            applications.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-xl">
            <div className="flex flex-1 items-center neo-input px-3 h-12">
              <Search className="h-4 w-4 text-[#525252] mr-2 shrink-0" />
              <input
                type="text"
                placeholder="Find your dream job..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") searchJobHandler();
                }}
                className="outline-none border-none w-full text-sm bg-transparent text-[#0A0A0A] placeholder:text-[#525252]"
              />
            </div>
            <Button
              onClick={searchJobHandler}
              className="neo-btn-black h-12 px-6 text-xs shrink-0"
            >
              Search <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right 5 Columns — Swiss Modular Grid Composition */}
        <div className="lg:col-span-5 bg-[#F4F4F2] border-2 border-[#0A0A0A] shadow-[6px_6px_0px_#0A0A0A] p-6">
          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-5 bg-[#0A0A0A] text-white p-5 flex flex-col justify-between min-h-[140px]">
              <span className="swiss-eyebrow text-[#F6D8DC]">01</span>
              <div>
                <p className="text-3xl font-bold tracking-tight">12K+</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-neutral-300 mt-1">
                  Active Openings
                </p>
              </div>
            </div>
            <div className="col-span-7 flex flex-col gap-4">
              <div className="bg-[#EE344A] text-white p-4 border-2 border-[#0A0A0A]">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.08em]">
                  Fast Apply
                </p>
                <p className="text-lg font-bold mt-1 leading-tight">
                  One-click applications
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 flex-1">
                <div className="bg-[#D9D9D6] border border-[#0A0A0A] p-3 flex items-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-bold">
                    Grid
                  </span>
                </div>
                <div className="bg-white border-2 border-[#0A0A0A] p-3 flex items-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] font-bold">
                    12 Col
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-[2px] bg-[#0A0A0A] my-4" />

          <div className="grid grid-cols-12 gap-4">
            <div className="col-span-6 bg-white border-2 border-[#0A0A0A] p-5 min-h-[110px] flex flex-col justify-between">
              <span className="swiss-eyebrow text-[#525252]">Roles</span>
              <p className="font-bold text-lg text-[#0A0A0A]">
                Verified Companies
              </p>
            </div>
            <div className="col-span-6 flex flex-col gap-4">
              <div className="bg-[#0A0A0A] text-white p-3 font-mono text-[11px] uppercase tracking-[0.08em] font-bold">
                Direct Hiring
              </div>
              <div className="bg-[#F6D8DC] border-2 border-[#0A0A0A] p-3 flex-1 flex items-center justify-between">
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.08em]">
                  Live Status
                </span>
                <span className="h-2.5 w-2.5 bg-[#EE344A] border border-[#0A0A0A]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import Job from "../shared/Job";
import { useDispatch, useSelector } from "react-redux";
import useGetAllJobs from "../hooks/useGetAllJobs";
import { setSearchedQuery } from "@/redux/jobSlice";

const Browse = () => {
  useGetAllJobs();
  const { allJobs } = useSelector((store) => store.jobSlice);
  const dispatch = useDispatch();

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, [dispatch]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="pb-4 border-b-2 border-[#0A0A0A] mb-8 flex items-end justify-between">
          <div>
            <span className="swiss-eyebrow text-[#EE344A]">
              Search — Directory Results
            </span>
            <h1 className="font-bold text-3xl mt-1">
              Search Results<span className="text-[#EE344A]">.</span>
            </h1>
          </div>
          <span className="neo-badge bg-[#F6D8DC] px-3 py-1">
            {allJobs.length} Found
          </span>
        </div>

        {allJobs.length <= 0 ? (
          <div className="neo-card p-12 text-center">
            <p className="font-mono text-sm uppercase tracking-[0.06em] text-[#525252]">
              No matching jobs found.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allJobs.map((job) => {
              return <Job key={job._id} job={job} />;
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;

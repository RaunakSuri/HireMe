import React, { useEffect, useState } from "react";
import Navbar from "../shared/Navbar";
import FilterCard from "../shared/FilterCard";
import Job from "../shared/Job";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import useGetAllJobs from "../hooks/useGetAllJobs";
import { setSearchedQuery } from "@/redux/jobSlice";

const Jobs = () => {
  useGetAllJobs();
  const { allJobs, searchedQuery } = useSelector((store) => store.jobSlice);
  const [filterJobs, setFilterJobs] = useState(allJobs);
  const dispatch = useDispatch();

  useEffect(() => {
    return () => {
      dispatch(setSearchedQuery(""));
    };
  }, [dispatch]);

  useEffect(() => {
    if (searchedQuery) {
      const query = searchedQuery.toLowerCase();
      const filteredJobs = allJobs.filter((job) => {
        return (
          job?.title?.toLowerCase().includes(query) ||
          job?.description?.toLowerCase().includes(query) ||
          job?.location?.toLowerCase().includes(query)
        );
      });
      setFilterJobs(filteredJobs);
    } else {
      setFilterJobs(allJobs);
    }
  }, [allJobs, searchedQuery]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="pb-4 border-b-2 border-[#0A0A0A] mb-8 flex items-end justify-between">
          <div>
            <span className="swiss-eyebrow text-[#EE344A]">
              Directory — All Openings
            </span>
            <h1 className="text-3xl font-bold mt-1">
              Explore Jobs<span className="text-[#EE344A]">.</span>
            </h1>
          </div>
          <span className="neo-badge bg-white px-3 py-1">
            {filterJobs.length} Roles
          </span>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="w-full lg:w-[22%] shrink-0">
            <FilterCard />
          </div>
          {filterJobs.length <= 0 ? (
            <div className="flex-1 neo-card p-12 text-center h-fit">
              <p className="font-mono text-sm uppercase tracking-[0.06em] text-[#525252]">
                Jobs Not Found
              </p>
            </div>
          ) : (
            <div className="flex-1 pb-5">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filterJobs.map((job) => (
                  <motion.div
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.25 }}
                    key={job._id}
                    className="h-full"
                  >
                    <Job job={job} />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Jobs;

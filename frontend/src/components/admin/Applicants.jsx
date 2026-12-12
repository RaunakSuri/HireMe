import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import ApplicantsTable from "./ApplicantsTable";
import axios from "axios";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setAllApplicants } from "@/redux/applicationSlice";

const Applicants = () => {
  const params = useParams();
  const dispatch = useDispatch();
  const { applicants } = useSelector((store) => store.applicationSlice);

  useEffect(() => {
    const fetchAllApplicants = async () => {
      try {
        const res = await axios.get(
          `${APPLICATION_API_END_POINT}/${params.id}/applicants`,
          { withCredentials: true },
        );
        if (res.data.success) {
          dispatch(setAllApplicants(res.data.job));
        }
      } catch (error) {
        console.log(error);
      }
    };
    fetchAllApplicants();
  }, [params.id, dispatch]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="pb-4 border-b-2 border-[#0A0A0A] mb-8 flex items-end justify-between">
          <div>
            <span className="swiss-eyebrow text-[#EE344A]">
              Recruiter Console — Review
            </span>
            <h1 className="font-bold text-3xl mt-1">
              Applicants<span className="text-[#EE344A]">.</span>
            </h1>
          </div>
          <span className="neo-badge bg-[#F6D8DC] px-3 py-1">
            {applicants?.applications?.length || 0} Total
          </span>
        </div>
        <ApplicantsTable />
      </div>
    </div>
  );
};

export default Applicants;

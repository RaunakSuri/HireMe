import React, { useEffect, useState } from "react";
import axios from "axios";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useNavigate, useParams } from "react-router-dom";
import { APPLICATION_API_END_POINT, JOB_API_END_POINT } from "@/utils/constant";
import { setSingleJob } from "@/redux/jobSlice";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "../ui/toast";
import Navbar from "../shared/Navbar";
import { ArrowLeft, ArrowRight } from "lucide-react";

const JobDescription = () => {
  const params = useParams();
  const jobId = params.id;
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { singleJob } = useSelector((store) => store.jobSlice);
  const { user } = useSelector((store) => store.authSlice);

  const userId = user?._id || user?.userId;
  const isInitiallyApplied =
    singleJob?.applications?.some(
      (application) => application.applicant === userId,
    ) || false;
  const [isApplied, setIsApplied] = useState(isInitiallyApplied);

  const applyJobHandler = async () => {
    try {
      const res = await axios.get(
        `${APPLICATION_API_END_POINT}/apply/${jobId}`,
        { withCredentials: true },
      );
      if (res.data.success) {
        setIsApplied(true);
        const updateSingleJob = {
          ...singleJob,
          applications: [
            ...(singleJob?.applications || []),
            { applicant: userId },
          ],
        };
        dispatch(setSingleJob(updateSingleJob));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    const fetchSingleJob = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
          withCredentials: true,
        });

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
          setIsApplied(
            res.data.job.applications?.some(
              (application) => application.applicant === userId,
            ) || false,
          );
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchSingleJob();
  }, [jobId, dispatch, userId]);

  const specs = [
    { label: "Role", value: singleJob?.title },
    { label: "Company", value: singleJob?.company?.name },
    { label: "Location", value: singleJob?.location },
    {
      label: "Experience",
      value:
        singleJob?.experience !== undefined
          ? `${singleJob.experience} Years`
          : "",
    },
    { label: "Salary", value: singleJob?.salary ? `${singleJob.salary} LPA` : "" },
    {
      label: "Total Applicants",
      value: singleJob?.applications?.length ?? 0,
    },
    { label: "Posted Date", value: singleJob?.createdAt?.split("T")[0] },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 py-10">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#525252] hover:text-[#0A0A0A] mb-6 cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="neo-card p-8">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-6 border-b-2 border-[#0A0A0A]">
            <div>
              <span className="swiss-eyebrow text-[#EE344A]">
                N° 03 — Position Specification
              </span>
              <h1 className="font-bold text-4xl mt-2 tracking-[-0.03em] text-[#0A0A0A]">
                {singleJob?.title}
              </h1>
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-[#525252] mt-2">
                {singleJob?.company?.name} · {singleJob?.location}
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-5">
                <Badge
                  className="neo-badge bg-white text-[#0A0A0A] px-2.5 py-1"
                  variant="ghost"
                >
                  {singleJob?.position} Positions
                </Badge>
                <Badge
                  className="neo-badge bg-[#EE344A] text-white px-2.5 py-1"
                  variant="ghost"
                >
                  {singleJob?.jobType}
                </Badge>
                <Badge
                  className="neo-badge bg-[#F6D8DC] text-[#0A0A0A] px-2.5 py-1"
                  variant="ghost"
                >
                  {singleJob?.salary} LPA
                </Badge>
              </div>
            </div>

            <Button
              onClick={isApplied ? null : applyJobHandler}
              disabled={isApplied}
              className={`h-12 px-6 text-xs shrink-0 ${
                isApplied
                  ? "bg-[#E5E5E2] text-[#525252] border-2 border-[#0A0A0A] rounded-[2px] font-mono font-bold uppercase tracking-[0.06em] cursor-not-allowed"
                  : "neo-btn-crimson"
              }`}
            >
              {isApplied ? (
                "Already Applied"
              ) : (
                <>
                  Apply Now <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </div>

          <div className="mt-6">
            <h2 className="swiss-eyebrow text-[#0A0A0A] mb-3">Description</h2>
            <p className="text-sm text-[#525252] leading-relaxed bg-[#F4F4F2] border border-[#0A0A0A] p-4">
              {singleJob?.description}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#0A0A0A]">
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="p-4 border-r border-b border-[#0A0A0A] bg-white"
              >
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#525252]">
                  {spec.label}
                </p>
                <p className="font-bold text-base text-[#0A0A0A] mt-1">
                  {spec.value || "—"}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDescription;

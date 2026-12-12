import React from "react";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";

const LatestJobCard = ({ job }) => {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/description/${job._id}`)}
      className="h-full flex flex-col justify-between p-5 neo-card-hover cursor-pointer"
    >
      <div>
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#0A0A0A]">
          <div className="min-w-0">
            <h2 className="font-bold text-base truncate text-[#0A0A0A]">
              {job?.company?.name}
            </h2>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#525252] truncate mt-0.5">
              {job?.location || "India"}
            </p>
          </div>
          <span className="neo-badge bg-[#F4F4F2] px-2 py-0.5 text-[#0A0A0A] shrink-0">
            Open
          </span>
        </div>

        <div className="mt-4">
          <h1 className="font-bold text-lg line-clamp-1 text-[#0A0A0A]">
            {job?.title}
          </h1>
          <p className="text-sm text-[#525252] line-clamp-2 min-h-[2.5rem] mt-1.5 leading-snug">
            {job?.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-5 pt-4 border-t border-[#E5E5E2]">
        <Badge
          className="neo-badge bg-white text-[#0A0A0A] px-2 py-0.5"
          variant="ghost"
        >
          {job?.position} Positions
        </Badge>
        <Badge
          className="neo-badge bg-[#EE344A] text-white px-2 py-0.5"
          variant="ghost"
        >
          {job?.jobType}
        </Badge>
        <Badge
          className="neo-badge bg-[#F6D8DC] text-[#0A0A0A] px-2 py-0.5"
          variant="ghost"
        >
          {job?.salary} LPA
        </Badge>
      </div>
    </div>
  );
};

export default LatestJobCard;

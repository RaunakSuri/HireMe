import { Bookmark } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({ job }) => {
  const navigate = useNavigate();

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  };

  return (
    <div className="h-full flex flex-col justify-between p-5 neo-card-hover">
      <div>
        <div className="flex items-center justify-between pb-3 border-b border-[#0A0A0A]">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.06em] text-[#525252]">
            {daysAgoFunction(job?.createdAt) === 0
              ? "Today"
              : `${daysAgoFunction(job?.createdAt)} days ago`}
          </p>
          <Button
            variant="outline"
            className="h-8 w-8 rounded-[2px] border-2 border-[#0A0A0A] bg-white hover:bg-[#F6D8DC]"
            size="icon"
          >
            <Bookmark className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-3 my-4">
          <div className="shrink-0 border-2 border-[#0A0A0A] rounded-[2px] bg-[#F4F4F2] p-1">
            <Avatar className="rounded-[0px] h-9 w-9">
              <AvatarImage
                src={
                  job?.company?.logo ||
                  "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg"
                }
                className="rounded-[0px] object-cover"
              />
              <AvatarFallback className="rounded-[0px] bg-[#F6D8DC] font-mono text-xs font-bold">
                {job?.company?.name?.slice(0, 2)?.toUpperCase() || "CO"}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="min-w-0">
            <h1 className="font-bold text-base truncate text-[#0A0A0A]">
              {job?.company?.name}
            </h1>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#525252] truncate">
              {job?.location || "India"}
            </p>
          </div>
        </div>

        <div>
          <h1 className="font-bold text-lg my-1.5 line-clamp-1 text-[#0A0A0A]">
            {job?.title}
          </h1>
          <p className="text-sm text-[#525252] line-clamp-2 min-h-[2.5rem] leading-snug">
            {job?.description}
          </p>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-[#E5E5E2]">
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
        <div className="flex items-center gap-3 mt-4">
          <Button
            onClick={() => navigate(`/description/${job._id}`)}
            variant="outline"
            className="neo-btn-outline flex-1 h-9 text-[11px]"
          >
            Details
          </Button>
          <Button className="neo-btn-black flex-1 h-9 text-[11px]">
            Save For Later
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Job;

import { Bookmark } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";
import { Avatar, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import { useNavigate } from "react-router-dom";

const Job = ({ job }) => {
  const navigate = useNavigate();
  // const jobId = 1087643384950;

  const daysAgoFunction = (mongodbTime) => {
    const createdAt = new Date(mongodbTime);
    const currentTime = new Date();
    const timeDifference = currentTime - createdAt;
    return Math.floor(timeDifference / (1000 * 24 * 60 * 60));
  };
  return (
    <div className="h-full flex flex-col justify-between p-5 rounded-md shadow-xl bg-white border border-gray-100">
      <div>
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            {daysAgoFunction(job?.createdAt) === 0
              ? "Today"
              : `${daysAgoFunction(job?.createdAt)} days ago`}
          </p>
          <Button variant="outline" className="rounded-full" size="icon">
            <Bookmark />
          </Button>
        </div>

        <div className="flex items-center gap-2 my-2">
          <Button
            variant="outline"
            className="flex items-center gap-2 my-2 rounded-full"
            size="icon"
          >
            <Avatar>
              <AvatarImage
                src={
                  job?.company?.logo ||
                  "https://media.wired.com/photos/5926ffe47034dc5f91bed4e8/3:2/w_2560%2Cc_limit/google-logo.jpg"
                }
              />
            </Avatar>
          </Button>
          <div className="min-w-0">
            <h1 className="font-medium text-lg truncate">
              {job?.company?.name}
            </h1>
            <p className="text-sm text-gray-500 truncate">
              {job?.location || "India"}
            </p>
          </div>
        </div>

        <div>
          <h1 className="font-bold text-lg my-2 line-clamp-1">{job?.title}</h1>
          <p className="text-sm text-gray-600 line-clamp-2 min-h-[2.5rem]">
            {job?.description}
          </p>
        </div>
      </div>

      <div>
        <div className="flex flex-wrap items-center gap-2 mt-4">
          <Badge
            className="text-blue-700 font-bold border border-gray-400"
            variant="ghost"
          >
            {job?.position} Positions
          </Badge>
          <Badge
            className="text-[#F83002] font-bold border border-gray-400"
            variant="ghost"
          >
            {job?.jobType}
          </Badge>
          <Badge
            className="text-[#7209b7] font-bold border border-gray-400"
            variant="ghost"
          >
            {job?.salary} LPA
          </Badge>
        </div>
        <div className="flex items-center gap-4 mt-4">
          <Button
            onClick={() => navigate(`/description/${job._id}`)}
            variant="outline"
          >
            Details
          </Button>
          <Button className="bg-[#7209b7]">Save For Later</Button>
        </div>
      </div>
    </div>
  );
};

export default Job;

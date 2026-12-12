import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Button } from "../ui/button";
import { Contact, FileText, Mail, Pen } from "lucide-react";
import { Badge } from "../ui/badge";
import { Label } from "../ui/label";
import AppliedJobTable from "../shared/AppliedJobTable";
import UpdateProfileDialog from "./UpdateProfileDialog";
import { useSelector } from "react-redux";
import useGetAppliedJobs from "../hooks/useGetAppliedJobs";

const Profile = () => {
  useGetAppliedJobs();
  const [open, setOpen] = useState(false);
  const { user } = useSelector((store) => store.authSlice);
  const isResume = Boolean(user?.profile?.resume);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-10 space-y-8">
        <div className="neo-card p-8">
          <div className="flex items-start justify-between gap-4 pb-6 border-b-2 border-[#0A0A0A]">
            <div className="flex items-center gap-5">
              <div className="border-2 border-[#0A0A0A] shadow-[3px_3px_0px_#0A0A0A] bg-[#F4F4F2]">
                <Avatar className="h-20 w-20 rounded-[0px]">
                  <AvatarImage
                    src={
                      user?.profile?.profilePhoto ||
                      "https://png.pngtree.com/png-clipart/20230927/original/pngtree-man-avatar-image-for-profile-png-image_13001882.png"
                    }
                    alt="Profile Image"
                    className="rounded-[0px] object-cover"
                  />
                  <AvatarFallback className="rounded-[0px] bg-[#F6D8DC] font-mono text-lg font-bold">
                    {user?.fullname?.slice(0, 2)?.toUpperCase() || "HM"}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div>
                <span className="swiss-eyebrow text-[#EE344A]">
                  Candidate Profile
                </span>
                <h1 className="font-bold text-2xl text-[#0A0A0A] mt-0.5">
                  {user?.fullname}
                </h1>
                <p className="text-sm text-[#525252] mt-1">
                  {user?.profile?.bio || "No bio added yet."}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setOpen(true)}
              className="neo-btn-outline h-10 w-10 shrink-0"
            >
              <Pen className="h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 border-b border-[#0A0A0A]">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="h-4 w-4 text-[#EE344A]" />
              <span className="font-medium text-[#0A0A0A]">{user?.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Contact className="h-4 w-4 text-[#EE344A]" />
              <span className="font-medium text-[#0A0A0A]">
                {user?.phoneNumber}
              </span>
            </div>
          </div>

          <div className="py-5 border-b border-[#0A0A0A]">
            <h2 className="swiss-eyebrow text-[#525252] mb-3">Skills</h2>
            <div className="flex flex-wrap items-center gap-2">
              {user?.profile?.skills?.length > 0 ? (
                user.profile.skills.map((item, index) => (
                  <Badge
                    key={index}
                    className="neo-badge bg-[#F4F4F2] text-[#0A0A0A] px-2.5 py-1"
                  >
                    {item.trim()}
                  </Badge>
                ))
              ) : (
                <span className="font-mono text-xs text-[#525252]">NA</span>
              )}
            </div>
          </div>

          <div className="pt-5">
            <Label className="swiss-eyebrow text-[#525252] block mb-2">
              Resume
            </Label>
            {isResume ? (
              <a
                target="_blank"
                rel="noreferrer"
                href={user?.profile?.resume}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#EE344A] hover:underline"
              >
                <FileText className="h-4 w-4" />
                {user?.profile?.resumeOrignalName || "View Resume PDF"}
              </a>
            ) : (
              <span className="font-mono text-xs text-[#525252]">NA</span>
            )}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold tracking-[-0.02em]">
              Applied Jobs<span className="text-[#EE344A]">.</span>
            </h2>
            <span className="swiss-eyebrow text-[#525252]">
              Application History
            </span>
          </div>
          <AppliedJobTable />
        </div>

        <UpdateProfileDialog open={open} setOpen={setOpen} />
      </div>
    </div>
  );
};

export default Profile;

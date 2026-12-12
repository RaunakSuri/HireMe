import React from "react";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { toast } from "../ui/toast";
import { APPLICATION_API_END_POINT } from "@/utils/constant";
import axios from "axios";

const shortlistingStatus = ["Accepted", "Rejected"];

const ApplicantsTable = () => {
  const { applicants } = useSelector((store) => store.applicationSlice);

  const statusHandler = async (status, id) => {
    try {
      const res = await axios.post(
        `${APPLICATION_API_END_POINT}/status/${id}/update`,
        { status },
        { withCredentials: true },
      );
      if (res.data.success) {
        toast.success(res.data.message);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  return (
    <div className="neo-card overflow-hidden">
      <Table>
        <TableCaption className="font-mono text-[11px] uppercase tracking-[0.06em] py-3 text-[#525252]">
          A list of your recent applied users
        </TableCaption>
        <TableHeader className="bg-[#F4F4F2] border-b-2 border-[#0A0A0A]">
          <TableRow className="border-none hover:bg-transparent">
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              FullName
            </TableHead>
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Email
            </TableHead>
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Contact
            </TableHead>
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Resume
            </TableHead>
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Date
            </TableHead>
            <TableHead className="text-right font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Action
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applicants?.applications?.length > 0 ? (
            applicants.applications.map((item) => (
              <TableRow
                key={item._id}
                className="border-b border-[#0A0A0A] hover:bg-[#F4F4F2]/60"
              >
                <TableCell className="font-bold text-[#0A0A0A]">
                  {item?.applicant?.fullname}
                </TableCell>
                <TableCell className="text-[#525252]">
                  {item?.applicant?.email}
                </TableCell>
                <TableCell className="font-mono text-xs">
                  {item?.applicant?.phoneNumber}
                </TableCell>
                <TableCell>
                  {item?.applicant?.profile?.resume ? (
                    <a
                      className="font-bold text-[#EE344A] cursor-pointer hover:underline"
                      href={item.applicant.profile.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {item?.applicant?.profile?.resumeOrignalName || "Resume"}
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#525252]">NA</span>
                  )}
                </TableCell>
                <TableCell className="font-mono text-xs text-[#525252]">
                  {item?.applicant?.createdAt?.split("T")[0]}
                </TableCell>
                <TableCell className="text-right cursor-pointer">
                  <Popover>
                    <PopoverTrigger className="p-1.5 border-2 border-transparent hover:border-[#0A0A0A] rounded-[2px]">
                      <MoreHorizontal className="h-4 w-4" />
                    </PopoverTrigger>
                    <PopoverContent className="w-36 neo-card p-2">
                      {shortlistingStatus.map((status, index) => (
                        <div
                          onClick={() => statusHandler(status, item?._id)}
                          key={index}
                          className="flex w-full items-center px-2 py-1.5 text-xs font-mono font-bold uppercase hover:bg-[#F4F4F2] cursor-pointer"
                        >
                          <span>{status}</span>
                        </div>
                      ))}
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow className="border-b border-[#0A0A0A]">
              <TableCell
                colSpan={6}
                className="text-center py-8 font-mono text-xs uppercase tracking-[0.06em] text-[#525252]"
              >
                No applicants yet.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ApplicantsTable;

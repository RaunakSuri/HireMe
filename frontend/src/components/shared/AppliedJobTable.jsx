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
import { Badge } from "../ui/badge";
import { useSelector } from "react-redux";

const AppliedJobTable = () => {
  const { allAppliedJobs } = useSelector((store) => store.jobSlice);
  return (
    <div className="neo-card overflow-hidden">
      <Table>
        <TableCaption className="font-mono text-[11px] uppercase tracking-[0.06em] py-3 text-[#525252]">
          A list of your applied jobs
        </TableCaption>
        <TableHeader className="bg-[#F4F4F2] border-b-2 border-[#0A0A0A]">
          <TableRow className="border-none hover:bg-transparent">
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Date
            </TableHead>
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Job Role
            </TableHead>
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Company
            </TableHead>
            <TableHead className="text-right font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Status
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {allAppliedJobs.length <= 0 ? (
            <TableRow className="border-b border-[#0A0A0A]">
              <TableCell
                colSpan={4}
                className="text-center py-8 font-mono text-xs uppercase tracking-[0.06em] text-[#525252]"
              >
                You haven&apos;t applied to any job yet.
              </TableCell>
            </TableRow>
          ) : (
            allAppliedJobs.map((appliedJob) => (
              <TableRow
                key={appliedJob._id}
                className="border-b border-[#0A0A0A] hover:bg-[#F4F4F2]/60"
              >
                <TableCell className="font-mono text-xs">
                  {appliedJob?.createdAt?.split("T")[0]}
                </TableCell>
                <TableCell className="font-bold text-[#0A0A0A]">
                  {appliedJob?.job?.title}
                </TableCell>
                <TableCell className="text-[#525252]">
                  {appliedJob?.job?.company?.name}
                </TableCell>
                <TableCell className="text-right">
                  <Badge
                    className={`neo-badge px-2.5 py-0.5 ${
                      appliedJob?.status === "rejected"
                        ? "bg-[#EE344A] text-white"
                        : appliedJob?.status === "pending"
                          ? "bg-[#F4F4F2] text-[#0A0A0A]"
                          : "bg-[#16A34A] text-white"
                    }`}
                  >
                    {appliedJob?.status?.toUpperCase()}
                  </Badge>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AppliedJobTable;

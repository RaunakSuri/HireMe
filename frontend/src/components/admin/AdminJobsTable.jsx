import React, { useEffect, useState } from "react";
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
import { Edit2, Eye, MoreHorizontal } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const AdminJobsTable = () => {
  const { allAdminJobs, searchJobByText } = useSelector(
    (store) => store.jobSlice,
  );
  const [filterJobs, setFilterJobs] = useState(allAdminJobs);
  const navigate = useNavigate();

  useEffect(() => {
    const filteredJobs = allAdminJobs.filter((job) => {
      if (!searchJobByText) {
        return true;
      }
      const query = searchJobByText.toLowerCase();
      return (
        job?.title?.toLowerCase().includes(query) ||
        job?.company?.name?.toLowerCase().includes(query)
      );
    });
    setFilterJobs(filteredJobs);
  }, [allAdminJobs, searchJobByText]);

  return (
    <div className="neo-card overflow-hidden">
      <Table>
        <TableCaption className="font-mono text-[11px] uppercase tracking-[0.06em] py-3 text-[#525252]">
          A list of your recent posted jobs
        </TableCaption>
        <TableHeader className="bg-[#F4F4F2] border-b-2 border-[#0A0A0A]">
          <TableRow className="border-none hover:bg-transparent">
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Company Name
            </TableHead>
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Role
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
          {filterJobs.length <= 0 ? (
            <TableRow className="border-b border-[#0A0A0A]">
              <TableCell
                colSpan={4}
                className="text-center py-8 font-mono text-xs uppercase tracking-[0.06em] text-[#525252]"
              >
                You haven&apos;t posted any job yet.
              </TableCell>
            </TableRow>
          ) : (
            filterJobs.map((job) => (
              <TableRow
                key={job._id}
                className="border-b border-[#0A0A0A] hover:bg-[#F4F4F2]/60"
              >
                <TableCell className="font-bold text-[#0A0A0A]">
                  {job?.company?.name}
                </TableCell>
                <TableCell>{job?.title}</TableCell>
                <TableCell className="font-mono text-xs text-[#525252]">
                  {job?.createdAt?.split("T")[0]}
                </TableCell>
                <TableCell className="text-right cursor-pointer">
                  <Popover>
                    <PopoverTrigger className="p-1.5 border-2 border-transparent hover:border-[#0A0A0A] rounded-[2px]">
                      <MoreHorizontal className="h-4 w-4" />
                    </PopoverTrigger>
                    <PopoverContent className="w-40 neo-card p-2">
                      <div
                        onClick={() =>
                          navigate(`/admin/companies/${job?.company?._id}`)
                        }
                        className="flex items-center gap-2 px-2 py-1.5 text-xs font-mono font-bold uppercase hover:bg-[#F4F4F2] cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </div>
                      <div
                        onClick={() =>
                          navigate(`/admin/jobs/${job._id}/applicants`)
                        }
                        className="flex items-center gap-2 px-2 py-1.5 text-xs font-mono font-bold uppercase hover:bg-[#F4F4F2] cursor-pointer mt-1"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Applicants</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;

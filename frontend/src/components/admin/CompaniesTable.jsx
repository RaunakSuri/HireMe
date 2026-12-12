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
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { MoreHorizontal, Edit2 } from "lucide-react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CompaniesTable = () => {
  const { companies, searchCompanyByText } = useSelector(
    (store) => store.companySlice,
  );
  const [filterCompany, setFilterCompany] = useState(companies);
  const navigate = useNavigate();

  useEffect(() => {
    const filteredCompany =
      companies.length >= 0 &&
      companies.filter((company) => {
        if (!searchCompanyByText) {
          return true;
        }
        return company?.name
          ?.toLowerCase()
          .includes(searchCompanyByText.toLowerCase());
      });
    setFilterCompany(filteredCompany || []);
  }, [companies, searchCompanyByText]);

  return (
    <div className="neo-card overflow-hidden">
      <Table>
        <TableCaption className="font-mono text-[11px] uppercase tracking-[0.06em] py-3 text-[#525252]">
          A list of your recent registered companies
        </TableCaption>

        <TableHeader className="bg-[#F4F4F2] border-b-2 border-[#0A0A0A]">
          <TableRow className="border-none hover:bg-transparent">
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Logo
            </TableHead>
            <TableHead className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
              Name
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
          {filterCompany.length <= 0 ? (
            <TableRow className="border-b border-[#0A0A0A]">
              <TableCell
                colSpan={4}
                className="text-center py-8 font-mono text-xs uppercase tracking-[0.06em] text-[#525252]"
              >
                You haven&apos;t registered any company yet.
              </TableCell>
            </TableRow>
          ) : (
            filterCompany.map((company) => (
              <TableRow
                key={company._id}
                className="border-b border-[#0A0A0A] hover:bg-[#F4F4F2]/60"
              >
                <TableCell>
                  <Avatar className="rounded-[2px] border-2 border-[#0A0A0A] h-9 w-9">
                    <AvatarImage
                      src={company?.logo}
                      className="rounded-[0px] object-cover"
                    />
                    <AvatarFallback className="rounded-[0px] bg-[#F6D8DC] font-mono text-xs font-bold">
                      {company?.name?.slice(0, 2)?.toUpperCase() || "CO"}
                    </AvatarFallback>
                  </Avatar>
                </TableCell>

                <TableCell className="font-bold text-[#0A0A0A]">
                  {company.name}
                </TableCell>
                <TableCell className="font-mono text-xs text-[#525252]">
                  {company?.createdAt?.split("T")[0]}
                </TableCell>

                <TableCell className="text-right cursor-pointer">
                  <Popover>
                    <PopoverTrigger className="p-1.5 border-2 border-transparent hover:border-[#0A0A0A] rounded-[2px]">
                      <MoreHorizontal className="h-4 w-4" />
                    </PopoverTrigger>

                    <PopoverContent className="w-36 neo-card p-2">
                      <div
                        onClick={() =>
                          navigate(`/admin/companies/${company._id}`)
                        }
                        className="flex items-center gap-2 px-2 py-1.5 text-xs font-mono font-bold uppercase hover:bg-[#F4F4F2] cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                        <span>Edit</span>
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

export default CompaniesTable;

import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSingleCompany } from "@/redux/companySlice";
import axios from "axios";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { toast } from "../ui/toast";

const CompanyCreate = () => {
  const navigate = useNavigate();
  const [companyName, setCompanyName] = useState("");
  const dispatch = useDispatch();

  const registerNewCompany = async () => {
    try {
      const res = await axios.post(
        `${COMPANY_API_END_POINT}/register`,
        { companyName },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        },
      );

      if (res?.data?.success) {
        dispatch(setSingleCompany(res.data.company));
        toast.success(res.data.message);
        const companyId = res?.data?.company?._id;
        navigate(`/admin/companies/${companyId}`);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || error.message);
    }
  };
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="neo-card p-8">
          <div className="pb-4 border-b-2 border-[#0A0A0A] mb-6">
            <span className="swiss-eyebrow text-[#EE344A]">
              Onboarding — Register Company
            </span>
            <h1 className="font-bold text-3xl mt-1">
              Your Company Name<span className="text-[#EE344A]">.</span>
            </h1>
            <p className="text-sm text-[#525252] mt-2">
              What would you like to name your company? You can update this
              later.
            </p>
          </div>

          <Label className="swiss-eyebrow text-[#525252] mb-2 block">
            Company Name
          </Label>
          <Input
            type="text"
            className="neo-input h-11"
            placeholder="Google, LeetCode etc."
            onChange={(e) => setCompanyName(e.target.value)}
          />

          <div className="flex items-center gap-3 mt-8">
            <Button
              variant="outline"
              className="neo-btn-outline h-11 px-6 text-xs"
              onClick={() => navigate("/admin/companies")}
            >
              Cancel
            </Button>
            <Button
              className="neo-btn-black h-11 px-6 text-xs"
              onClick={registerNewCompany}
            >
              Continue →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyCreate;

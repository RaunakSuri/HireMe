import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../shared/Navbar";
import { Button } from "../ui/button";
import { ArrowLeft, Loader2 } from "lucide-react";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { useNavigate, useParams } from "react-router-dom";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import { useSelector } from "react-redux";
import { toast } from "../ui/toast";
import useGetCompanyById from "../hooks/useGetCompanyById";

const CompanySetup = () => {
  const params = useParams();
  useGetCompanyById(params.id);
  const [input, setInput] = useState({
    name: "",
    description: "",
    website: "",
    location: "",
    file: null,
  });
  const navigate = useNavigate();
  const { singleCompany } = useSelector((store) => store.companySlice);
  const [loading, setLoading] = useState(false);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const changeFileHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", input.name);
    formData.append("description", input.description);
    formData.append("website", input.website);
    formData.append("location", input.location);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${COMPANY_API_END_POINT}/update/${params.id}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        },
      );
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/companies");
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (singleCompany) {
      setInput({
        name: singleCompany.name || "",
        description: singleCompany.description || "",
        website: singleCompany.website || "",
        location: singleCompany.location || "",
        file: null,
      });
    }
  }, [singleCompany]);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 py-10">
        <form onSubmit={submitHandler} className="neo-card p-8">
          <div className="flex items-center gap-4 pb-5 border-b-2 border-[#0A0A0A] mb-6">
            <Button
              type="button"
              variant="outline"
              className="neo-btn-outline h-10 px-3 text-xs"
              onClick={() => navigate("/admin/companies")}
            >
              <ArrowLeft className="h-4 w-4 mr-1" />
              Back
            </Button>
            <div>
              <span className="swiss-eyebrow text-[#EE344A]">
                Configuration
              </span>
              <h1 className="font-bold text-2xl">Company Setup</h1>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Company Name
              </Label>
              <Input
                type="text"
                name="name"
                className="neo-input h-11"
                value={input.name}
                onChange={changeEventHandler}
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Description
              </Label>
              <Input
                type="text"
                name="description"
                className="neo-input h-11"
                value={input.description}
                onChange={changeEventHandler}
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Website
              </Label>
              <Input
                type="text"
                name="website"
                className="neo-input h-11"
                value={input.website}
                onChange={changeEventHandler}
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Location
              </Label>
              <Input
                type="text"
                name="location"
                className="neo-input h-11"
                value={input.location}
                onChange={changeEventHandler}
              />
            </div>
            <div className="sm:col-span-2">
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Logo
              </Label>
              <Input
                type="file"
                accept="image/*"
                className="neo-input h-10 cursor-pointer"
                onChange={changeFileHandler}
              />
            </div>
          </div>

          {loading ? (
            <Button className="neo-btn-black w-full mt-6 h-11 text-xs" disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
            </Button>
          ) : (
            <Button type="submit" className="neo-btn-black w-full mt-6 h-11 text-xs">
              Update Company
            </Button>
          )}
        </form>
      </div>
    </div>
  );
};

export default CompanySetup;

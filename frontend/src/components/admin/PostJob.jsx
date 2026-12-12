import React, { useState } from "react";
import Navbar from "../shared/Navbar";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useSelector } from "react-redux";
import axios from "axios";
import { JOB_API_END_POINT } from "@/utils/constant";
import { toast } from "../ui/toast";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";

const PostJob = () => {
  const [input, setInput] = useState({
    title: "",
    description: "",
    requirements: "",
    salary: "",
    location: "",
    jobType: "",
    experience: "",
    position: 0,
    companyId: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { companies } = useSelector((store) => store.companySlice);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await axios.post(`${JOB_API_END_POINT}/post`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        toast.success(res.data.message);
        navigate("/admin/jobs");
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-10">
        <form onSubmit={submitHandler} className="neo-card p-8">
          <div className="pb-4 border-b-2 border-[#0A0A0A] mb-6">
            <span className="swiss-eyebrow text-[#EE344A]">
              Recruiter Console — Create
            </span>
            <h1 className="font-bold text-3xl mt-1">
              Post New Job<span className="text-[#EE344A]">.</span>
            </h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Title
              </Label>
              <Input
                type="text"
                name="title"
                value={input.title}
                onChange={changeEventHandler}
                className="neo-input h-11"
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Description
              </Label>
              <Input
                type="text"
                name="description"
                value={input.description}
                onChange={changeEventHandler}
                className="neo-input h-11"
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Requirements
              </Label>
              <Input
                type="text"
                name="requirements"
                placeholder="React, Node, MongoDB"
                value={input.requirements}
                onChange={changeEventHandler}
                className="neo-input h-11"
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Salary (LPA)
              </Label>
              <Input
                type="number"
                name="salary"
                value={input.salary}
                onChange={changeEventHandler}
                className="neo-input h-11"
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Location
              </Label>
              <Input
                type="text"
                name="location"
                value={input.location}
                onChange={changeEventHandler}
                className="neo-input h-11"
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Job Type
              </Label>
              <Input
                type="text"
                name="jobType"
                placeholder="Full Time / Remote"
                value={input.jobType}
                onChange={changeEventHandler}
                className="neo-input h-11"
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Experience Level (Years)
              </Label>
              <Input
                type="number"
                name="experience"
                value={input.experience}
                onChange={changeEventHandler}
                className="neo-input h-11"
              />
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                No of Positions
              </Label>
              <Input
                type="number"
                name="position"
                value={input.position}
                onChange={changeEventHandler}
                className="neo-input h-11"
              />
            </div>
            {companies.length > 0 && (
              <div className="sm:col-span-2">
                <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                  Select a Company
                </Label>
                <select
                  name="companyId"
                  value={input.companyId}
                  onChange={changeEventHandler}
                  className="neo-input w-full h-11 px-3 text-sm"
                >
                  <option value="">-- Select a Company --</option>
                  {companies.map((company) => (
                    <option key={company._id} value={company._id}>
                      {company.name}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
          {loading ? (
            <Button className="neo-btn-black w-full mt-6 h-11 text-xs" disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="neo-btn-black w-full mt-6 h-11 text-xs"
            >
              Post New Job →
            </Button>
          )}
          {companies.length === 0 && (
            <p className="font-mono text-xs text-[#EE344A] font-bold text-center mt-4">
              *Please register a company first before posting a job
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default PostJob;

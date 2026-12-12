import { Input } from "../ui/input";
import { Label } from "../ui/label";
import Navbar from "../shared/Navbar";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "../ui/toast";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setLoading } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";

function Signup() {
  const [input, setInput] = useState({
    fullname: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "",
    file: "",
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((store) => store.authSlice);

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
  const changeFileHandler = (e) => {
    setInput({ ...input, file: e.target.files?.[0] });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("password", input.password);
    formData.append("role", input.role);

    if (input.file) {
      formData.append("file", input.file);
    }
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true,
      });
      if (res.data.success) {
        navigate("/login");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="flex items-center justify-center max-w-7xl mx-auto px-6 py-12">
        <form
          onSubmit={submitHandler}
          className="w-full max-w-lg neo-card p-8"
        >
          <div className="pb-4 border-b-2 border-[#0A0A0A] mb-6">
            <span className="swiss-eyebrow text-[#EE344A]">
              Onboarding — New Account
            </span>
            <h1 className="font-bold text-3xl mt-1">
              Sign Up<span className="text-[#EE344A]">.</span>
            </h1>
          </div>

          <div className="my-4">
            <Label className="swiss-eyebrow text-[#525252] mb-2 block">
              Full Name
            </Label>
            <Input
              type="text"
              placeholder="Rohit"
              className="neo-input h-11"
              value={input.fullname}
              name="fullname"
              onChange={changeEventHandler}
            />
          </div>
          <div className="my-4">
            <Label className="swiss-eyebrow text-[#525252] mb-2 block">
              Email
            </Label>
            <Input
              type="email"
              placeholder="rohit@abc.com"
              className="neo-input h-11"
              value={input.email}
              name="email"
              onChange={changeEventHandler}
            />
          </div>
          <div className="my-4">
            <Label className="swiss-eyebrow text-[#525252] mb-2 block">
              Mobile Number
            </Label>
            <Input
              type="text"
              placeholder="988XXXXXX"
              className="neo-input h-11"
              value={input.phoneNumber}
              name="phoneNumber"
              onChange={changeEventHandler}
            />
          </div>
          <div className="my-4">
            <Label className="swiss-eyebrow text-[#525252] mb-2 block">
              Password
            </Label>
            <Input
              type="password"
              placeholder="••••••••"
              className="neo-input h-11"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end my-5">
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Role
              </Label>
              <RadioGroup className="flex flex-row gap-4">
                <div className="flex items-center gap-2">
                  <Input
                    type="radio"
                    name="role"
                    value="student"
                    id="signup-student"
                    className="cursor-pointer w-4 h-4 accent-[#EE344A]"
                    checked={input.role === "student"}
                    onChange={changeEventHandler}
                  />
                  <Label htmlFor="signup-student" className="cursor-pointer font-medium">
                    Student
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="radio"
                    name="role"
                    value="recruiter"
                    id="signup-recruiter"
                    className="cursor-pointer w-4 h-4 accent-[#EE344A]"
                    checked={input.role === "recruiter"}
                    onChange={changeEventHandler}
                  />
                  <Label htmlFor="signup-recruiter" className="cursor-pointer font-medium">
                    Recruiter
                  </Label>
                </div>
              </RadioGroup>
            </div>
            <div>
              <Label className="swiss-eyebrow text-[#525252] mb-2 block">
                Profile Image
              </Label>
              <Input
                accept="image/*"
                type="file"
                className="neo-input h-10 cursor-pointer"
                onChange={changeFileHandler}
              />
            </div>
          </div>
          {loading ? (
            <Button className="neo-btn-black w-full my-4 h-11 text-xs" disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="neo-btn-black w-full my-4 h-11 text-xs"
            >
              Create Account →
            </Button>
          )}

          <span className="text-sm text-[#525252]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-[#EE344A] hover:underline"
            >
              Login
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
}
export default Signup;

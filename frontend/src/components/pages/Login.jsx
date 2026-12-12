import { Input } from "../ui/input";
import { Label } from "../ui/label";
import Navbar from "../shared/Navbar";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "../ui/toast";
import { useDispatch, useSelector } from "react-redux";
import { setLoading, setUser } from "@/redux/authSlice";
import { Loader2 } from "lucide-react";

function Login() {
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

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      dispatch(setLoading(true));
      const res = await axios.post(
        `${USER_API_END_POINT}/login`,
        {
          email: input.email,
          password: input.password,
          role: input.role,
        },
        {
          withCredentials: true,
        },
      );

      if (res.data.success) {
        dispatch(setUser(res.data.user));
        navigate("/home");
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
      <div className="flex items-center justify-center max-w-7xl mx-auto px-6 py-14">
        <form
          className="w-full max-w-lg neo-card p-8"
          onSubmit={submitHandler}
        >
          <div className="pb-4 border-b-2 border-[#0A0A0A] mb-6">
            <span className="swiss-eyebrow text-[#EE344A]">
              Authentication — Sign In
            </span>
            <h1 className="font-bold text-3xl mt-1">
              Login<span className="text-[#EE344A]">.</span>
            </h1>
          </div>

          <div className="my-5">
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
          <div className="my-5">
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
          <div className="my-5">
            <Label className="swiss-eyebrow text-[#525252] mb-2 block">
              Account Role
            </Label>
            <RadioGroup defaultValue="student" className="flex flex-row gap-6">
              <div className="flex items-center gap-2.5">
                <Input
                  type="radio"
                  name="role"
                  value="student"
                  id="login-student"
                  className="cursor-pointer w-4 h-4 accent-[#EE344A]"
                  checked={input.role === "student"}
                  onChange={changeEventHandler}
                />
                <Label htmlFor="login-student" className="cursor-pointer font-medium">
                  Student
                </Label>
              </div>
              <div className="flex items-center gap-2.5">
                <Input
                  type="radio"
                  name="role"
                  value="recruiter"
                  id="login-recruiter"
                  className="cursor-pointer w-4 h-4 accent-[#EE344A]"
                  checked={input.role === "recruiter"}
                  onChange={changeEventHandler}
                />
                <Label htmlFor="login-recruiter" className="cursor-pointer font-medium">
                  Recruiter
                </Label>
              </div>
            </RadioGroup>
          </div>
          {loading ? (
            <Button className="neo-btn-black w-full my-5 h-11 text-xs" disabled>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="neo-btn-black w-full my-5 h-11 text-xs"
            >
              Login →
            </Button>
          )}
          <span className="text-sm text-[#525252]">
            Don&apos;t have an account?{" "}
            <Link
              to="/signup"
              className="font-bold text-[#EE344A] hover:underline"
            >
              Sign Up
            </Link>
          </span>
        </form>
      </div>
    </div>
  );
}
export default Login;

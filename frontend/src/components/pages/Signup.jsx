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
    <>
      <Navbar></Navbar>
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form
          onSubmit={submitHandler}
          className="w-1/2 border border-gray-200 rounded-md p-4 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Sign Up</h1>
          <div className="my-5">
            <Label className="mb-2">Full Name</Label>
            <Input
              type="text"
              placeholder="Rohit"
              className="h-10"
              value={input.fullname}
              name="fullname"
              onChange={changeEventHandler}
            ></Input>
          </div>
          <div className="my-5">
            <Label className="mb-2">Email</Label>
            <Input
              type="email"
              placeholder="rohit@abc.com"
              className="h-10"
              value={input.email}
              name="email"
              onChange={changeEventHandler}
            ></Input>
          </div>
          <div className="my-5">
            <Label className="mb-2">Mobile Number</Label>
            <Input
              type="text"
              placeholder="988XXXXXX"
              className="h-10"
              value={input.phoneNumber}
              name="phoneNumber"
              onChange={changeEventHandler}
            ></Input>
          </div>
          <div className="my-5">
            <Label className="mb-2">Password</Label>
            <Input
              type="password"
              placeholder="....."
              className="h-10"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
            ></Input>
          </div>
          <div className="flex items-center justify-between">
            <RadioGroup>
              <div className="flex items-center gap-3 mb-4">
                <Input
                  type="radio"
                  name="role"
                  value="student"
                  className="cursor-pointer w-4 h-4"
                  checked={input.role === "student"}
                  onChange={changeEventHandler}
                ></Input>
                <Label htmlFor="student">Student</Label>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <Input
                  type="radio"
                  name="role"
                  value="recruiter"
                  className="cursor-pointer w-4 h-4"
                  checked={input.role === "recruiter"}
                  onChange={changeEventHandler}
                ></Input>
                <Label htmlFor="recruiter">Recruiter</Label>
              </div>
            </RadioGroup>
            <div className="w-1/2">
              <Label className="mb-1 ml-3">Profile Image</Label>
              <Input
                accept="image/*"
                type="file"
                className="cursor-pointer mb-3"
                onChange={changeFileHandler}
              ></Input>
            </div>
          </div>
          {loading ? (
            <Button className="w-full my-4 bg-black rounded-md text-white h-10 cursor-pointer">
              <Loader2 className="mr-2 h-4 w-4 animate-spin"></Loader2> Please
              Wait
            </Button>
          ) : (
            <Button
              type="submit"
              className="w-full my-4 bg-black rounded-md text-white h-10 cursor-pointer"
            >
              Sign Up
            </Button>
          )}

          <span className="text-sm">
            Already have an account ?{" "}
            <Link to="/login" className="text-blue-900">
              Login
            </Link>
          </span>
        </form>
      </div>
    </>
  );
}
export default Signup;

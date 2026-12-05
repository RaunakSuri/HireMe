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
    <>
      <Navbar></Navbar>
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form
          action=""
          className="w-1/2 border border-gray-200 rounded-md p-4 my-10"
          onSubmit={submitHandler}
        >
          <h1 className="font-bold text-xl mb-5">Login</h1>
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
            <RadioGroup defaultValue="student">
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
              Login
            </Button>
          )}
          <span className="text-sm">
            Don't have an account ?{" "}
            <Link to="/signup" className="text-blue-900">
              Sign Up
            </Link>
          </span>
        </form>
      </div>
    </>
  );
}
export default Login;

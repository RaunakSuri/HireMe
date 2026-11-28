import { Input } from "../ui/input";
import { Label } from "../ui/label";
import Navbar from "../shared/Navbar";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

function Login() {
  return (
    <>
      <Navbar></Navbar>
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form
          action=""
          className="w-1/2 border border-gray-200 rounded-md p-4 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Login</h1>
          <div className="my-5">
            <Label className="mb-2">Email</Label>
            <Input
              type="email"
              placeholder="rohit@abc.com"
              className="h-10"
            ></Input>
          </div>
          <div className="my-5">
            <Label className="mb-2">Password</Label>
            <Input type="password" placeholder="....." className="h-10"></Input>
          </div>
          <div className="flex items-center justify-between">
            <RadioGroup defaultValue="student">
              <div className="flex items-center gap-3 mb-4">
                <Input
                  type="radio"
                  name="role"
                  value="student"
                  className="cursor-pointer w-4 h-4"
                ></Input>
                <Label htmlFor="student">Student</Label>
              </div>
              <div className="flex items-center gap-3 mb-4">
                <Input
                  type="radio"
                  name="role"
                  value="recruiter"
                  className="cursor-pointer w-4 h-4"
                ></Input>
                <Label htmlFor="recruiter">Recruiter</Label>
              </div>
            </RadioGroup>
          </div>
          <Button
            type="submit"
            className="w-full my-4 bg-black rounded-md text-white h-10 cursor-pointer"
          >
            Login
          </Button>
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

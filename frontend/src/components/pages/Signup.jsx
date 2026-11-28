import { Input } from "../ui/input";
import { Label } from "../ui/label";
import Navbar from "../shared/Navbar";
import { RadioGroup } from "../ui/radio-group";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

function Signup() {
  return (
    <>
      <Navbar></Navbar>
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form
          action=""
          className="w-1/2 border border-gray-200 rounded-md p-4 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Sign Up</h1>
          <div className="my-5">
            <Label className="mb-2">Full Name</Label>
            <Input type="text" placeholder="Rohit" className="h-10"></Input>
          </div>
          <div className="my-5">
            <Label className="mb-2">Email</Label>
            <Input
              type="email"
              placeholder="rohit@abc.com"
              className="h-10"
            ></Input>
          </div>
          <div className="my-5">
            <Label className="mb-2">Mobile Number</Label>
            <Input type="text" placeholder="988XXXXXX" className="h-10"></Input>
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
            <div className="w-1/2">
              <Label className="mb-1 ml-3">Profile Image</Label>
              <Input
                accept="image"
                type="file"
                className="cursor-pointer mb-3"
              ></Input>
            </div>
          </div>
          <Button
            type="submit"
            className="w-full my-4 bg-black rounded-md text-white h-10 cursor-pointer"
          >
            Sign Up
          </Button>
          <span className="text-sm">
            Already have an account ?{" "}
            <Link to="/login" className="text-blue-900">Login</Link>
          </span>
        </form>
      </div>
    </>
  );
}
export default Signup;

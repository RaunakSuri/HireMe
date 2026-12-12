import React, { useState } from "react";
import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { USER_API_END_POINT } from "@/utils/constant";
import { toast } from "../ui/toast";
import { setUser } from "@/redux/authSlice";

const UpdateProfileDialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.authSlice);
  const [input, setInput] = useState({
    fullname: user?.fullname || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: Array.isArray(user?.profile?.skills)
      ? user.profile.skills.join(", ")
      : user?.profile?.skills || "",
    file: null,
  });
  const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const fileChangeHandler = (e) => {
    const file = e.target.files?.[0];
    setInput({ ...input, file });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("fullname", input.fullname);
    formData.append("email", input.email);
    formData.append("phoneNumber", input.phoneNumber);
    formData.append("bio", input.bio);
    formData.append("skills", input.skills);
    if (input.file) {
      formData.append("file", input.file);
    }

    try {
      setLoading(true);
      const res = await axios.post(
        `${USER_API_END_POINT}/profile/update`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true,
        },
      );
      if (res.data.success) {
        dispatch(setUser(res.data.user));
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error.message);
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[460px] neo-card p-6">
        <DialogHeader className="pb-3 border-b-2 border-[#0A0A0A]">
          <span className="swiss-eyebrow text-[#EE344A]">Account</span>
          <DialogTitle className="text-xl font-bold">
            Update Profile
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={submitHandler}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-3">
              <Label
                htmlFor="fullname"
                className="text-right font-mono text-[11px] font-bold uppercase"
              >
                Name
              </Label>
              <Input
                id="fullname"
                name="fullname"
                className="col-span-3 neo-input h-10"
                value={input.fullname}
                onChange={changeEventHandler}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-3">
              <Label
                htmlFor="email"
                className="text-right font-mono text-[11px] font-bold uppercase"
              >
                Email
              </Label>
              <Input
                id="email"
                name="email"
                className="col-span-3 neo-input h-10"
                value={input.email}
                onChange={changeEventHandler}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-3">
              <Label
                htmlFor="phoneNumber"
                className="text-right font-mono text-[11px] font-bold uppercase"
              >
                Number
              </Label>
              <Input
                id="phoneNumber"
                name="phoneNumber"
                className="col-span-3 neo-input h-10"
                value={input.phoneNumber}
                onChange={changeEventHandler}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-3">
              <Label
                htmlFor="bio"
                className="text-right font-mono text-[11px] font-bold uppercase"
              >
                Bio
              </Label>
              <Input
                id="bio"
                name="bio"
                className="col-span-3 neo-input h-10"
                value={input.bio}
                onChange={changeEventHandler}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-3">
              <Label
                htmlFor="skills"
                className="text-right font-mono text-[11px] font-bold uppercase"
              >
                Skills
              </Label>
              <Input
                id="skills"
                name="skills"
                className="col-span-3 neo-input h-10"
                value={input.skills}
                onChange={changeEventHandler}
              />
            </div>
            <div className="grid grid-cols-4 items-center gap-3">
              <Label
                htmlFor="file"
                className="text-right font-mono text-[11px] font-bold uppercase"
              >
                Resume
              </Label>
              <Input
                id="file"
                name="file"
                className="col-span-3 neo-input h-10"
                type="file"
                accept="application/pdf"
                onChange={fileChangeHandler}
              />
            </div>
          </div>
          <DialogFooter className="bg-transparent border-t-0 p-0 mx-0 mb-0">
            {loading ? (
              <Button className="neo-btn-black w-full h-11 text-xs" disabled>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Please Wait
              </Button>
            ) : (
              <Button type="submit" className="neo-btn-black w-full h-11 text-xs">
                Update Profile
              </Button>
            )}
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDialog;

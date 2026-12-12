import React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Button } from "../ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { LogOut, User2 } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "../ui/toast";
import { useDispatch, useSelector } from "react-redux";
import { USER_API_END_POINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";

const Navbar = () => {
  const { user } = useSelector((store) => store.authSlice);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_END_POINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || error.message);
    }
  };

  const navLinkClass = (path) => {
    const isActive =
      location.pathname === path ||
      (path === "/home" && location.pathname === "/");
    return `font-mono text-xs font-bold uppercase tracking-[0.08em] py-1 transition-colors border-b-2 ${
      isActive
        ? "border-[#EE344A] text-[#0A0A0A]"
        : "border-transparent text-[#525252] hover:text-[#0A0A0A] hover:border-[#0A0A0A]"
    }`;
  };

  return (
    <header className="bg-white border-b-2 border-[#0A0A0A] sticky top-0 z-40">
      <div className="flex items-center justify-between mx-auto max-w-7xl px-6 h-16">
        <Link to={user?.role === "recruiter" ? "/admin/companies" : "/home"}>
          <h1 className="text-2xl font-bold tracking-[-0.04em] text-[#0A0A0A]">
            HireMe<span className="text-[#EE344A]">.</span>
          </h1>
        </Link>

        <div className="flex items-center gap-10">
          <ul className="flex items-center gap-6">
            {user && user.role === "recruiter" ? (
              <>
                <li>
                  <Link
                    to="/admin/companies"
                    className={navLinkClass("/admin/companies")}
                  >
                    Companies
                  </Link>
                </li>
                <li>
                  <Link
                    to="/admin/jobs"
                    className={navLinkClass("/admin/jobs")}
                  >
                    Jobs
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link to="/home" className={navLinkClass("/home")}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/jobs" className={navLinkClass("/jobs")}>
                    Jobs
                  </Link>
                </li>
                <li>
                  <Link to="/browse" className={navLinkClass("/browse")}>
                    Browse
                  </Link>
                </li>
              </>
            )}
          </ul>

          {!user ? (
            <div className="flex items-center gap-3">
              <Link to="/login">
                <Button
                  variant="outline"
                  className="neo-btn-outline h-9 px-4 text-xs"
                >
                  Login
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="neo-btn-black h-9 px-4 text-xs">
                  Sign Up
                </Button>
              </Link>
            </div>
          ) : (
            <Popover>
              <PopoverTrigger className="cursor-pointer rounded-[2px] border-2 border-[#0A0A0A] shadow-[2px_2px_0px_#0A0A0A] transition-transform hover:-translate-x-0.5 hover:-translate-y-0.5">
                <Avatar className="rounded-[0px] h-9 w-9">
                  <AvatarImage
                    src={user?.profile?.profilePhoto}
                    alt={user?.fullname || "User"}
                    className="rounded-[0px]"
                  />
                  <AvatarFallback className="rounded-[0px] bg-[#F6D8DC] text-[#0A0A0A] font-mono text-xs font-bold">
                    {user?.fullname?.slice(0, 2)?.toUpperCase() || "HM"}
                  </AvatarFallback>
                </Avatar>
              </PopoverTrigger>
              <PopoverContent className="w-72 neo-card p-4">
                <div className="flex items-center gap-3 pb-3 border-b border-[#0A0A0A]">
                  <Avatar className="rounded-[2px] h-10 w-10 border-2 border-[#0A0A0A]">
                    <AvatarImage
                      src={user?.profile?.profilePhoto}
                      alt={user?.fullname || "User"}
                      className="rounded-[0px]"
                    />
                    <AvatarFallback className="rounded-[0px] bg-[#F6D8DC] text-[#0A0A0A] font-mono text-xs font-bold">
                      {user?.fullname?.slice(0, 2)?.toUpperCase() || "HM"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <h4 className="font-bold text-sm truncate text-[#0A0A0A]">
                      {user?.fullname}
                    </h4>
                    <p className="text-xs text-[#525252] truncate">
                      {user?.profile?.bio || user?.role}
                    </p>
                  </div>
                </div>
                <div className="flex flex-col pt-3 gap-1">
                  {user && user.role === "student" && (
                    <Link
                      to="/profile"
                      className="flex items-center gap-2 px-2 py-2 text-xs font-mono font-bold uppercase tracking-[0.06em] hover:bg-[#F4F4F2] rounded-[2px]"
                    >
                      <User2 className="h-4 w-4" />
                      <span>View Profile</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={logoutHandler}
                    className="flex items-center gap-2 px-2 py-2 text-xs font-mono font-bold uppercase tracking-[0.06em] text-[#EE344A] hover:bg-[#F6D8DC]/50 rounded-[2px] cursor-pointer text-left"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </button>
                </div>
              </PopoverContent>
            </Popover>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

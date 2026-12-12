import React, { useEffect } from "react";
import Navbar from "../shared/Navbar";
import HeroSection from "../shared/HeroSection";
import CategoryCarousel from "../shared/CategoryCarousel";
import LatestJobs from "../shared/LatestJobs";
import Footer from "../shared/Footer";
import useGetAllJobs from "../hooks/useGetAllJobs";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Home() {
  useGetAllJobs();
  const { user } = useSelector((store) => store.authSlice);
  const navigate = useNavigate();
  useEffect(() => {
    if (user?.role === "recruiter") {
      navigate("/admin/companies");
    }
  }, [user, navigate]);
  return (
    <>
      <Navbar></Navbar>
      <HeroSection />
      <CategoryCarousel />
      <LatestJobs />
      <Footer />
    </>
  );
}

export default Home;

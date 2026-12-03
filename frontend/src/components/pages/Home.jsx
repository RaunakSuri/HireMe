import React from "react";
import Navbar from "../shared/Navbar";
import HeroSection from "../shared/HeroSection";
import CategoryCarousel from "../shared/CategoryCarousel";
import LatestJobs from "../shared/LatestJobs";
import Footer from "../shared/Footer";
import useGetAllJobs from "../hooks/useGetAllJobs";

function Home() {
  useGetAllJobs();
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

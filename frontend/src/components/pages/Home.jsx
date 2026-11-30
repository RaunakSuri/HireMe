import React from "react";
import Navbar from "../shared/Navbar";
import HeroSection from "../shared/HeroSection";
import CategoryCarousel from "../shared/CategoryCarousel";
import LatestJobs from "../shared/LatestJobs";
import Footer from "../shared/Footer";

function Home() {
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

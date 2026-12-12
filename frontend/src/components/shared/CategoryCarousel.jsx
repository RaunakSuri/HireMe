import React from "react";
import { Button } from "../ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setSearchedQuery } from "@/redux/jobSlice";

const category = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "Data Analyst",
  "UI / UX Designer",
];

function CategoryCarousel() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-6">
        <span className="swiss-eyebrow text-[#525252]">
          Quick Filter — By Role
        </span>
        <div className="flex-1 h-[1px] bg-[#0A0A0A] ml-4" />
      </div>
      <Carousel className="w-full max-w-4xl mx-auto px-10">
        <CarouselContent className="-ml-3">
          {category.map((cat, index) => (
            <CarouselItem
              key={index}
              className="pl-3 basis-1/2 md:basis-1/3"
            >
              <Button
                onClick={() => searchJobHandler(cat)}
                variant="outline"
                className="neo-btn-outline w-full h-11 text-[11px] truncate"
              >
                {cat}
              </Button>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="rounded-[2px] border-2 border-[#0A0A0A] bg-white shadow-[2px_2px_0px_#0A0A0A] hover:bg-[#0A0A0A] hover:text-white" />
        <CarouselNext className="rounded-[2px] border-2 border-[#0A0A0A] bg-white shadow-[2px_2px_0px_#0A0A0A] hover:bg-[#0A0A0A] hover:text-white" />
      </Carousel>
    </section>
  );
}

export default CategoryCarousel;

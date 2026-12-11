import React from "react";
import Navbar from "../shared/Navbar";

const Companies = () => {
  return (
    <div>
      <Navbar />
      <div className="max-w-6xl mx-auto my-10">
        <Input className="w-fit" placeholder="Filter By Name" />
        <Button></Button>
      </div>
    </div>
  );
};

export default Companies;

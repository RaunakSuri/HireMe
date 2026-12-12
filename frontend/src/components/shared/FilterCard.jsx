import React, { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Label } from "../ui/label";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const filterData = [
  {
    filterType: "Location",
    array: ["Delhi NCR", "Bangalore", "Hyderabad", "Pune", "Mumbai"],
  },
  {
    filterType: "Industry",
    array: ["Frontend Developer", "Backend Developer", "Fullstack Developer"],
  },
  {
    filterType: "Salary",
    array: ["0-40k", "41k-1lakh", "1lakh-5lakh"],
  },
];

const FilterCard = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const dispatch = useDispatch();

  const changeHandler = (value) => {
    setSelectedValue(value);
  };

  useEffect(() => {
    dispatch(setSearchedQuery(selectedValue));
  }, [selectedValue, dispatch]);

  return (
    <div className="w-full neo-card p-5">
      <div className="flex items-center justify-between pb-3 border-b-2 border-[#0A0A0A]">
        <h1 className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#0A0A0A]">
          Filter Jobs
        </h1>
        {selectedValue && (
          <button
            type="button"
            onClick={() => setSelectedValue("")}
            className="font-mono text-[10px] font-bold uppercase tracking-[0.06em] text-[#EE344A] hover:underline cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      <RadioGroup
        value={selectedValue}
        onValueChange={changeHandler}
        className="mt-4 gap-5"
      >
        {filterData.map((data, index) => (
          <div
            key={index}
            className={
              index !== 0 ? "pt-4 border-t border-[#0A0A0A]" : undefined
            }
          >
            <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#525252] mb-3">
              {data.filterType}
            </h2>
            {data.array.map((item, idx) => {
              const itemId = `id${index}-${idx}`;
              return (
                <div key={itemId} className="flex items-center space-x-2.5 my-2">
                  <RadioGroupItem
                    value={item}
                    id={itemId}
                    className="border-2 border-[#0A0A0A] data-checked:bg-[#EE344A] data-checked:border-[#0A0A0A]"
                  />
                  <Label
                    htmlFor={itemId}
                    className="text-sm font-medium text-[#0A0A0A] cursor-pointer"
                  >
                    {item}
                  </Label>
                </div>
              );
            })}
          </div>
        ))}
      </RadioGroup>
    </div>
  );
};

export default FilterCard;

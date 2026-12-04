import React, { useState } from "react";
import { MdArrowRightAlt } from "react-icons/md";
import categories from "./catagoriesData";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";



const Shopbycatagories = () => {
  const [showAll, setShowall] = useState(false);
  const [currIndex, setcurrIndex] = useState(0);

  // catagoryperPage

  let catagoryperPage = 8;

  // totalCatagories

  let totalCatagories = Math.ceil(categories.length / catagoryperPage);


  // StartIndex 
  let startIndex = currIndex * catagoryperPage
  //imagePattern

  let imagePattern = showAll
    ? categories
    : categories.slice(startIndex, startIndex + catagoryperPage);

  const handleclick = () => {
    setShowall(!showAll);
  };

  const prevClick = ()=>{
    setcurrIndex((prev)=>{
      if(prev > 0){
        return prev - 1

      }
      else{
        return totalCatagories - 1
      }
    })
  }

  const nextClick = ()=>{
    setcurrIndex((next)=>{
      if(next < totalCatagories - 1){
        return next + 1
      }
      else{
        return 0
      }
    })
  }
  return (
    <>
      <div className="flex items-center justify-between m-5">
        <h1 className="sm:text-2xl font-bold text-lg">Shop by Category</h1>
        <p
          onClick={handleclick}
          className="flex items-center gap-1 text-green-500 cursor-pointer"
        >
          {`${showAll ? "Show Less Catagory" : "View All Category"}`}{" "}
          <MdArrowRightAlt />
        </p>
      </div>
      <div className="mx-5 my-2 overflow-hidden">
        <div className="grid gap-3 xl:grid-cols-8 lg:grid-cols-6 md:grid-cols-5 sm:grid-cols-3 grid-cols-2 transition-transform duration-700 ease-in-out">
          {imagePattern.map((item, index) => {
            return (
              <div className="bg-gray-200 border border-gray-100 rounded-xl p-5 flex flex-col items-center justify-center gap-3 cursor-pointer transition-all duration-300 hover:bg-white hover:shadow-lg hover:-translate-y-1">
                <img
                  src={item.image}
                  alt="Electronics"
                  className="w-20 h-20 object-contain"
                />

                <h3 className="text-sm font-semibold text-gray-800">{item.name}</h3>
              </div>
            );
          })}
        </div>
      </div>
      {/* Navigation Buttons */}

      <div className="flex items-center justify-center gap-4 my-5">
        <button
          onClick={prevClick}
          disabled=""
          className="bg-green-500 text-white p-2 rounded-full cursor-pointer disabled:opacity-40"
        >
          <MdChevronLeft className="text-2xl" />
        </button>

        <span className="font-semibold text-gray-700">{currIndex + 1} / {totalCatagories}</span>

        <button
          onClick={nextClick}
          disabled=""
          className="bg-green-500 text-white p-2 rounded-full cursor-pointer disabled:opacity-40"
        >
          <MdChevronRight className="text-2xl" />
        </button>
      </div>
    </>
  );
};

export default Shopbycatagories;

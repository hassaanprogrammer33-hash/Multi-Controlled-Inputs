import React, { useState } from "react";
import { BsChevronLeft, BsChevronRight } from "react-icons/bs";
import banners from "./banner";
import { useEffect } from "react";
import { time } from "motion";

const HeroSection = () => {
  const [image, setImage] = useState(banners);
  const [imageIndex, setimageIndex] = useState(0);



  useEffect(() => {
    let timer = setInterval(()=>{
      setimageIndex((next)=>(next + 1) % image.length);
    },3000);
  
     return()=>{
      clearInterval(timer);
    }
  },[image.length]);

  const prevClick = () => {
    if (imageIndex > 0) {
      setimageIndex((prev) => prev - 1);
    } else {
      setimageIndex(image.length - 1);
    }
  };
  const nextClick = () => {
    if (imageIndex < image.length - 1) {
      setimageIndex((prev) => prev + 1);
    } else {
      setimageIndex(0);
    }
    
   

  };

  return (
    <div className="w-full relative">
      {image.map((item, index) => {
        if (index === imageIndex) {
          return (
            <div key={item.id ?? index} className="relative">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-[60vh] object-cover"
              />

              <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start px-10 md:px-20">
                <h1 className="text-white text-3xl md:text-5xl font-bold">
                  {item.title}
                </h1>

                <p className="text-white text-sm md:text-lg mt-3 max-w-lg">
                  {item.description}
                </p>

                <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg mt-5 font-semibold cursor-pointer">
                  {item.buttonText}
                </button>
              </div>
            </div>
          );
        }

        return null;
      })}

      <button
        onClick={prevClick}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-white p-3 text-green-500 rounded-full cursor-pointer"
      >
        <BsChevronLeft />
      </button>

      <button
        onClick={nextClick}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-white p-3 text-green-500 rounded-full cursor-pointer"
      >
        <BsChevronRight />
      </button>
    </div>
  );
};

export default HeroSection;

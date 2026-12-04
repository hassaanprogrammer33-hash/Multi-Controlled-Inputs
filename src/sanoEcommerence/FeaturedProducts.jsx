import React, { use, useState } from "react";
import { MdArrowRightAlt } from "react-icons/md";
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import featuredProducts from "./featureData";
import { CiHeart } from "react-icons/ci";
import { TiShoppingCart } from "react-icons/ti";

const FeaturedProducts = () => {
  const [showAll, setshowAll] = useState(false);

  const [currIndex, setcuurIndex] = useState(0);

  //productperPage
  let productperPage = 4;

  // totalProducts

  let totalProducts = Math.ceil(featuredProducts.length / productperPage);

  const prevClick = () => {
    setcuurIndex((prev) => {
      if (prev > 0) {
        return prev - 1;
      } else {
        return totalProducts - 1;
      }
    });
  };

  const nextClick = () => {
    setcuurIndex((next) => {
      if (next < totalProducts - 1) {
        return next + 1;
      } else {
        return 0;
      }
    });
  };

  // prodctsPattern

  let prodctsPattern = showAll
    ? featuredProducts
    : featuredProducts.slice(currIndex, currIndex + productperPage);

  const handlechange = () => {
    setshowAll(!showAll);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between m-5">
        <h1 className="sm:text-2xl font-bold text-lg">Featured Products</h1>

        <button
          onClick={handlechange}
          className="flex items-center gap-1 text-green-500 cursor-pointer border border-green-500 rounded-md p-2"
        >
          {`${showAll ? "Show Less Products" : "Show All Products"}`}
          <MdArrowRightAlt />
        </button>
      </div>

      {/* Products Grid */}
      <div className="mx-5 my-2 grid md:grid-cols-4 grid-cols-2 gap-3">
        {prodctsPattern.map((item, index) => {
          return (
            <div
              key={item.id}
              className="bg-gray-100 relative border border-gray-100 rounded-xl p-5 gap-3 cursor-pointer transition-all duration-300 hover:bg-white hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-center justify-center">
                <img
                  src={item.image}
                  alt=""
                  className="w-32 h-32 object-contain"
                />
              </div>

              <h3 className="text-lg font-semibold text-gray-800">
                {item.name}
              </h3>

              <div className="flex items-center justify-between  gap-2">
                <div className="text-green-500 font-bold text-xl sm:text-2xl shrink-0">
                  ${item.price}
                </div>

                <button className="bg-green-500 py-1 px-2 cursor-pointer text-white rounded-md">
                  <div className="flex items-center gap-1">
                    <TiShoppingCart className="text-md" />
                    <div className="lg:block hidden">{item.buttonText}</div>
                  </div>
                </button>
              </div>

              <CiHeart className="absolute text-3xl top-5 right-5 cursor-pointer hover:text-green-500 hover:fill-green-500" />
            </div>
          );
        })}
      </div>
      {/* Navigation Buttons */}
      {!showAll && (
        <div className="flex items-center justify-center gap-4 my-5">
          <button
            onClick={prevClick}
            disabled=""
            className="bg-green-500 text-white p-2 rounded-full cursor-pointer disabled:opacity-40"
          >
            <MdChevronLeft className="text-2xl" />
          </button>

          <span className="font-semibold text-gray-700">
            {currIndex + 1} / {totalProducts}
          </span>

          <button
            onClick={nextClick}
            disabled=""
            className="bg-green-500 text-white p-2 rounded-full cursor-pointer disabled:opacity-40"
          >
            <MdChevronRight className="text-2xl" />
          </button>
        </div>
      )}
    </div>
  );
};

export default FeaturedProducts;

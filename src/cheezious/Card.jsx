import React from "react";
import { MdStorefront, MdOutlineChevronRight } from "react-icons/md";
import { FaSearch} from "react-icons/fa";
const Card = ({
  name,
  address,
  openingTime,
  closingTime,
  status,
  distance,
}) => {
  return (
    <>
      
       
    
      <div className="flex items-center justify-between w-full p-4 bg-white rounded-xl cursor-pointer hover:bg-gray-50">
        <div className="flex items-center gap-4 min-w-0">
          <div className="flex items-center justify-center bg-yellow-300 rounded-full w-14 h-14 shrink-0">
            <MdStorefront className="text-2xl text-gray-800" />
          </div>

          <div className="flex flex-col min-w-0">
            <h2 className="text-lg font-bold text-gray-900">{name}</h2>

            <p className="text-gray-500 text-sm">{address}</p>

            <div className="flex item-center gap-1">
              <h3 className="text-lg font-bold text-gray-900">
                {openingTime}{" "}
              </h3>
              <span className="text-xl font-bold">To</span>
              <span className="text-green-700 font-bold text-lg">
                {closingTime}
              </span>

              <span className={` text-sm ${status == "Closed" ? "text-red-500" : "text-green-500"}`}>{status}</span>
            </div>
            <div className="text-sm">

            {distance}
            </div>
          </div>
        </div>

        <MdOutlineChevronRight className="text-3xl text-gray-400 shrink-0 ml-2" />
      </div>
    </>
  );
};

export default Card;

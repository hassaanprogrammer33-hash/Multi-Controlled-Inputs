import React from "react";

const Singlechats = ({ name, img, message, messagecount, date }) => {
  return (
    <div className="flex justify-between items-center hover:cursor-pointer  hover:bg-[#f5f6f6] hover:rounded-2xl hover:mx-2 transition-all ease-in-out">
      <div className="flex items-center gap-3 p-3">
        <img className="w-20 h-20 rounded-full" src={img} alt="" />
        <div className="">
          <h2 className="font-bold">{name}</h2>
          <h6>{message}</h6>
        </div>
      </div>
      <div className=" mx-3">
        {/* messagecount > 0 → condition check karo.
           ? → agar condition true hai, to badge show karo.
           : → otherwise kya karna hai?
           null → kuch bhi show mat karo. */}

        {messagecount > 0 ? (
          <div className="bg-green-500 text-white h-7 w-7 rounded-full text-center mx-auto">
            {messagecount}
          </div>
        ) : null}
        <div>{date}</div>
      </div>
    </div>
  );
};

export default Singlechats;

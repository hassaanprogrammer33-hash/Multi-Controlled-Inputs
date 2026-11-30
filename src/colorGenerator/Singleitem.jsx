import React, { useState } from "react";
import { IoCheckmarkDoneCircle, IoCopyOutline } from "react-icons/io5";
import { IoCheckmarkDone } from "react-icons/io5";

const Singleitem = ({ rgb, hex, type }) => {
  const [copy, setCopy] = useState(false);

  const handleClick = async () => {
    await navigator.clipboard.writeText(`#${hex}`);
    setCopy(true);
  };

  setTimeout(() => {
    setCopy(false);
  }, 2000);
  return (
    <>
      <div
        style={{
          backgroundColor: `rgb(${rgb})`,
          boxShadow: `0px 5px 18px 2px rgba(${rgb}, 0.35)`,
        }}
        className={`${
          type == "shade" ? "text-white!" : "text-black"
        } py-20 rounded-md text-center relative group overflow-hidden cursor-pointer`}
      >
        <h2 className="text-center text-xl">#{hex}</h2>

        {copy ? (
          <IoCheckmarkDoneCircle
            IoCopyOutline
            onClick={handleClick}
            className="text-2xl text-green-500  group-hover:translate-y-0 group-active:translate-y-0 transition-all 0.6 absolute top-3 right-3 -translate-y-10"
          />
        ) : (
          <IoCopyOutline
            onClick={handleClick}
            className="text-2xl group-hover:translate-y-0 transition-all 0.6 absolute group-active:translate-y-0 top-3 right-3 -translate-y-10"
          />
        )}
      </div>
    </>
  );
};

export default Singleitem;

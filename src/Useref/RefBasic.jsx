import React, { useRef } from "react";

const RefBasic = () => {
  const change = useRef();

  let colors = [
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
  ];

  let generateColor =()=>{
      let random = Math.random() * colors.length;
      let floor = Math.floor(random);
      return floor;
  }

  const handleclick = () => {
      let hex = "#";
      for (let i = 0; i < 6; i++) {
      hex += colors[generateColor()];

    }
    change.current.style.backgroundColor = hex
  };
  return (
    <>
      <div className="flex my-10 flex-col gap-3 items-center justify-center text-center">
        <div ref={change} className="text-3xl p-20 rounded-xl text-center  my-5 font-semibold">
          Salam
        </div>
        <button
          onClick={handleclick}
          className="rounded-lg px-7 py-2 bg-gray-700 text-white cursor-pointer hover:scale-95 text-lg"
        >
          Change
        </button>
      </div>
    </>
  );
};

export default RefBasic;

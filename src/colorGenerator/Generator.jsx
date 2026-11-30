import React, { useState } from "react";
import toast from "react-hot-toast";
import Values from "values.js";
import Singleitem from "./Singleitem";

const Generator = () => {
  const [color, setColor] = useState("");
  const [error, setError] = useState(false);
  const [list, setList] = useState(new Values("cyan").all(10));

  const handleChange = (e) => {
    e.preventDefault();

// .trim() use here because if user only put space in the input field .
    if (!color.trim()) {
      toast.error("Please enter a color");
      return;
    }
    try {
      const myColors = new Values(color).all(10);
      setList(myColors);
      setError(false);
      toast.success("Correct Input");
      console.log(myColors);
    } catch (err) {
      toast.error("Invalid Color");
      setError(true);
     
    }
    setTimeout(() => {
      setError(false);
    }, 2000);

    setColor("");
  };

  return (
    <>
      <div className="w-1/2 shadow-lg shadow-gray-300 rounded-lg mx-auto my-10">
        <form action="">
          <div className="flex flex-col  gap-3 m-5">
            <label
              htmlFor=""
              className="text-gray-700 p-3 text-3xl font-semibold"
            >
              Color:
            </label>
            <input
              value={color}
              onChange={(e) => setColor(e.target.value)}
              type="text"
              className={`w-full outline-0 border ${
                error ? "border-red-500!" : "border-gray-700"
              } rounded-md p-3 text-md focus:border-green-400`}
              placeholder="e.g:cyan"
            />
            {error && <p className="text-md text-red-500">Invalid Color</p>}

            <button
            style={{
              backgroundColor: color && color
            }}
              onClick={handleChange}
              className="p-3 rounded-md w-full text-white mb-5 cursor-pointer bg-gray-800 hover:scale-95"
            >
              Generate
            </button>
          </div>
        </form>
      </div>
      <div className="grid gap-3 grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 w-[90%] mx-auto">
        {list.map((item, index) => {
          return <Singleitem key={index} hex={item.hex} {...item} />;
        })}
      </div>
    </>
  );
};

export default Generator;

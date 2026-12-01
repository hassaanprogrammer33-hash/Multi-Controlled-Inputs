import React, { useState } from "react";
import toast from "react-hot-toast";

const CustomInput = () => {
  const [number, setNumber] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [lorem, setLorem] = useState([]);

  const handleClick = (e) => {
    e.preventDefault();

    if (number <= 0) {
      setError(true);
      setSuccess(false);
      toast.error("Number should be greater than 0");
    } else {
      let paragraph = [];

      let words = [
        "React.js",
        "Javascript",
        "Ecmascript",
        "Tailwind.CSS",
        "Node.js",
        "NEXT.js",
        "MongoDB",
        "Express.js",
        "HTML5",
        "CSS3",
      ];
      const generateRandom = () => {
        let random = Math.random() * words.length;
        let floor = Math.floor(random);
        return floor;
      };
      console.log(words[generateRandom()]);
      for (let j = 0; j < number; j++) {
        let letter = [];

        for (let i = 0; i < words.length; i++) {
          letter.push(words[generateRandom()]);
        }
        paragraph.push(letter)
      }

      setLorem(paragraph)

      setError(false);
      setSuccess(true);
      toast.success("Correct Input");
    }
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
              Number:
            </label>
            <input
              value={number}
              onChange={(e) => setNumber(e.target.value)}
              type="text"
              className=" w-full outline-0 border border-gray-700  rounded-md p-3 text-md focus:border-green-400"
              placeholder="e.g:5"
            />
            {error && (
              <p className="text-red-500 text-xl">
                {"Number should be grater than 0"}
              </p>
            )}
            {success && (
              <p className="text-green-500 text-xl">{"Correct Input"}</p>
            )}

            <button
              onClick={handleClick}
              className="p-3 rounded-md w-full text-white mb-5 hover:scale-90 cursor-pointer bg-gray-800 "
            >
              Generate
            </button>
          </div>
        </form>
      </div>
      {lorem.map((item, index) => {
        return (
          <p className="w-[90] text-center">
            {index + 1}. {item}
            <hr />
          </p>
        );
      })}
    </>
  );
};

export default CustomInput;

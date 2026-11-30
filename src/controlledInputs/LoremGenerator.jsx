import { number } from "motion";
import React, { use, useState } from "react";
import { data } from "./loremData";
import toast from "react-hot-toast";

const LoremGenerator = () => {
  const [number, setNumber] = useState("");
  const [lorem, setLorem] = useState([]);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);
  const [message, setMessage] = useState(false);

  const handleclick = (e) => {
    e.preventDefault();

    if (number <= 0) {
      setLorem([]);
      setError(true);
      setMessage("Number should be greater than 0");
      setSuccess(false);
      toast.error('Number should be greater than 0');
    } else if (number > 10) {

      // Array isliye use kiya kyunki humein multiple paragraphs ek saath collect karne the, na ke integer ko text mein convert karne ke liye.

      // data[floor] → Paragraph access karta hai 2.params.push(data[floor]) → Paragraph ko naye array mein store karta hai 3.setLorem(params) → Selected paragraphs React state mein set karta hai.
      let params = [];
      for (let i = 0; i < number; i++) {
        let random = Math.random() * 10;
        let floor = Math.floor(random);
        params.push(data[floor]);
        
      }
      setLorem(params)
      toast.success('Correct Input')
    } else {
      let newData = data.slice(0, number);
      setLorem(newData);
      setSuccess(true);
      setError(false);
      setMessage("Correct Input");
      toast.success('Correct Input')
      
    }

    setTimeout(() => {
      setError('');
      setSuccess('');
    }, 2000);
    setNumber('')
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
              onChange={(e) => setNumber(e.target.value)}
              value={number}
              type="text"
              className=" mx-5 outline-0 border border-gray-700 rounded-md p-3 text-md focus:border-green-400"
              placeholder="e.g:5"
            />

            {error && <p className="text-md text-red-500 mx-5">{message}</p>}

            {success && (
              <p className="text-md text-green-500  mx-5">{message}</p>
            )}
            <button
              onClick={handleclick}
              className="p-3 rounded-md w-full text-white mb-5 cursor-pointer bg-gray-800 "
            >
              Generate
            </button>
          </div>
        </form>
      </div>
      {lorem.map((item, index) => {
        return (
          <p className="text-center text-gray-600">
            {index+1 }. {item}
          </p>
        );
      })}
    </>
  );
};

export default LoremGenerator;

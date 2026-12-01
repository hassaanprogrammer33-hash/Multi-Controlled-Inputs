import React, { useState } from "react";
import Singleitem from "./Singleitem";

import { FocusCards } from "../components/ui/focus-cards.jsx";

const MultipleControlled = () => {
  // const cards = [
  //   {
  //     title: "Forest Adventure",
  //     src: "https://images.unsplash.com/photo-1518710843675-2540dd79065c?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   },
  //   {
  //     title: "Valley of life",
  //     src: "https://images.unsplash.com/photo-1600271772470-bd22a42787b3?q=80&w=3072&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   },
  //   {
  //     title: "Sala behta hi jayega",
  //     src: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?q=80&w=3070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   },
  //   {
  //     title: "Camping is for pros",
  //     src: "https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?q=80&w=3387&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   },
  //   {
  //     title: "The road not taken",
  //     src: "https://images.unsplash.com/photo-1507041957456-9c397ce39c97?q=80&w=3456&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  //   },
  //   {
  //     title: "The First Rule",
  //     src: "https://assets.aceternity.com/the-first-rule.png",
  //   },
  // ];

  const [formfields, setformField] = useState({
    name: "",
    email: "",
    age: "",
    classi: "",
    DOB: "",
  });

  // Destructuring
  const { name, email, age, classi, DOB } = formfields;

  const [data, setData] = useState([]);

  const handleclick = (e) => {
    e.preventDefault();
    setData([...data,formfields])
  };

  const handleChange = (e) => {

    setformField({
      ...formfields,
      [e.target.name]: e.target.value,
    });
  };
  return (
    <>
      <div className="w-1/2 shadow-gray-300 rounded-xl p-5 mx-auto mt-3 bg-gray-100">
        <form action="">
          <div className="flex flex-col gap-3">
            <label htmlFor="" className="text-md text-2xl">
              Name:
            </label>
            <input
              value={name}
              onChange={handleChange}
              name="name"
              type="text"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:Ali..."
            />
            <label htmlFor="" className="text-md text-2xl">
              Email:
            </label>
            <input
              value={email}
              onChange={handleChange}
              name="email"
              type="email"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:Ali@gmail.com..."
            />
            <label htmlFor="" className="text-md text-2xl">
              Age:
            </label>
            <input
              value={age}
              onChange={handleChange}
              name="age"
              type="number"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:18"
            />
            <label htmlFor="" className="text-md text-2xl">
              Classi:
            </label>
            <input
              value={classi}
              onChange={handleChange}
              name="classi"
              type="text"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder="e.g:10th"
            />
            <label htmlFor="" className="text-md text-2xl">
              DOB:
            </label>
            <input
              value={DOB}
              onChange={handleChange}
              name="DOB"
              type="date"
              className="w-full p-3 outline-0 border border-gray-800"
              placeholder=""
            />
          </div>

          <button
            onClick={handleclick}
            className="w-full text-center text-white bg-gray-900 rounded-lg p-3 mt-3 text-2xl cursor-pointer hover:bg-white-600 hover:scale-95"
          >
            Submit
          </button>
        </form>
      </div>
      {/* <FocusCards  cards={data}/> */}
      <div className="grid grid-cols-4 gap-3 my-20 w-[90%] mx-auto rounded-md justify-items-center">
        {
          data.map((item,index)=>{
            return<Singleitem key={index} {...item} />
          })
        }
      </div>
    </>
  );
};

export default MultipleControlled;

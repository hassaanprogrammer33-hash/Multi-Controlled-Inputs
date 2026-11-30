import React from "react";
import { FaSearch } from "react-icons/fa";
import { branches } from "./Data";
import Card from "./Card";
const Model = ({dekio,setDekio}) => {
  return (
    <>
      <div onClick={()=>setDekio(false)} className={`fixed p-2 ${dekio ? "visible" : "invisible"} items-center justify-center  top-0 left-0 transition-all  duration-300  z-60 bottom-0 w-full min-h-screen bg-black/50`}>
          <div  className="flex w-full items-center  justify-center ">
        <div onClick={(e)=>e.stopPropagation()} className="card flex items-center gap-3 w-[90%] p-2 bg-white rounded-md shadow-2xl sm:w-[95%] md:w-[80%] lg:w-[60%] xl:w-[50%]">
            <div className="left pt-8 ">
              <div className="searchbar bg-gray-100 w-full flex items-center p-2 gap-2 rounded-md flex-1 ">
                <FaSearch className="shrink-0" />
                <input
                  type="text"
                  className="w-full  h-7 outline-0"
                  placeholder="Search by Branch"
                />
              </div>
              <h5 className="text-3xl text-black font-semibold mt-3">All Branches</h5>
              {branches.map((item, index) => {
                return <Card {...item} />;
              })}
            </div>
            <div className="right  ">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3321.882138435927!2d73.06777117549807!3d33.63429787331733!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df952bcb803483%3A0xd096f7b2c5d25736!2sCheezious%20Chandni%20Chowk!5e0!3m2!1sen!2s!4v1795362393702!5m2!1sen!2s"
                width="w-full"
                height="450"
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="strict-origin-when-cross-origin"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Model;

import React from "react";
import { CgMenuGridO } from "react-icons/cg";
import { AiTwotoneShop } from "react-icons/ai";
import { BsFillTelephoneFill } from "react-icons/bs";
const Sidebar = ({setShow,show}) => {
  return (
    <div onClick={()=>setShow(false)} className={`underlay fixed ${show ? "visible" : "invisible"} transition-all duration-300 top-0 z-50 bottom-0 w-full min-vh-screen bg-black/50`}>
      <div onClick={(e)=>e.stopPropagation()} className={`sidebar  transition-all duration-300 ${show ? "translate-x-0" : "-translate-x-100"} relative min-h-screen bg-white xl:w-[25%] lg:w-[30%] md:[35%] w-[60%]`}>
        <div className="flex item-center px-6 py-6  gap-2 ">
          <img
            src="https://cheezious.com/_next/static/media/user1.f27dd222.svg"
            className="bg-yellow-500 text-black  w-12 h-12 rounded-full"
            alt=""
          />
          <div className="content">
            <div className="">Login to explore</div>
            <h2 className="font-bold">World of flavors</h2>
          </div>
        </div>
        <button className="border border-black-300 cursor-pointer hover:bg-orange-600 hover:text-white p-2 font-semibold rounded-xl mx-6 my-3 px-5">
          LOGIN
        </button>
        <hr className="w-85 mx-auto text-gray-200" />
        <div className="flex items-center gap-3 px-6 py-6 text-xl cursor-pointer">
          <CgMenuGridO />
          <h3 className="text-lg font-semibold">Explore Menu</h3>
        </div>
        <div className="flex items-center gap-3 px-6 py-3 text-xl cursor-pointer">
          <AiTwotoneShop />
          <h3 className="text-lg font-semibold">Branch Locator</h3>
        </div>
        <hr className="w-85 mx-auto text-gray-200" />
        <div className="flex items-center gap-3 px-6 py-3 text-xl cursor-pointer">
          <h3 className="text-lg font-semibold">Blog</h3>
        </div>
        <div className=" px-6  text-xl cursor-pointer">
          <h3 className="text-lg font-semibold">Privacy</h3>
        </div>
        <div className="flex items-center gap-3 w-full absolute bottom-0 justify-center bg-yellow-300 p-3">
          <img
            className="w-10 h-10 rounded-full"
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuWBx6UrIIUWEOObYhfUcoYKl_ho4Ov2kTI_C3rx51Tw&s"
            alt=""
          />
          <h5>Cheezious Hotline.</h5>
          <BsFillTelephoneFill />
        </div>
      </div>
    
        </div>
  );
};

export default Sidebar;

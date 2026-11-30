import React, { useState } from "react";
import Sidebar from "./Sidebar";
import { LuListFilter } from "react-icons/lu";
import { MdLocationPin } from "react-icons/md";
import { MdStorefront } from "react-icons/md";
import { CiSearch } from "react-icons/ci";
import { FaSearch, FaShoppingCart } from "react-icons/fa";
import { BsChevronBarRight, BsChevronRight, BsSendFill } from "react-icons/bs";
import { GoPersonFill } from "react-icons/go";
import { MdOutlineChevronRight } from "react-icons/md";
import Card from "./Card";
import { branches } from "./Data";
import Model from "./Model";
const Navbar = () => {
  const [show, setShow] = useState(false);
  const [dekio,setDekio] = useState(false)
  return (
    <>
      <div className="flex items-center justify-between gap-2 p-2">
        <LuListFilter
          onClick={() => setShow(true)}
          className="text-3xl text-orange-500 mx-3 cursor-pointer shrink-0"
        />

        <img
          src="https://cheezious.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2FmainLogo.c4a33b22.png&w=1200&q=75"
          className="w-30"
          alt=""
        />

        <div className=" rounded-md h-10 w-75 m-2 border border-gray-300 cursor-pointer shrink-0 lg:flex hidden">
          <div className="flex w-1/2 shrink-0 p-2 z-3 bg-yellow-400 items-center gap-2 rounded-md">
            <MdLocationPin className="text-3xl " />
            <button className="font-semibold ">DELEVERY</button>
          </div>
          <div onClick={()=>setDekio(true)} className={"flex w-1/2 p-2 -ms-1 text-gray-500 bg-gray-100 items-center gap-2 rounded-e-md cursor-pointer shrink-0"}>
            <MdStorefront className="text-3xl" />
            <button  className="">PICK-UP</button>
          </div>
        </div>
        <div className="searchbar bg-gray-100  items-center p-2 gap-2 rounded-md flex-1 lg:flex hidden">
          <FaSearch className="shrink-0" />
          <input
            type="text"
            className="w-130  h-7 outline-0"
            placeholder="Find in Cheezious"
          />
        </div>
        <div className="enterbox  items-center border border-gray-300 h-10 w-50 gap-2 px-2 bg-gray-50 cursor-alias lg:flex hidden">
          <BsSendFill className="text-2xl" />
          <input
            type="text"
            className="outline-0 w-full"
            placeholder="Enter the Delivery"
          />
          <MdOutlineChevronRight className="text-3xl" />
        </div>
        <div className="flex gap-5 mx-2">
          <div className="flex text-center  w-max sm:w-25 p-2 z-3 bg-yellow-400 items-center gap-2 rounded-md hover:cursor-pointer hover:bg-gray-500">
            <FaShoppingCart className="text-xl" />
            <button className="font-medium hidden sm:block ">CART</button>
          </div>
          <div className="flex text-center w-max sm:w-25  p-2 z-3 bg-yellow-400 items-center gap-2 rounded-md hover:cursor-pointer hover:bg-gray-500">
            <GoPersonFill className="text-xl" />
            <button className="font-medium hidden sm:block ">LOGIN</button>
          </div>
        </div>
      </div>
      <div className=" rounded-md  w-[90%] mx-auto  border border-gray-300 cursor-pointer shrink-0 lg:hidden flex justify-center items-center m-2">
        <div className="flex w-1/2 shrink-0 p-2 z-3 bg-yellow-400 items-center gap-2 rounded-md">
          <MdLocationPin className="text-3xl " />
          <button className="font-semibold ">DELEVERY</button>
        </div>
        <div className="flex w-1/2 p-2 -ms-1 text-gray-500 bg-gray-100 items-center gap-2 rounded-e-md cursor-pointer shrink-0">
          <MdStorefront className="text-3xl" />
          <button className="">PICK-UP</button>
        </div>
      </div>

      <Sidebar setShow={setShow} show={show} />
      <Model dekio= {dekio} setDekio = {setDekio}/>
    </>
  );
};

export default Navbar;

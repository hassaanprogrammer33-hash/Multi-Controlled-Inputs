import React, { useState } from "react";
import { GoChevronDown } from "react-icons/go";
import { IoSearchOutline } from "react-icons/io5";
import { IoIosHeartEmpty } from "react-icons/io";
import { TiShoppingCart } from "react-icons/ti";
import { IoPersonOutline } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";

const Navbar = () => {
  const [show, setShow] = useState(false);

  return (
    <>
    
      <nav
       className="bg-white flex  items-center justify-around">
        <div className="image">
          <img
            className="w-20 bg-transparent"
            src="https://tint.creativemarket.com/70mROHbrIXzEbkLkkdl52E3hssXh703sbVw9eoM-r04/width:1200/height:800/gravity:nowe/rt:fill-down/el:1/czM6Ly9maWxlcy5jcmVhdGl2ZW1hcmtldC5jb20vaW1hZ2VzL3NjcmVlbnNob3RzL3Byb2R1Y3RzLzY3LzY3NC82NzQyMTEvMS1vLmpwZw?1443028679"
            alt=""
          />
        </div>

        

        <div className="nav-links hidden lg:flex  items-center gap-5">
          <a href="/">Home</a>
          <a href="/">Shop</a>
          <a href="/" className="flex items-center gap-1">
            Catagories <GoChevronDown />
          </a>
          <a href="/">Contact</a>
        </div>

        <div className="search-bar flex items-center gap-2 outline-0 bg-gray-200 rounded-xl p-1 border border-gray-300 w-100">
          <IoSearchOutline />
          <input
            className="border-0 w-full text-black p-0.5"
            type="text"
            placeholder="Search Products"
          />
        </div>
        <div className="shopping-icons flex items-center text-xl gap-3">
          <IoIosHeartEmpty className="text-2xl" />
          <TiShoppingCart className="text-2xl" />
          <div className="button flex items-center gap-3 p-1 bg-green-500 rounded-lg text-white cursor-pointer hover:scale-95">
            <IoPersonOutline />
            Login
          </div>
        </div>
      </nav>
    </>
  );
};
export default Navbar;

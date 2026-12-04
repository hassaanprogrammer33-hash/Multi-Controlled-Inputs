import React, { useState } from "react";

import { GoChevronDown } from "react-icons/go";
import { IoSearchOutline, IoPersonOutline } from "react-icons/io5";
import { IoIosHeartEmpty } from "react-icons/io";
import { TiShoppingCart } from "react-icons/ti";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoClose } from "react-icons/io5";

const Navbar = () => {
  const [show, setShow] = useState(false);

  return (
    <>
      {/* Main Navbar */}
      <nav className="w-full bg-white shadow-sm border-b border-gray-100">
        <div className=" mx-auto px-5 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center">
              <img
                className="w-20 h-auto object-contain mix-blend-multiply"
                src="https://tint.creativemarket.com/70mROHbrIXzEbkLkkdl52E3hssXh703sbVw9eoM-r04/width:1200/height:800/gravity:nowe/rt:fill-down/el:1/czM6Ly9maWxlcy5jcmVhdGl2ZW1hcmtldC5jb20vaW1hZ2VzL3NjcmVlbnNob3RzL3Byb2R1Y3RzLzY3LzY3NC82NzQyMTEvMS1vLmpwZw?1443028679"
                alt="Logo"
              />
            </div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              <a
                href="/"
                className="text-gray-700 font-medium hover:text-green-600 transition"
              >
                Home
              </a>

              <a
                href="/"
                className="text-gray-700 font-medium hover:text-green-600 transition"
              >
                Shop
              </a>

              <a
                href="/"
                className="flex items-center gap-1 text-gray-700 font-medium hover:text-green-600 transition"
              >
                Categories
                <GoChevronDown />
              </a>

              <a
                href="/"
                className="text-gray-700 font-medium hover:text-green-600 transition"
              >
                Contact
              </a>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5 w-60 xl:w-80 focus-within:border-green-500 transition">
              <IoSearchOutline className="text-xl text-gray-500" />

              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-transparent outline-none text-sm text-gray-700 placeholder:text-gray-400"
              />
            </div>

            {/* Shopping Icons & Login */}
            <div className="flex items-center gap-4 lg:gap-5">
              <button className="relative text-gray-700 hover:text-green-600 cursor-pointer transition">
                <IoIosHeartEmpty className="text-2xl" />
              </button>

              <button className="relative text-gray-700 hover:text-green-600 cursor-pointer transition">
                <TiShoppingCart className="text-2xl" />
              </button>

              <button className="hidden cursor-pointer sm:flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-full font-medium text-sm transition-all hover:shadow-md">
                <IoPersonOutline className="text-lg" />
                Login
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setShow(!show)}
                className="lg:hidden text-2xl text-gray-700 cursor-pointer"
              >
                {show ? <IoClose /> : <RxHamburgerMenu />}
              </button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <div className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-full px-4 py-2.5">
              <IoSearchOutline className="text-xl text-gray-500" />

              <input
                type="text"
                placeholder="Search products..."
                className="w-full bg-transparent outline-none text-sm"
              />
            </div>
          </div>

          {/* Mobile Navigation */}
          {show && (
            <div className="lg:hidden border-t border-gray-100 py-5 flex flex-col gap-5">
              <a
                href="/"
                className="text-gray-700 font-medium hover:text-green-600"
              >
                Home
              </a>

              <a
                href="/"
                className="text-gray-700 font-medium hover:text-green-600"
              >
                Shop
              </a>

              <a
                href="/"
                className="flex items-center gap-2 text-gray-700 font-medium hover:text-green-600"
              >
                Categories
                <GoChevronDown />
              </a>

              <a
                href="/"
                className="text-gray-700 font-medium hover:text-green-600"
              >
                Contact
              </a>

              <button className="sm:hidden flex items-center justify-center gap-2 bg-green-600 text-white py-2.5 rounded-full font-medium">
                <IoPersonOutline />
                Login
              </button>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navbar;

import React, { use, useState } from "react";
import toast from "react-hot-toast";
import {
  FaLinkedinIn,
  FaFacebookF,
  FaInstagram,
  FaGithub,
} from "react-icons/fa";
import { MdEmail } from "react-icons/md";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const handleChange = () => {
    if (emailPattern.test(email) === false) {
      toast.error("Invalid Email");
      setError(true);
      setSuccess(false);
     
    } else {
      toast.success("Correct Email");
      setError(false);
      setSuccess(true);
    }

    setTimeout(() => {
        setError(false);
        setSuccess(false);
    }, 2000);

    setEmail("");
};

  return (
    <footer className="bg-green-950 text-white mt-5">
      {/* Main Footer */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 px-6 md:px-12 py-12">
        {/* Brand Section */}
        <div>
          <h1 className="text-3xl font-bold">
            Shop<span className="text-green-400">Mate</span>
          </h1>

          <p className="text-gray-300 text-sm mt-4 max-w-sm leading-6">
            Your trusted online shopping partner. Discover quality products at
            great prices and enjoy a better shopping experience.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4 mt-6">
            <a href="https://www.linkedin.com/in/muhammad-hassaan2026/">
              <FaLinkedinIn className="text-xl bg-green-300 text-green-950 h-10 w-10 p-2 rounded-full cursor-pointer hover:bg-green-400 transition" />
            </a>

            <a href="https://www.facebook.com/profile.php?id=61588508916891">
              <FaFacebookF className="text-xl bg-green-300 text-green-950 h-10 w-10 p-2 rounded-full cursor-pointer hover:bg-green-400 transition" />
            </a>
            <a href="https://www.instagram.com/hassaanprogrammer33/">
              <FaInstagram className="text-xl bg-green-300 text-green-950 h-10 w-10 p-2 rounded-full cursor-pointer hover:bg-green-400 transition" />
            </a>
            <a href="https://github.com/hassaanprogrammer33-hash">
              <FaGithub className="text-xl bg-green-300 text-green-950 h-10 w-10 p-2 rounded-full cursor-pointer hover:bg-green-400 transition" />
            </a>
          </div>
        </div>

        {/* Newsletter Section */}
        <div>
          <h2 className="text-xl font-bold">Stay Connected</h2>

          <p className="text-gray-300 text-sm mt-3 mb-5">
            Subscribe to get updates about new products and special offers.
          </p>

          <div className="flex items-center gap-2 max-w-md">
            <div className="flex items-center gap-2 bg-white rounded-lg px-3 flex-1 min-w-0">
              <MdEmail className="text-gray-500 text-xl shrink-0" />

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                placeholder="Enter your email"
                className="py-3 w-full min-w-0 outline-none text-gray-800 text-sm"
              />
            </div>

            <button
              onClick={handleChange}
              className="bg-green-500 hover:bg-green-600 transition px-4 py-3 rounded-lg text-sm font-semibold shrink-0 cursor-pointer"
            >
              Subscribe
            </button>
          </div>
          {error && (
            <p className="text-red-300 text-xl my-2">Invalid Email</p>
          )}
          {success && (
            <p className="text-green-300 text-xl my-2">Correct Email</p>
          )}
        </div>
      </div>

      {/* Copyright Section */}
      <div className="border-t border-white/20 text-center py-5 px-4">
        <p className="text-gray-300 text-sm">
          © 2026 ShopMate. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;

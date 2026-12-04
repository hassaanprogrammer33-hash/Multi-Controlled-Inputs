import React from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import Shopbycatagories from "./Shopbycatagories";
import FeaturedProducts from "./FeaturedProducts";
import WhyShopMate from "./WhyShopMate";
import Footer from "./Footer";

const Secommerence = () => {
  return (
    <>
      <div className="">
        <Navbar />
        <HeroSection/>
        <Shopbycatagories/>
        <FeaturedProducts/>
        <WhyShopMate/>
        <Footer/>
      </div>
    </>
  );
};

export default Secommerence;

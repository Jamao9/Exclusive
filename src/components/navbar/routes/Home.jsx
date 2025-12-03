import React from "react";
import Slider from "../../main/slider/Slider";
import FlashSales from "../../main/flash/FlashSales";
import Categories from "../../main/categories/Categories";
import FlashSales2 from "../../main/flash2/FlashSales2";
import HeroBanner from "../../main/hero/HeroBanner";
import Our from "../../main/ourcategories/Our";
import NewArrival from "../../main/newArrival/NewArrival";

function Home() {
  return (
    <>
      <Slider />
      <FlashSales />
      <Categories />
      <FlashSales2 />
      <HeroBanner />
      <Our />
      <NewArrival/>
    </>
  );
}

export default Home;

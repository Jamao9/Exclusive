import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "./slider.css";

import iphone from "../../../assets/iphone.png"; 
import laptop from "../../../assets/macbook.png"; 
import headphone from "../../../assets/ps5.png"; 

function SliderSection() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: false,
  };

  const categories = [
    "Woman’s Fashion",
    "Men’s Fashion",
    "Electronics",
    "Home & Lifestyle",
    "Medicine",
    "Sports & Outdoor",
    "Baby’s & Toys",
    "Groceries & Pets",
    "Health & Beauty",
  ];

  const slides = [
    {
      id: 1,
      img: iphone,
      title: "iPhone 14 Series",
      desc: "Up to 10% off Voucher",
    },
    {
      id: 2,
      img: laptop,
      title: "MacBook Pro",
      desc: "Save up to $200 instantly",
    },
    {
      id: 3,
      img: headphone,
      title: "Wireless Headphones",
      desc: "Extra Bass with 20% Discount",
    },
  ];

  return (
    <main className="slider-main">
      <div className="categories">
        {categories.map((cat, index) => (
          <p key={index}>
            {cat} {cat.includes("Fashion") && <span>›</span>}
          </p>
        ))}
      </div>

      <div className="slider-container">
        <Slider {...settings}>
          {slides.map((item) => (
            <div key={item.id} className="slider-item">
              <div className="slider-text">
                <p className="brand">{item.title}</p>
                <h2>{item.desc}</h2>
                <button className="shop-btn">Shop Now →</button>
              </div>
              <img src={item.img} alt={item.title} className="slider-img" />
            </div>
          ))}
        </Slider>
      </div>
    </main>
  );
}

export default SliderSection;

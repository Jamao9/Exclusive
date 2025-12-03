import React from 'react'

import { useEffect, useState } from "react";
import "./HeroBanner.css";
import jbl from "../../../assets/jbl.png";

function HeroBanner() {
    const calculateTimeLeft = () => {
    const targetDate = new Date("2025-12-31T23:59:59").getTime();
    const now = new Date().getTime();
    const diff = targetDate - now;

    let timeLeft = {};
    if (diff > 0) {
      timeLeft = {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      };
    }
    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
   <>
     <section className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <p className="hero-category">Categories</p>
          <h1 className="hero-title">Enhance Your Music Experience</h1>

          <div className="timer">
            <div className="time-box">
              <h2>{String(timeLeft.hours || 0).padStart(2, "0")}</h2>
              <p>Days</p>
            </div>
            <div className="time-box">
              <h2>{String(timeLeft.days || 0).padStart(2, "0")}</h2>
              <p>Hours</p>
            </div>
            <div className="time-box">
              <h2>{String(timeLeft.minutes || 0).padStart(2, "0")}</h2>
              <p>Minutes</p>
            </div>
            <div className="time-box">
              <h2>{String(timeLeft.seconds || 0).padStart(2, "0")}</h2>
              <p>Seconds</p>
            </div>
          </div>

          <button className="buy-btn">Buy Now!</button>
        </div>

        <div className="hero-image">
          <img src={jbl} alt="Speaker" />
        </div>
      </div>
    </section>
   </>
  )
}

export default HeroBanner
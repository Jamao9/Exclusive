import React from "react";
import "./NewArrival.css";

import ps5 from "../../../assets/playstation5.png";
import woman from "../../../assets/woman.png";
import speaker from "../../../assets/amazon.png";
import parfume from "../../../assets/parfume.png";

function NewArrival() {
  return (
    <>
    <div className="by">
        <div className="section-title">Featured</div>
        <h2>New Arrival</h2>
      </div>

      <div className="boox">
        <div class="leftt">
          <div class="text-stillari">
            <h3>PlayStation 5</h3>
            <p>
              Black and White version of the PS5 <br /> coming out on sale.
            </p>
            <a href="#" className="btn2">
              Shop Now
            </a>
          </div>
        </div>
        <div className="rightt">
          <div className="frame685">
            <h3>Women’s Collections</h3>
            <p>
              Featured woman collections that <br /> give you another vibe.
            </p>
            <a href="#" className="btn2">
              Shop Now
            </a>
          </div>
          <div className="frame686">
            <h3>Speakers</h3>
            <p>Amazon wireless speakers</p>
            <a href="#" className="btn2">
              Shop Now
            </a>
          </div>
          <div className="frame687">
            <h3>Perfume</h3>
            <p>GUCCI INTENSE OUD EDP</p>
            <a href="#" className="btn2">
              Shop Now
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

export default NewArrival;

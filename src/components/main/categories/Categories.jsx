import React from 'react'
import { useState } from "react";
import { Camera, Smartphone, Monitor, Headphones, Gamepad, Watch } from "lucide-react";
import "./categories.css"


const categories = [
  { name: "Phones", icon: <Smartphone size={28} /> },
  { name: "Computers", icon: <Monitor size={28} /> },
  { name: "SmartWatch", icon: <Watch size={28} /> },
  { name: "Camera", icon: <Camera size={28} /> },
  { name: "HeadPhones", icon: <Headphones size={28} /> },
  { name: "Gaming", icon: <Gamepad size={28} /> },
];
function Categories() {
 const [active, setActive] = useState("Camera");
  return (
    
    <>
      <section className="category-section">
      <div className="category-container">
        <div className="category-header">
          <p className="category-subtitle">Categories</p>
          <h2 className="category-title">Browse By Category</h2>
        </div>

        <div className="category-list">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => setActive(cat.name)}
              className={`category-item ${active === cat.name ? "active" : ""}`}
            >
              <div className="category-icon">{cat.icon}</div>
              <span className="category-name">{cat.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
    </>
  )
}

export default Categories
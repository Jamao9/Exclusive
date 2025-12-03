import React, { useEffect, useState } from 'react'
import './Header.css'
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart, User } from 'lucide-react';

function Header() {

  const [wishlistCount, setWishlistCount] = useState(0);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("wishlistItems")) || [];
    setWishlistCount(saved.length);

    const handleStorage = () => {
      const updated = JSON.parse(localStorage.getItem("wishlistItems")) || [];
      setWishlistCount(updated.length);
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);


  return (
    <>
      <nav>
        <h1>Exclusive</h1>

        <div className="center-nav">
          <Link to="/home" className="Link">Home</Link>
          <Link to="/contact" className="Link">Contact</Link>
          <Link to="/about" className="Link">About</Link>
          <Link to="/signup" className="Link">SignUp</Link>
        </div>

        <div className="end-nav">
          <div className="input-sourch">
            <input type="text" placeholder="What are you looking for?" />

            <svg xmlns="http://www.w3.org/2000/svg" height="32px" viewBox="0 -960 960 960" width="32px" fill="black">
              <path d="M784-120 532-372q-30 24-69 38t-83 14q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l252 252-56 56ZM380-400q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z" />
            </svg>
          </div>

          <Link to="/wishlist" className="wishlist-icon">
            <Heart size={28} style={{ cursor: "pointer" }} />

            {wishlistCount > 0 && (
              <span className="wishlist-count">{wishlistCount}</span>
            )}
          </Link>

          <Link to="/shoppingCart" className="Link">
            <ShoppingCart height="32px" width="32px" style={{ cursor: "pointer" }} />
          </Link>
            
          <Link to='/accauntPage' className='Link'>
          <User height='32px' width='32px' style={{ cursor: "pointer" }}  />
          </Link>
        </div>
      </nav>
    </>
  )
}

export default Header

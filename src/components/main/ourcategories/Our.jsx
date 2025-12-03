import React, { useState } from 'react';
import { Heart } from "lucide-react";
import "./Our.css";

import dog from '../../../assets/dog food.png'
import canon from '../../../assets/canon.png'
import laptop from '../../../assets/asuslaptop.png'
import gel from '../../../assets/gel.png'
import mers from '../../../assets/mers.png'
import butsa from '../../../assets/butsa.png'
import gamepad from '../../../assets/gamepad.png'
import jacket from '../../../assets/jacket.png'


const initialProducts = [
     { id: 1, img: dog, name: "Breed Dry Dog Food", oldPrice: 160, newPrice: 120, discount: 40, rating: 65 },
    { id: 2, img: canon, name: "CANON EOS DSLR Camera", oldPrice: 1160, newPrice: 960, discount: 35, rating: 65,},
    { id: 3, img: laptop, name: "ASUS FHD Gaming Laptop", oldPrice: 400, newPrice: 370, discount: 30, rating: 65 },
    { id: 4, img: gel, name: "Curology Product Set", oldPrice: 360, newPrice: 375, discount: 25, rating: 65 },
    { id: 5, img: mers, name: "Kids Electric Car", oldPrice: 160, newPrice: 120, discount: 40, rating: 65 },
    { id: 6, img: butsa, name: "Jr. Zoom Soccer Cleats", oldPrice: 1160, newPrice: 960, discount: 35, rating: 65 },
    { id: 7, img: gamepad, name: "GP11 Shooter USB Gamepad", oldPrice: 400, newPrice: 370, discount: 30, rating: 65 },
    { id: 8, img: jacket, name: "Quilted Satin Jacket", oldPrice: 360, newPrice: 375, discount: 25, rating: 65,},
];

const additionalProducts = [
    { id: 9, img: dog, name: "Another Dog Food", oldPrice: 150, newPrice: 110, discount: 26, rating: 70 },
    { id: 10, img: canon, name: "Newer DSLR Camera", oldPrice: 1500, newPrice: 1300, discount: 14, rating: 80 },
    { id: 11, img: laptop, name: "Gaming Laptop 2.0", oldPrice: 450, newPrice: 400, discount: 11, rating: 60 },
    { id: 12, img: gel, name: "Advanced Skin Care Set", oldPrice: 400, newPrice: 350, discount: 12, rating: 75 },
    { id: 13, img: mers, name: "Kids Electric Car", oldPrice: 160, newPrice: 120, discount: 40, rating: 65 },
    { id: 14, img: butsa, name: "Jr. Zoom Soccer Cleats", oldPrice: 1160, newPrice: 960, discount: 35, rating: 65 },
    { id: 15, img: gamepad, name: "GP11 Shooter USB Gamepad", oldPrice: 400, newPrice: 370, discount: 30, rating: 65 },
    { id: 16, img: jacket, name: "Quilted Satin Jacket", oldPrice: 360, newPrice: 375, discount: 25, rating: 65,},
];


function Our() {
    const [products, setProducts] = useState(initialProducts);
    const [isExpanded, setIsExpanded] = useState(false);

    const getInitialLikes = () => {
        const saved = localStorage.getItem("likedItems");
        return saved ? JSON.parse(saved) : {};
    };
    const [likedItems, setLikedItems] = useState(getInitialLikes);

    const updateWishlist = (product, isLiked) => {
        const savedWishlist = JSON.parse(localStorage.getItem("wishlistItems")) || [];
        const existsIndex = savedWishlist.findIndex((item) => item.id === product.id);
        
        if (isLiked) {
            if (existsIndex === -1) {
                savedWishlist.push(product);
            }
        } else {
            if (existsIndex !== -1) {
                savedWishlist.splice(existsIndex, 1);
            }
        }
        localStorage.setItem("wishlistItems", JSON.stringify(savedWishlist));
    };


    const toggleLike = (productId) => {
        const item = [...initialProducts, ...additionalProducts].find(p => p.id === productId);
        if (!item) return;

        setLikedItems((prev) => {
            const isCurrentlyLiked = !!prev[productId];
            const updated = { ...prev, [productId]: !isCurrentlyLiked };
            localStorage.setItem("likedItems", JSON.stringify(updated)); 

            updateWishlist(item, !isCurrentlyLiked);

            return updated;
        });
    };

    const handleAddToCart = (product) => {
        const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
        const existsIndex = savedCart.findIndex(item => item.id === product.id);

        if (existsIndex > -1) {
            savedCart[existsIndex].quantity += 1;
        } else {
            savedCart.push({ ...product, quantity: 1 });
        }
        localStorage.setItem("cartItems", JSON.stringify(savedCart));
        alert(`${product.name} savatga qo'shildi!`);
    };

    const handleViewAllClick = () => {
        if (isExpanded) {
            setProducts(initialProducts);
        } else {
            setProducts([...initialProducts, ...additionalProducts]);
        }
        setIsExpanded(!isExpanded);
    };

    return (
        <section className="products-section">
            <div className="products-header">
                <div>
                    <p className="subtitle">Today's</p>
                    <h2 className="title">Explore Our Products</h2>
                </div>
            </div>
            <div className="products-grid">
                {products.map((item) => (
                    <div className="product-card" key={item.id}>
                        <div className="product-image-box">
                            <span className="discount-badge">-{item.discount}%</span>
                            <button className="heart-icon-btn" onClick={() => toggleLike(item.id)}>
                                <Heart 
                                    className={`heart-btn ${likedItems[item.id] ? "liked" : ""}`} 
                                    size={24} 
                                    fill={likedItems[item.id] ? "#DB4444" : "none"}
                                    style={{ cursor: "pointer" }} 
                                />
                            </button>
                            <img src={item.img} alt={item.name} />
                            <button 
                                className="add-to-cart-btn"
                                onClick={() => handleAddToCart(item)}
                            >
                                Add To Cart
                            </button>
                        </div>

                        <p className="product-name">{item.name}</p>
                        <div className="product-prices">
                            <span className="new-price">${item.newPrice}</span>
                            <span className="old-price">${item.oldPrice}</span>
                        </div>
                        <p className="rating">
                            ★★★★★ <span>({item.rating})</span>
                        </p>
                    </div>
                ))}
            </div>
        
            <button 
                className="view-all-btn" 
                onClick={handleViewAllClick}
            >
                {isExpanded ? "View Less Products" : "View All Products"}
            </button>
        </section>
    )
}

export default Our;
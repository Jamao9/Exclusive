import React, { useState, useRef } from "react";
import Slider from "react-slick";
import { Heart, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import "./flashsales.css";

import Conso from "../../../assets/Conso.png";
import ak900 from "../../../assets/ak900.png";
import monitor from "../../../assets/monitor.png"; 
import chair from "../../../assets/chair.png"; 

const allProducts = [
    { id: 1, img: Conso, name: "HAVIT HV-G92 Gamepad", oldPrice: 160, newPrice: 120, discount: 40, rating: 88, ratingStars: 4 },
    { id: 2, img: ak900, name: "AK-900 Wired Keyboard", oldPrice: 1160, newPrice: 960, discount: 35, rating: 75, ratingStars: 4 },
    { id: 3, img: monitor, name: "IPS LCD Gaming Monitor", oldPrice: 400, newPrice: 370, discount: 30, rating: 99, ratingStars: 5 },
    { id: 4, img: chair, name: "S-Series Comfort Chair", oldPrice: 400, newPrice: 375, discount: 25, rating: 55, ratingStars: 4 },
    { id: 5, img: Conso, name: "Red Dragon Gamepad", oldPrice: 200, newPrice: 150, discount: 25, rating: 60, ratingStars: 4 },
    { id: 6, img: ak900, name: "Mechanical Keyboard X", oldPrice: 800, newPrice: 700, discount: 12, rating: 40, ratingStars: 3 },
    { id: 7, img: monitor, name: "OLED Pro Display", oldPrice: 1200, newPrice: 1000, discount: 17, rating: 120, ratingStars: 5 },
    { id: 8, img: chair, name: "Ergonomic Desk Chair", oldPrice: 300, newPrice: 250, discount: 16, rating: 90, ratingStars: 4 },
];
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


const FlashSales = () => {
    const [isViewingAll, setIsViewingAll] = useState(false); 
    const sliderRef = useRef(null);

    const visibleProducts = isViewingAll ? allProducts : allProducts.slice(0, 4);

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


    const toggleLike = (item) => {
        const id = item.id;
        setLikedItems((prev) => {
            const isCurrentlyLiked = !!prev[id];
            const updated = { ...prev, [id]: !isCurrentlyLiked };
            localStorage.setItem("likedItems", JSON.stringify(updated));
            
            updateWishlist(item, !isCurrentlyLiked); 

            return updated;
        });
    };

    const handleViewAll = () => {
        setIsViewingAll(true);
    };

    const PrevArrow = ({ onClick }) => (
        <button className="slick-prev" onClick={onClick}>
            <ChevronLeft />
        </button>
    );

    const NextArrow = ({ onClick }) => (
        <button className="slick-next" onClick={onClick}>
            <ChevronRight />
        </button>
    );

    const settings = {
        dots: false,
        infinite: false, 
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        prevArrow: <PrevArrow onClick={() => sliderRef.current.slickPrev()} />,
        nextArrow: <NextArrow onClick={() => sliderRef.current.slickNext()} />,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3, slidesToScroll: 3 } },
            { breakpoint: 768, settings: { slidesToShow: 2, slidesToScroll: 2 } },
            { breakpoint: 480, settings: { slidesToShow: 1, slidesToScroll: 1 } },
        ]
    };

    return (
        <section className="flash-sales">
            <div className="flash-header-container">
                <div className="flash-header">
                    <p>Today's</p>
                    <h2>Flash Sales</h2>
                </div>
                
                <div className="nav-arrows-slider">
                    <PrevArrow onClick={() => sliderRef.current.slickPrev()} />
                    <NextArrow onClick={() => sliderRef.current.slickNext()} />
                </div>
            </div>

            <Slider ref={sliderRef} {...settings}>
                {visibleProducts.map((item) => (
                    <div key={item.id}>
                        <ProductCard 
                            item={item} 
                            likedItems={likedItems} 
                            toggleLike={toggleLike} 
                            onAddToCart={handleAddToCart} // ⭐ QO'SHILDI
                        />
                    </div>
                ))}
            </Slider>

            {!isViewingAll && visibleProducts.length < allProducts.length && (
                <div className="flash-sales-footer">
                    <button className="view-all-btn" onClick={handleViewAll}>
                        View All Products
                    </button>
                </div>
            )}
        </section>
    );
};


const ProductCard = ({ item, likedItems, toggleLike, onAddToCart }) => (
    <div className="product-card">
        <div className="image-box">
            <span className="discount-badge">-{item.discount}%</span>
            
            <div className="icon-group">
                <button 
                    className={`icon-btn heart-btn ${likedItems[item.id] ? "liked" : ""}`}
                    onClick={() => { toggleLike(item); }} 
                >
                    <Heart size={18} fill={likedItems[item.id] ? "#DB4444" : "none"} />
                </button>
                <button className="icon-btn eye-btn">
                    <Eye size={18} />
                </button>
            </div>

            <img src={item.img} alt={item.name} />
            <button className="add-to-cart-btn" onClick={() => onAddToCart(item)}>
                Add To Cart
            </button> 
        </div>
        
        <h4 className="product-name">{item.name}</h4>
        <div className="price-container">
            <span className="current-price">${item.newPrice}</span>
            <span className="old-price">${item.oldPrice}</span>
        </div>
        <div className="rating-container">
            <span className="rating-stars">
                {'⭐️'.repeat(item.ratingStars)}{'✩'.repeat(5 - item.ratingStars)}
            </span>
            <span className="review-count">({item.rating})</span>
        </div>
    </div>
);

export default FlashSales;
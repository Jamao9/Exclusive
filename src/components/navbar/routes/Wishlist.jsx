import React, { useState, useEffect } from 'react';
import { Trash2, ShoppingBag } from "lucide-react";
import "./Wishlist.css"; 

const Wishlist = () => {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [likedItems, setLikedItems] = useState({});

    useEffect(() => {
        const savedWishlist = JSON.parse(localStorage.getItem("wishlistItems")) || [];
        setWishlistItems(savedWishlist);
        
        const initialLikes = savedWishlist.reduce((acc, item) => {
            acc[item.id] = true; 
            return acc;
        }, {});
        setLikedItems(initialLikes);
        
    }, []);
    
    const handleRemove = (productId) => {
        const updatedWishlist = wishlistItems.filter(item => item.id !== productId);
        setWishlistItems(updatedWishlist);
        localStorage.setItem("wishlistItems", JSON.stringify(updatedWishlist));

        setLikedItems(prev => {
            const { [productId]: removed, ...rest } = prev;
            localStorage.setItem("likedItems", JSON.stringify(rest));
            return rest;
        });
    };
    
    const handleMoveToCart = (product) => {
        const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
        const exists = savedCart.find(item => item.id === product.id);
        
        if (!exists) {
            savedCart.push({ ...product, quantity: 1 });
            localStorage.setItem("cartItems", JSON.stringify(savedCart));
            alert(`${product.name} savatga qo'shildi!`);
        } else {
            alert(`${product.name} allaqachon savatda mavjud.`);
        }
        
        handleRemove(product.id);
    };

    const handleMoveAllToCart = () => {
        if (wishlistItems.length === 0) return;

        let cartItems = JSON.parse(localStorage.getItem("cartItems")) || [];
        let movedCount = 0;

        wishlistItems.forEach(item => {
            const exists = cartItems.find(cartItem => cartItem.id === item.id);
            if (!exists) {
                cartItems.push({ ...item, quantity: 1 });
                movedCount++;
            }
        });

        localStorage.setItem("cartItems", JSON.stringify(cartItems));

        setWishlistItems([]);
        localStorage.removeItem("wishlistItems");
        setLikedItems({});
        localStorage.removeItem("likedItems");

        alert(`${movedCount} ta mahsulot savatga o'tkazildi!`);
    };

    const WishlistCard = ({ item }) => (
        <div className="wishlist-card">
            <div className="wishlist-image-box">
                {item.discount && <span className="discount-badge">-{item.discount}%</span>}
                
                <div className="wishlist-icon-group">
                    <button 
                        className="icon-btn remove-btn"
                        onClick={() => handleRemove(item.id)}
                    >
                        <Trash2 size={20} color="#000" />
                    </button>
                </div>
                
                <img src={item.img} alt={item.name} />
                
                <button 
                    className="add-to-cart-btn-wishlist"
                    onClick={() => handleMoveToCart(item)}
                >
                    <ShoppingBag size={18} /> Add To Cart
                </button>
            </div>
            
            <h4 className="product-name-wishlist">{item.name}</h4>
            <div className="price-container-wishlist">
                <span className="current-price-wishlist">${item.newPrice}</span>
                {item.oldPrice && <span className="old-price-wishlist">${item.oldPrice}</span>}
            </div>
        </div>
    );


    return (
        <div className="wishlist-container">
            <div className="wishlist-header">
                <h1>Wishlist ({wishlistItems.length})</h1>
                <button 
                    className="move-all-btn"
                    onClick={handleMoveAllToCart}
                    disabled={wishlistItems.length === 0}
                >
                    Move All To Bag
                </button>
            </div>

            {wishlistItems.length > 0 ? (
                <div className="wishlist-grid">
                    {wishlistItems.map((item) => (
                        <WishlistCard key={item.id} item={item} />
                    ))}
                </div>
            ) : (
                <p className="empty-wishlist-message">Your favorites list is empty. Add products!   </p>
            )}

            <div className="just-for-you-section">
                <div className="just-for-you-header">
                    <h2>Just For You</h2>
                    <button className="see-all-btn">See All</button>
                </div>
            </div>
        </div>
    );
};

export default Wishlist;
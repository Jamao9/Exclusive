import React, { useState, useEffect } from 'react';
import { Minus, Plus, Trash2 } from 'lucide-react';
import "./ShoppingCart.css";

const ShoppingCart = () => {
    const [cartItems, setCartItems] = useState([]);
    const [couponCode, setCouponCode] = useState('');
    const [discount, setDiscount] = useState(0);
    const shippingFee = 0; 

    useEffect(() => {
        const savedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
        setCartItems(savedCart);
    }, []);

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => total + (item.newPrice * item.quantity), 0);
    };

    const subtotal = calculateSubtotal();
    const total = subtotal - discount + shippingFee;

    const handleQuantityChange = (id, newQuantity) => {
        const quantity = parseInt(newQuantity);
        if (isNaN(quantity) || quantity < 0) return;

        const updatedCart = cartItems.map(item => 
            item.id === id ? { ...item, quantity: quantity } : item
        );
        setCartItems(updatedCart);
    };

    const handleUpdateCart = () => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
        alert("Savat yangilandi!");
    };
    
    const handleRemoveItem = (id) => {
        const updatedCart = cartItems.filter(item => item.id !== id);
        setCartItems(updatedCart);
        localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    };

    const handleApplyCoupon = () => {
        if (couponCode.toUpperCase() === 'FREE20','Abbos') {
            setDiscount(subtotal * 0.20); 
            alert("Kupon qo'llanildi! 20% chegirma berildi.");
        } else {
            setDiscount(0);
            alert("Noto'g'ri kupon kodi.");
        }
        setCouponCode('');
    };
    const handleApplyCoupon2 = () => {
        if (couponCode.toUpperCase() === 'FREE20','Abbos') {
            setDiscount(subtotal * 0.20); 
            alert("Kupon qo'llanildi! 20% chegirma berildi.");
        } else {
            setDiscount(0);
            alert("Noto'g'ri kupon kodi.");
        }
        setCouponCode('');
    };
    

    // 7. Checkout (to'lovga o'tish)
    const handleCheckout = () => {
        alert("To'lovga o'tish jarayoni boshlanadi. Jami: $" + total.toFixed(2));
    };

    return (
        <div className="cart-container">
            <div className="cart-breadcrumb">
                <span className="breadcrumb-link">Home</span> / <span>Cart</span>
            </div>

            <div className="cart-table-wrapper">
                <div className="cart-table-header">
                    <div className="header-product">Product</div>
                    <div className="header-price">Price</div>
                    <div className="header-quantity">Quantity</div>
                    <div className="header-subtotal">Subtotal</div>
                </div>

                {cartItems.length > 0 ? (
                    cartItems.map((item) => (
                        <div className="cart-table-row" key={item.id}>
                            <div className="row-product">
                                <img 
                                    src={item.img} 
                                    alt={item.name} 
                                    className="cart-product-img"
                                />
                                <span className="product-name">{item.name}</span>
                                <button 
                                    className="remove-item-btn" 
                                    onClick={() => handleRemoveItem(item.id)}
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                            <div className="row-price">${item.newPrice.toFixed(2)}</div>
                            <div className="row-quantity">
                                <input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={(e) => handleQuantityChange(item.id, e.target.value)}
                                    className="quantity-input"
                                />
                            </div>
                            <div className="row-subtotal">
                                ${(item.newPrice * item.quantity).toFixed(2)}
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="empty-cart-message">Savat hozircha bo'sh.</div>
                )}
            </div>

            <div className="cart-actions-bottom">
                <button className="return-shop-btn">Return To Shop</button>
                <button className="update-cart-btn" onClick={handleUpdateCart}>Update Cart</button>
            </div>

            <div className="cart-footer">
                <div className="coupon-section">
                    <input 
                        type="text" 
                        placeholder="Coupon Code" 
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        className="coupon-input"
                    />
                    <button className="apply-coupon-btn" onClick={ handleApplyCoupon    }>
                        Apply Coupon
                    </button>
                </div>

                <div className="cart-total-box">
                    <h3>Cart Total</h3>
                    <div className="total-row">
                        <span>Subtotal:</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                    {discount > 0 && (
                        <div className="total-row discount-row">
                            <span>Discount:</span>
                            <span className="discount-amount">-${discount.toFixed(2)}</span>
                        </div>
                    )}
                    <div className="total-row shipping-row">
                        <span>Shipping:</span>
                        <span>{shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}</span>
                    </div>
                    <div className="total-row final-total">
                        <span>Total:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <button className="checkout-btn" onClick={handleCheckout}>
                        Procees to checkout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ShoppingCart;
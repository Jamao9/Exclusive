import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import "./AccountPage.css"; 

const AccountPage = () => {
    const [user, setUser] = useState({
        firstName: "",
        lastName: "",
        email: "",
        address: "",
        currentPassword: "",
        newPassword: ""
    });

    const [activeSection, setActiveSection] = useState('profile'); 

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSave = (e) => {
        e.preventDefault();
        console.log("Yangilangan ma'lumotlar:", user);
        alert("Profilingiz muvaffaqiyatli yangilandi!");
    };
    
    const menuItems = [
        { id: 'manage', title: 'Manage My Account', isMain: true },
        { id: 'profile', title: 'My Profile' },
        { id: 'address', title: 'Address Book' },
        { id: 'payment', title: 'My Payment Options' },
        { id: 'orders', title: 'My Orders', isMain: true },
        { id: 'returns', title: 'My Returns' },
        { id: 'cancellations', title: 'My Cancellations' },
    ];
    
    const renderContent = () => {
        if (activeSection !== 'profile') {
            return (
                <div className="account-content-placeholder">
                    <h2>{menuItems.find(item => item.id === activeSection)?.title || "Kontent"}</h2>
                    <p>Bu yerda "{menuItems.find(item => item.id === activeSection)?.title}" bo'limining kontenti bo'ladi.</p>
                </div>
            );
        }

        return (
            <div className="edit-profile-form-container">
                <h2>Edit Your Profile</h2>
                <form onSubmit={handleSave}>
                    <div className="name-inputs">
                        <div className="form-group">
                            <label htmlFor="firstName">First Name</label>
                            <input 
                                type="text" 
                                id="firstName"
                                name="firstName"
                                value={user.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="lastName">Last Name</label>
                            <input 
                                type="text" 
                                id="lastName"
                                name="lastName"
                                value={user.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input 
                            type="email" 
                            id="email"
                            name="email"
                            value={user.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    <div className="form-group">
                        <label htmlFor="address">Address</label>
                        <input 
                            type="text" 
                            id="address"
                            name="address"
                            value={user.address}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    
                    {/* Parolni O'zgartirish Qismi */}
                    <div className="password-update-section">
                        <div className="form-group">
                            <input 
                                type="password" 
                                placeholder="Current Password"
                                name="currentPassword"
                                value={user.currentPassword}
                                onChange={handleChange}
                            />
                        </div>
                        <div className="form-group">
                            <input 
                                type="password" 
                                placeholder="New Password"
                                name="newPassword"
                                value={user.newPassword}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    
                    <div className="form-actions">
                        <button type="button" className="cancel-btn">Cancel</button>
                        <button type="submit" className="save-btn">Save Changes</button>
                    </div>
                </form>
            </div>
        );
    };

    return (
        <div className="account-page-container">
            {/* Breadcrumb (Navigatsiya yo'li) */}
            <div className="breadcrumb">
                <span className="breadcrumb-link">Home</span>
                <ChevronRight size={16} />
                <span>My Account</span>
            </div>
            
            <div className="account-main-layout">
                {/* Chap Taraf: Navigatsiya Menyu */}
                <div className="account-sidebar">
                    <h4 className="welcome-text">Welcome! <span className="user-name">{user.firstName}</span></h4>
                    
                    <div className="menu-list">
                        {menuItems.map(item => (
                            <div key={item.id}>
                                {item.isMain && <p className="menu-main-title">{item.title}</p>}
                                {!item.isMain && (
                                    <button 
                                        className={`menu-item ${activeSection === item.id ? 'active' : ''}`}
                                        onClick={() => setActiveSection(item.id)}
                                    >
                                        {item.title}
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                    
                    <button className="logout-btn">Log Out</button>
                </div>
                
                {/* O'ng Taraf: Kontent */}
                <div className="account-content">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

export default AccountPage;
import React, { useState } from 'react';
import { LayoutDashboard, ShoppingBag, Users, Settings, LogOut, Package, Edit, Trash2 } from 'lucide-react';
import "./AdminPanel.css"; 

const getInitialProducts = () => {
    const savedProducts = localStorage.getItem('adminProducts');
    if (savedProducts) {
        return JSON.parse(savedProducts);
    }
    
    return [
        { id: 101, name: "HAVIT HV-G92 Gamepad", price: 120, stock: 55, category: "Gaming", img: "conso.png" },
        { id: 102, name: "AK-900 Wired Keyboard", price: 960, stock: 20, category: "Accessories", img: "ak900.png" },
        { id: 103, name: "IPS LCD Gaming Monitor", price: 370, stock: 15, category: "Electronics", img: "monitor.png" },
        { id: 104, name: "The north coat", price: 120, stock: 40, category: "Fashion", img: "coat.png" },
    ];
};

const ProductsContent = () => {
    const [products, setProducts] = useState(getInitialProducts);
    const [isModalOpen, setIsModalOpen] = useState(false); 
    const [editingProduct, setEditingProduct] = useState(null); 

    const handleSaveProduct = (productData) => {
        let updatedProducts;
        if (productData.id) {
            updatedProducts = products.map(p => 
                p.id === productData.id ? productData : p
            );
            alert(`Mahsulot "${productData.name}" tahrirlandi.`);
        } else {
            const newId = Math.max(...products.map(p => p.id), 0) + 1;
            const newProduct = { ...productData, id: newId };
            updatedProducts = [...products, newProduct];
            alert(`Yangi mahsulot "${newProduct.name}" qo'shildi.`);
        }
        
        setProducts(updatedProducts);
        localStorage.setItem('adminProducts', JSON.stringify(updatedProducts));
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    const handleDeleteProduct = (id, name) => {
        if (window.confirm(`Haqiqatan ham "${name}" mahsulotini o'chirmoqchimisiz?`)) {
            const updatedProducts = products.filter(p => p.id !== id);
            setProducts(updatedProducts);
            localStorage.setItem('adminProducts', JSON.stringify(updatedProducts));
            alert(`Mahsulot "${name}" o'chirildi.`);
        }
    };

    const openEditModal = (product) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const openAddModal = () => {
        setEditingProduct(null); 
        setIsModalOpen(true);
    };

    return (
        <div className="products-manager">
            <div className="products-header-controls">
                <h2>Mahsulotlar Ro'yxati ({products.length})</h2>
                <button className="add-new-btn" onClick={openAddModal}>+ Yangi Mahsulot Qo'shish</button>
            </div>
            
            <div className="table-responsive">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Rasm</th>
                            <th>Nomi</th>
                            <th>Narxi</th>
                            <th>Soni</th>
                            <th>Kategoriya</th>
                            <th>Harakatlar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product.id}>
                                <td>{product.id}</td>
                                <td><img src={product.img} alt={product.name} style={{width: '40px', height: '40px', objectFit: 'contain'}} /></td>
                                <td>{product.name}</td>
                                <td>${product.price}</td>
                                <td>{product.stock}</td>
                                <td>{product.category}</td>
                                <td>
                                    <button className="icon-action-btn edit" onClick={() => openEditModal(product)} title="Tahrirlash">
                                        <Edit size={18} />
                                    </button>
                                    <button className="icon-action-btn delete" onClick={() => handleDeleteProduct(product.id, product.name)} title="O'chirish">
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && (
                <ProductModal 
                    product={editingProduct} 
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSaveProduct}
                />
            )}
        </div>
    );
};

const ProductModal = ({ product, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        id: product ? product.id : null,
        name: product ? product.name : '',
        price: product ? product.price : 0,
        stock: product ? product.stock : 0,
        category: product ? product.category : '',
        img: product ? product.img : '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: name === 'price' || name === 'stock' ? Number(value) : value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>{product ? 'Mahsulotni Tahrirlash' : 'Yangi Mahsulot Qo\'shish'}</h3>
                <form onSubmit={handleSubmit}>
                    <div className="modal-form-group">
                        <label>Nomi:</label>
                        <input type="text" name="name" value={formData.name} onChange={handleChange} required />
                    </div>
                    <div className="modal-form-group">
                        <label>Narxi ($):</label>
                        <input type="number" name="price" value={formData.price} onChange={handleChange} required min="0" step="0.01" />
                    </div>
                    <div className="modal-form-group">
                        <label>Soni (Stock):</label>
                        <input type="number" name="stock" value={formData.stock} onChange={handleChange} required min="0" />
                    </div>
                     <div className="modal-form-group">
                        <label>Kategoriya:</label>
                        <input type="text" name="category" value={formData.category} onChange={handleChange} required />
                    </div>
                    <div className="modal-form-group">
                        <label>Rasm yo'li (img):</label>
                        <input type="text" name="img" value={formData.img} onChange={handleChange} placeholder="conso.png kabi" />
                    </div>
                    
                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="modal-cancel-btn">Bekor qilish</button>
                        <button type="submit" className="modal-save-btn">Saqlash</button>
                    </div>
                </form>
            </div>
        </div>
    );
};


const AdminPanel = () => {
    const [activeMenu, setActiveMenu] = useState('products'); 
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const navItems = [
        { id: 'dashboard', icon: LayoutDashboard, title: 'Dashboard' },
        { id: 'products', icon: Package, title: 'Mahsulotlar' },
        { id: 'orders', icon: ShoppingBag, title: 'Buyurtmalar' },
        { id: 'users', icon: Users, title: 'Foydalanuvchilar' },
        { id: 'settings', icon: Settings, title: 'Sozlamalar' },
    ];

    const renderContent = () => {
        switch (activeMenu) {
            case 'products':
                return <ProductsContent />; 
            case 'dashboard':
                return <DashboardContent />;
            case 'orders':
            case 'users':
            case 'settings':
                return (
                    <div className="content-placeholder">
                        <h2>{navItems.find(item => item.id === activeMenu)?.title}</h2>
                        <p>Bu bo'lim hozircha ishlab chiqilmoqda...</p>
                    </div>
                );
            default:
                return <DashboardContent />;
        }
    };

    return (
        <div className="admin-panel-layout">
            <button className="menu-toggle-btn" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                {isSidebarOpen ? 'X' : '☰'} Menu
            </button>

            <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
                <div className="sidebar-header"><h2>Exclusive Admin</h2></div>
                <nav className="sidebar-nav">
                    {navItems.map(item => (
                        <button
                            key={item.id}
                            className={`nav-item ${activeMenu === item.id ? 'active' : ''}`}
                            onClick={() => { setActiveMenu(item.id); setIsSidebarOpen(false); }}
                        >
                            <item.icon size={20} />
                            <span>{item.title}</span>
                        </button>
                    ))}
                </nav>
                <button className="logout-btn"><LogOut size={20} /><span>Chiqish</span></button>
            </aside>

            <main className="admin-main-content">
                <div className="content-header">
                    <h1>{navItems.find(item => item.id === activeMenu)?.title} Boshqaruvi</h1>
                </div>
                {renderContent()}
            </main>
        </div>
    );
};

const DashboardContent = () => (
    <div className="dashboard-grid">
        <div className="stat-card primary"><h3>Jami Mahsulotlar</h3><p className="stat-value">85</p></div>
        <div className="stat-card success"><h3>Yangi Buyurtmalar</h3><p className="stat-value">12</p></div>
        <div className="stat-card warning"><h3>Kutishdagi Foyd.</h3><p className="stat-value">5</p></div>
        <div className="stat-card danger"><h3>Umumiy Savdo</h3><p className="stat-value">$15,450</p></div>
        <div className="latest-activity-card">
            <h4>Oxirgi Harakatlar</h4>
            <ul>
                <li>Yangi mahsulot qo'shildi: HAVIT Gamepad</li>
                <li>Buyurtma #1001 tasdiqlandi</li>
                <li>Foydalanuvchi Hasan ro'yxatdan o'tdi</li>
            </ul>
        </div>
    </div>
);

export default AdminPanel;
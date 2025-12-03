import React, { useState } from 'react'; 
import { Link, useNavigate } from 'react-router-dom'; 
import './LoginPage.css'; 
import SideImg from '../../../assets/dl.beatsnoop 1.png';

const ADMIN_PASSWORD = '1234'; 

function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate(); 

    const handleSubmit = (e) => {
        e.preventDefault(); 

        if (!email.trim() || !password.trim()) {
            alert('Iltimos, email/telefon raqam va parolni kiriting.');
            return;
        }

        if (password === ADMIN_PASSWORD && email.includes('@admin.')) {
            localStorage.setItem('isAuthenticated', 'admin');
            navigate('/admin'); 
            console.log('Admin Panelga xush kelibsiz!');
            return; 
        }

        console.log("Oddiy foydalanuvchi kirishga urindi:", email);
        localStorage.setItem('isAuthenticated', 'user');
        navigate('/'); 
    };

    return (
        <>
            <div id="main">
                <div className="left">
                    <img src={SideImg} alt="Auth Side Banner" />
                </div>
                <div className="right">
                    <div className="frame759">
                        <div className="text1">
                            <h1>Log in to Exclusive</h1>
                            <p>Enter your details below</p>
                        </div>
                        
                        <form onSubmit={handleSubmit}> 
                            <input 
                                type="text" 
                                placeholder='Email or Phone Number'
                                value={email} 
                                onChange={(e) => setEmail(e.target.value)} 
                                required
                            />
                            <br />
                            <input 
                                type="password" 
                                placeholder='Password'
                                value={password} 
                                onChange={(e) => setPassword(e.target.value)} 
                                required
                            />
                            <br />

                            <div className="button-group">
                                <button type="submit" className="btn1">Log in</button>
                                
                                <Link to={'/forgot-password'}> 
                                    <button type="button" className='btn2'>Forget Password?</button>
                                </Link>
                                <p style={{fontSize: '14px', marginTop: '20px'}}>
                                    Hisobingiz yo'qmi? <Link to="/signup" style={{color: 'var(--primary-red)'}}>Ro'yxatdan o'tish</Link>
                                </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    );
}

export default LoginPage;
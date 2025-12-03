  import React, { useState } from 'react';
  import Navbar from './components/navbar/Header'; 
  import { Route, Routes } from 'react-router-dom';

  import Home from './components/navbar/routes/Home';
  import About from './components/navbar/routes/About';
  import Contact from './components/navbar/routes/Contact';
  import SignUp from './components/navbar/routes/SignUp';
  import LoginPage from './components/navbar/routes/LoginPage';
  import Footer from './components/footer/Footer';
  import Wishlist from './components/navbar/routes/Wishlist';
  import ShoppingCart from './components/navbar/routes/ShoppingCart';
  import AccountPage from './components/navbar/routes/AccountPage';
  import AdminPanel from './components/AdminPanel';


  function App() {
    return (
      <div className="app-container">
        <Navbar/>
          <Routes>
            <Route path='/' element={<Home />} /> 
            <Route path='/home' element={<Home />} /> 
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/signup'element={<SignUp/>} />         
            <Route path="/login" element={<LoginPage />} />
            <Route path='/wishlist' element={<Wishlist/>} />     
            <Route path='/shoppingcart' element={<ShoppingCart/>} />   
            <Route path='/accauntPage' element={<AccountPage/>} /> 
            <Route path="/admin" element={<AdminPanel />} /> 
          </Routes>
        <Footer />
      </div>
    );
  }

  export default App;
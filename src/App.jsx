// src/App.jsx
import React, { useEffect, useRef } from 'react';
import { BrowserRouter as Router, Link, Navigate, Route, Routes } from 'react-router-dom';
import Header from './layouts/Header';
import Outlet from './views/Outlet';
import'./index.css'
import SignupOffer from './components/TopOffersDrawer';
import Cart from './views/Cart';
import Footer from './layouts/Footer';

// import Outlet from './pages/Outlet';
const App = () => {
  const navbarRef = useRef(null);

  useEffect(() => {
    const navbar = navbarRef.current;
    const handleScroll = () => {
      navbar.classList.toggle('fade-down', window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <Router>
      <div className='navbar' ref={navbarRef}>
         <SignupOffer/>
          <Header />
      </div>
   

      <Routes>
        <Route path="/" element={<Navigate to="/outlet" replace />} />
        <Route path="/outlet" element={<Outlet />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="*" element={
          <main>
            <h1>Page not found</h1>
            <Link to="/outlet">Browse outlet products</Link>
          </main>
        } />
      
      </Routes>
      <Footer/>
    </Router>
  );
};

export default App;

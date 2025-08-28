import React, { useState } from 'react';
import { Icons } from '../assets/icons';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export const Header = ({ navigate }) => {
  const { cartCount, openCart } = useCart();
  const { currentUser, isAdmin } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('search', searchQuery.trim());
      setSearchQuery('');
    }
  };

  const handleMobileNavClick = (page, data = null) => {
    navigate(page, data);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-20 py-4 px-4 sm:px-6 lg:px-8 bg-brand-deep-black/80 backdrop-blur-md">
        <div className="container mx-auto flex justify-between items-center gap-4">
          <button onClick={() => navigate('home')} className="flex-shrink-0 text-brand-light">
            <img src="/brand-name.svg" alt="ASTRAAN Logo" className="h-8" />
          </button>
          <div className="w-full max-w-md hidden md:block">
            <form onSubmit={handleSearch}>
              <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search for products..." className="w-full p-2 bg-black/20 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-light"/>
            </form>
          </div>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium tracking-wide text-gray-300">
            {/* This now navigates to the new All Products page */}
            <button onClick={() => navigate('all-products')} className="hover:text-brand-light transition-colors duration-300">Collections</button>
            <button onClick={() => navigate('home', 'story')} className="hover:text-brand-light transition-colors duration-300">Our Story</button>
            {isAdmin && (<button onClick={() => navigate('admin')} className="text-lime-400 font-bold hover:text-lime-300">Admin</button>)}
            {currentUser ? (<button onClick={() => navigate('account')} className="hover:text-brand-light">Account</button>) : (<button onClick={() => navigate('login')} className="hover:text-brand-light">Login</button>)}
            <button onClick={openCart} className="relative text-gray-300 hover:text-white">
              <Icons.ShoppingCart />
              {cartCount > 0 && (<span className="absolute -top-2 -right-2 w-5 h-5 bg-brand-light text-brand-deep-black text-xs font-bold rounded-full flex items-center justify-center">{cartCount}</span>)}
            </button>
          </nav>
          <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-brand-light"><Icons.Menu /></button>
        </div>
      </header>
      <div className={`fixed inset-0 z-30 bg-black/50 transition-opacity duration-300 md:hidden ${isMobileMenuOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`} onClick={() => setIsMobileMenuOpen(false)}></div>
      <div className={`fixed top-0 right-0 h-full w-full max-w-xs bg-brand-deep-black shadow-2xl z-40 transform transition-transform duration-300 ease-in-out md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex justify-between items-center p-6 border-b border-brand-light/20">
              <h2 className="text-2xl font-bold tracking-tighter text-brand-light">Menu</h2>
              <button onClick={() => setIsMobileMenuOpen(false)} className="hover:text-brand-light"><Icons.Close /></button>
          </div>
          <nav className="flex flex-col p-6 space-y-4 text-lg">
              <button onClick={() => handleMobileNavClick('all-products')} className="text-left hover:text-brand-light transition-colors">Collections</button>
              <button onClick={() => handleMobileNavClick('home', 'story')} className="text-left hover:text-brand-light transition-colors">Our Story</button>
              {isAdmin && <button onClick={() => handleMobileNavClick('admin')} className="text-left text-lime-400 font-bold hover:text-lime-300">Admin</button>}
              {currentUser ? (<button onClick={() => handleMobileNavClick('account')} className="text-left hover:text-brand-light">Account</button>) : (<button onClick={() => handleMobileNavClick('login')} className="text-left hover:text-brand-light">Login</button>)}
          </nav>
      </div>
    </>
  );
};
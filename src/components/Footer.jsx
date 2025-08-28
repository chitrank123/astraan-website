// ========================================================================
// FILE: src/components/Footer.jsx (UPDATED)
// ========================================================================
import React, { useState } from 'react';
import { getFunctions, httpsCallable } from "firebase/functions";
import { useToast } from '../context/ToastContext';

export const Footer = ({ navigate }) => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    const functions = getFunctions();
    const subscribeToNewsletter = httpsCallable(functions, 'subscribeToNewsletter');
    
    try {
      await subscribeToNewsletter({ email });
      addToast("Thanks for subscribing!", "success");
      setEmail('');
    } catch (error) {
      console.error("Subscription error: ", error);
      addToast("Could not subscribe. Please try again.", "error");
    }
    setLoading(false);
  };

  return (
    <footer id="contact" className="bg-black border-t border-brand-light/20">
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-5xl font-extrabold tracking-tighter text-brand-light animate-pulse">Stay in the Loop</h2>
        <p className="text-gray-300 mt-4 max-w-md mx-auto">Get exclusive access to drops, behind-the-scenes content, and stuff we don't post anywhere else.</p>
        <form onSubmit={handleSubscribe} className="mt-8 max-w-sm mx-auto flex">
          <input 
            type="email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your Email Address" 
            className="w-full bg-gray-900 text-white px-4 py-3 rounded-l-md focus:outline-none focus:ring-2 focus:ring-brand-light border-none" 
            required 
          />
          <button type="submit" disabled={loading} className="bg-brand-light text-brand-deep-black font-bold px-6 rounded-r-md hover:bg-white transition-colors disabled:opacity-50">
            {loading ? '...' : 'Submit'}
          </button>
        </form>
        <div className="flex justify-center space-x-6 mt-10">
          <a href="#" className="text-gray-400 hover:text-brand-light transition-colors duration-300">Instagram</a>
          <a href="#" className="text-gray-400 hover:text-brand-light transition-colors duration-300">TikTok</a>
          <a href="#" className="text-gray-400 hover:text-brand-light transition-colors duration-300">Twitter</a>
        </div>
        <div className="mt-10 pt-8 border-t border-gray-800/50 flex justify-center gap-x-6 text-sm text-gray-500">
            <button onClick={() => navigate('terms')} className="hover:text-brand-light transition-colors">Terms of Service</button>
            <button onClick={() => navigate('privacy')} className="hover:text-brand-light transition-colors">Privacy Policy</button>
        </div>
        <p className="text-gray-600 text-sm mt-4">&copy; 2025 ASTRAAN. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

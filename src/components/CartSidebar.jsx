import React from 'react';
import { useCart } from '../context/CartContext';
import { Icons } from '../assets/icons';

export const CartSidebar = ({ navigate }) => {
    const { cartItems, removeFromCart, isCartOpen, closeCart, cartCount } = useCart();
    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0).toFixed(2);

    const handleCheckout = () => {
        closeCart();
        navigate('checkout');
    }

    return (
        <>
            <div onClick={closeCart} className={`fixed inset-0 bg-black/50 z-30 transition-opacity duration-300 ${isCartOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}></div>
            <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-brand-deep-black text-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${isCartOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <div className="flex flex-col h-full">
                    <div className="flex justify-between items-center p-6 border-b border-brand-light/20">
                        <h2 className="text-2xl font-bold tracking-tighter">Your Cart ({cartCount})</h2>
                        <button onClick={closeCart} className="hover:text-brand-light"><Icons.Close /></button>
                    </div>
                    {cartItems.length > 0 ? (
                        <div className="flex-grow p-6 overflow-y-auto">
                            {cartItems.map(item => (
                                <div key={item.cartId} className="flex gap-4 mb-4">
                                    <img src={item.gallery[0]} alt={item.name} className="w-24 h-24 rounded-md object-cover" />
                                    <div className="flex-grow">
                                        <h3 className="font-semibold">{item.name}</h3>
                                        <p className="text-sm text-gray-400">Size: {item.size}</p>
                                        <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                                        <p className="text-brand-light font-bold mt-1">{`Rs ${item.price.toFixed(2)}`}</p>
                                    </div>
                                    <button onClick={() => removeFromCart(item.cartId)} className="text-gray-500 hover:text-red-500 text-xs">Remove</button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex-grow flex items-center justify-center"><p className="text-gray-400">Your cart is empty.</p></div>
                    )}
                    {cartItems.length > 0 && (
                        <div className="p-6 border-t border-brand-light/20">
                            <div className="flex justify-between items-center font-bold"><span>Subtotal</span><span>Rs {subtotal}</span></div>
                            <p className="text-xs text-gray-500 mt-2">Shipping & taxes calculated at checkout.</p>
                            <button onClick={handleCheckout} className="w-full mt-4 bg-brand-light text-brand-deep-black font-bold py-3 rounded-md hover:bg-white transition-colors">
                                Proceed to Checkout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};
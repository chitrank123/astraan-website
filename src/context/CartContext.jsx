import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { db } from '../firebaseConfig';
import { doc, onSnapshot, setDoc } from 'firebase/firestore';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { currentUser } = useAuth();

    useEffect(() => {
        let unsubscribe = () => {};
        if (currentUser) {
            const cartRef = doc(db, 'carts', currentUser.uid);
            unsubscribe = onSnapshot(cartRef, (doc) => {
                setCartItems(doc.exists() ? doc.data().items || [] : []);
            });
        } else {
            setCartItems([]);
        }
        return () => unsubscribe();
    }, [currentUser]);

    const updateFirestoreCart = async (newCartItems) => {
        if (currentUser) {
            await setDoc(doc(db, 'carts', currentUser.uid), { items: newCartItems });
        }
    };

    const addToCart = (product) => {
        const newCartItems = [...cartItems];
        const cartId = `${product.id}-${product.color}-${product.size}`;
        const existingItemIndex = newCartItems.findIndex(item => item.cartId === cartId);

        if (existingItemIndex > -1) {
            newCartItems[existingItemIndex].quantity += 1;
        } else {
            newCartItems.push({ ...product, quantity: 1, cartId });
        }
        
        setCartItems(newCartItems);
        if(currentUser) updateFirestoreCart(newCartItems);
        setIsCartOpen(true);
    };
    
    const removeFromCart = (cartId) => {
        const newCartItems = cartItems.filter(item => item.cartId !== cartId);
        setCartItems(newCartItems);
        if(currentUser) updateFirestoreCart(newCartItems);
    };
    
    const clearCart = () => {
        setCartItems([]);
        if(currentUser) updateFirestoreCart([]);
    };

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        clearCart, // Add clearCart to context
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        cartCount: cartItems.reduce((acc, item) => acc + item.quantity, 0)
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
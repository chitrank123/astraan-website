import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebaseConfig';
import { collection, addDoc, serverTimestamp, doc, runTransaction } from 'firebase/firestore';

export const CheckoutPage = ({ navigate }) => {
    const { cartItems, clearCart } = useCart();
    const { currentUser } = useAuth();
    const [loading, setLoading] = useState(false);

    const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const shipping = 5.00;
    const total = subtotal + shipping;

    const handlePlaceOrder = async (e) => {
        e.preventDefault();
        setLoading(true);
        
        const shippingDetails = {
            name: e.target.name.value,
            address: e.target.address.value,
            city: e.target.city.value,
            pincode: e.target.pincode.value,
        };

        try {
            await new Promise(resolve => setTimeout(resolve, 2000));

            // THIS IS THE CHANGE: Use a transaction to update stock and create the order
            await runTransaction(db, async (transaction) => {
                // 1. Decrease stock for each item in the cart
                for (const item of cartItems) {
                    const productRef = doc(db, "products", item.id);
                    const productSnap = await transaction.get(productRef);
                    if (!productSnap.exists()) {
                        throw "Product not found!";
                    }
                    const newStock = productSnap.data().stock - item.quantity;
                    if (newStock < 0) {
                        throw `Not enough stock for ${item.name}`;
                    }
                    transaction.update(productRef, { stock: newStock });
                }

                // 2. Create the order document
                const orderData = {
                    userId: currentUser.uid,
                    items: cartItems,
                    total: total,
                    shippingDetails: shippingDetails,
                    createdAt: serverTimestamp(),
                    status: 'Processing'
                };
                const orderRef = doc(collection(db, "orders"));
                transaction.set(orderRef, orderData);
                
                // 3. Clear the user's cart
                const cartRef = doc(db, 'carts', currentUser.uid);
                transaction.set(cartRef, { items: [] });

                // Pass order details to confirmation page
                navigate('orderConfirmation', { orderId: orderRef.id, total: total });
            });

            // Clear the local cart state after transaction is successful
            clearCart();

        } catch (error) {
            console.error("Error placing order: ", error);
            alert(`There was an error placing your order: ${error}`);
        }
        setLoading(false);
    };
    
    // ... (rest of the JSX is the same) ...
    if (cartItems.length === 0) {
        return (
            <div className="min-h-screen bg-brand-deep-black flex flex-col items-center justify-center pt-24 sm:pt-32 pb-12">
                <h2 className="text-2xl text-brand-light">Your cart is empty.</h2>
                <button onClick={() => navigate('home')} className="mt-4 text-white underline">Continue Shopping</button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <h1 className="text-4xl font-extrabold tracking-tighter text-brand-light mb-8">Checkout</h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Shipping & Payment Form */}
                    <div className="bg-[#012a30] p-8 rounded-lg">
                        <form onSubmit={handlePlaceOrder}>
                            <h2 className="text-2xl font-bold text-white mb-6">1. Shipping Details</h2>
                            <div className="space-y-4">
                                <input name="name" type="text" placeholder="Full Name" className="w-full p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" required />
                                <input name="address" type="text" placeholder="Address" className="w-full p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" required />
                                <div className="flex gap-4">
                                    <input name="city" type="text" placeholder="City" className="w-1/2 p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" required />
                                    <input name="pincode" type="text" placeholder="Pincode" className="w-1/2 p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" required />
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold text-white mt-10 mb-6">2. Payment (Test Mode)</h2>
                            <div className="space-y-4 bg-black/20 p-4 rounded-md">
                                <p className="text-sm text-gray-400">This is a simulated payment gateway. No real card is required.</p>
                                <input type="text" placeholder="1234 5678 9101 1121" className="w-full p-3 bg-black/30 rounded-md" disabled />
                                <div className="flex gap-4">
                                    <input type="text" placeholder="MM/YY" className="w-1/2 p-3 bg-black/30 rounded-md" disabled />
                                    <input type="text" placeholder="CVC" className="w-1/2 p-3 bg-black/30 rounded-md" disabled />
                                </div>
                            </div>
                            <button type="submit" disabled={loading} className="w-full mt-8 bg-brand-light text-brand-deep-black font-bold py-3 rounded-md hover:bg-white transition-colors disabled:opacity-50">
                                {loading ? 'Processing...' : `Pay Rs ${total.toFixed(2)}`}
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="bg-[#012a30] p-8 rounded-lg self-start">
                        <h2 className="text-2xl font-bold text-white mb-6">Order Summary</h2>
                        <div className="space-y-4">
                           {cartItems.map(item => (
                               <div key={item.cartId} className="flex justify-between items-center">
                                   <div className="flex items-center gap-4">
                                       <img src={item.gallery[0]} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
                                       <div>
                                           <p className="font-semibold">{item.name}</p>
                                           <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                                       </div>
                                   </div>
                                   <p>Rs {(item.price * item.quantity).toFixed(2)}</p>
                               </div>
                           ))}
                        </div>
                        <div className="border-t border-brand-light/20 my-6"></div>
                        <div className="space-y-2">
                            <div className="flex justify-between"><span className="text-gray-400">Subtotal</span><span>Rs {subtotal.toFixed(2)}</span></div>
                            <div className="flex justify-between"><span className="text-gray-400">Shipping</span><span>Rs {shipping.toFixed(2)}</span></div>
                            <div className="flex justify-between font-bold text-lg"><span className="text-white">Total</span><span className="text-brand-light">Rs {total.toFixed(2)}</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
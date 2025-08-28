import React, { useState } from 'react';
import { db } from '../firebaseConfig';
import { doc, updateDoc } from 'firebase/firestore';
import { useToast } from '../context/ToastContext';

export const AdminOrderDetailPage = ({ order, navigate }) => {
    const [trackingNumber, setTrackingNumber] = useState(order.trackingNumber || '');
    const [status, setStatus] = useState(order.status);
    const { addToast } = useToast();

    const handleUpdateOrder = async () => {
        const orderRef = doc(db, 'orders', order.id);
        try {
            await updateDoc(orderRef, {
                status: status,
                trackingNumber: trackingNumber
            });
            addToast('Order updated successfully!', 'success');
        } catch (error) {
            addToast('Failed to update order.', 'error');
            console.error(error);
        }
    };

    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <button onClick={() => navigate('admin')} className="text-sm text-gray-400 hover:text-white mb-8">&larr; Back to Admin Dashboard</button>
                <div className="bg-[#012a30] p-8 rounded-lg">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-white">Order Details</h1>
                            <p className="text-sm text-gray-400 mt-1">Order ID: {order.id}</p>
                            <p className="text-sm text-gray-400">Customer: {order.shippingDetails.name}</p>
                        </div>
                        <span className="text-yellow-400 bg-yellow-500/20 font-semibold px-3 py-1 rounded-full text-sm">{order.status}</span>
                    </div>

                    <div className="border-t border-brand-light/20 my-6"></div>
                    
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                             <h2 className="text-xl font-bold text-white mb-4">Update Order</h2>
                             <div className="space-y-4">
                                <div>
                                    <label className="text-sm text-gray-400">Order Status</label>
                                    <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full p-2 mt-1 bg-black/30 rounded-md">
                                        <option>Processing</option>
                                        <option>Shipped</option>
                                        <option>Delivered</option>
                                        <option>Cancelled</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-sm text-gray-400">Tracking Number</label>
                                    <input type="text" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} placeholder="Enter tracking number" className="w-full p-2 mt-1 bg-black/30 rounded-md" />
                                </div>
                                <button onClick={handleUpdateOrder} className="bg-brand-light text-brand-deep-black font-bold py-2 px-6 rounded-md hover:bg-white transition-colors">Update Order</button>
                             </div>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white mb-4">Shipping Address</h2>
                             <div className="text-gray-300">
                                 <p>{order.shippingDetails.name}</p>
                                 <p>{order.shippingDetails.address}</p>
                                 <p>{order.shippingDetails.city}, {order.shippingDetails.pincode}</p>
                             </div>
                        </div>
                    </div>

                    <div className="border-t border-brand-light/20 my-6"></div>

                    <h2 className="text-xl font-bold text-white mb-4">Items in Order</h2>
                    <div className="space-y-4">
                        {order.items.map(item => (
                            <div key={item.cartId} className="flex gap-4 items-center bg-black/20 p-2 rounded-md">
                                <img src={item.gallery[0]} alt={item.name} className="w-16 h-16 rounded-md object-cover" />
                                <div className="flex-grow">
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-gray-400">Size: {item.size} | Qty: {item.quantity}</p>
                                </div>
                                <p className="font-semibold">Rs {(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
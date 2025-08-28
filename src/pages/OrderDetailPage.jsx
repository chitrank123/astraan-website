import React from 'react';

export const OrderDetailPage = ({ order, navigate }) => {
    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
                <button onClick={() => navigate('account')} className="text-sm text-gray-400 hover:text-white mb-8">&larr; Back to Account</button>
                <div className="bg-[#012a30] p-8 rounded-lg">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h1 className="text-2xl font-bold text-white">Order Details</h1>
                            <p className="text-sm text-gray-400 mt-1">Order ID: {order.id}</p>
                            <p className="text-sm text-gray-400">Placed on: {new Date(order.createdAt.seconds * 1000).toLocaleDateString()}</p>
                        </div>
                        <span className="text-yellow-400 bg-yellow-500/20 font-semibold px-3 py-1 rounded-full text-sm">{order.status}</span>
                    </div>

                    <div className="border-t border-brand-light/20 my-6"></div>

                    <h2 className="text-xl font-bold text-white mb-4">Items</h2>
                    <div className="space-y-4 mb-6">
                        {order.items.map(item => (
                            <div key={item.cartId} className="flex gap-4 items-center">
                                <img src={item.gallery[0]} alt={item.name} className="w-20 h-20 rounded-md object-cover" />
                                <div className="flex-grow">
                                    <p className="font-semibold">{item.name}</p>
                                    <p className="text-sm text-gray-400">Size: {item.size}</p>
                                    <p className="text-sm text-gray-400">Qty: {item.quantity}</p>
                                </div>
                                <p className="font-semibold">Rs {(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-brand-light/20 my-6"></div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                             <h2 className="text-xl font-bold text-white mb-4">Shipping Address</h2>
                             <div className="text-gray-300">
                                 <p>{order.shippingDetails.name}</p>
                                 <p>{order.shippingDetails.address}</p>
                                 <p>{order.shippingDetails.city}, {order.shippingDetails.pincode}</p>
                             </div>
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white mb-4">Order Summary</h2>
                            <div className="space-y-2">
                                <div className="flex justify-between"><span className="text-gray-400">Subtotal</span><span>Rs {(order.total - 5).toFixed(2)}</span></div>
                                <div className="flex justify-between"><span className="text-gray-400">Shipping</span><span>Rs 5.00</span></div>
                                <div className="flex justify-between font-bold text-lg"><span className="text-white">Total</span><span className="text-brand-light">Rs {order.total.toFixed(2)}</span></div>
                            </div>
                        </div>
                    </div>

                     <div className="border-t border-brand-light/20 my-6"></div>

                     <div className="flex flex-col md:flex-row gap-4">
                        <button className="w-full bg-brand-light text-brand-deep-black font-bold py-3 rounded-md hover:bg-white transition-colors">Track Package (Simulated)</button>
                        <button className="w-full bg-black/20 text-white font-bold py-3 rounded-md hover:bg-white/10 transition-colors">Need Help?</button>
                     </div>
                </div>
            </div>
        </div>
    );
};
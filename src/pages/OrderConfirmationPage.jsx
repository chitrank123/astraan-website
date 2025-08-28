import React from 'react';

export const OrderConfirmationPage = ({ orderDetails, navigate }) => {
    return (
        <div className="min-h-screen bg-brand-deep-black flex items-center justify-center pt-20 px-4">
            <div className="max-w-xl w-full mx-auto p-8 bg-[#012a30] rounded-lg shadow-lg text-center">
                <h1 className="text-4xl font-extrabold text-brand-light">Thank You!</h1>
                <p className="text-gray-300 mt-4">Your order has been placed successfully.</p>
                
                <div className="text-left bg-black/20 p-6 rounded-md mt-8 space-y-2">
                    <p><span className="font-semibold text-gray-400">Order ID:</span> {orderDetails.orderId}</p>
                    <p><span className="font-semibold text-gray-400">Total Paid:</span> <span className="font-bold text-white">Rs {orderDetails.total.toFixed(2)}</span></p>
                </div>

                <p className="text-sm text-gray-500 mt-6">You will receive an email confirmation shortly. You can also view your order details in your account page.</p>
                
                <button onClick={() => navigate('home')} className="w-full mt-8 bg-brand-light text-brand-deep-black font-bold py-3 rounded-md hover:bg-white transition-colors">
                    Continue Shopping
                </button>
            </div>
        </div>
    );
};

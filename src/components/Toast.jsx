import React from 'react';

// This component will be rendered by App.jsx to show notifications
export const ToastContainer = ({ toasts }) => {
    // This safeguard prevents the app from crashing if toasts is ever not an array.
    if (!Array.isArray(toasts)) {
        return null;
    }

    return (
        <div className="fixed bottom-5 right-5 z-50 space-y-2 w-full max-w-xs">
            {toasts.map(toast => (
                <div key={toast.id} className={`px-4 py-3 rounded-md shadow-lg text-white font-semibold animate-slide-up ${toast.type === 'success' ? 'bg-green-500' : 'bg-red-500'}`}>
                    {toast.message}
                </div>
            ))}
        </div>
    );
};
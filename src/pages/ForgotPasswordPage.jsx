import React, { useState } from 'react';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { useToast } from '../context/ToastContext';

export const ForgotPasswordPage = ({ navigate }) => {
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { addToast } = useToast();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await sendPasswordResetEmail(auth, email);
            addToast('Password reset email sent! Please check your inbox.', 'success');
            navigate('login');
        } catch (err) {
            setError('Failed to send reset email. Please check the address.');
            console.error(err);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-brand-deep-black flex items-center justify-center pt-20 px-4">
            <div className="max-w-md w-full mx-auto p-8 bg-[#012a30] rounded-lg shadow-lg">
                <h2 className="text-3xl font-extrabold text-center text-brand-light mb-2">Reset Password</h2>
                <p className="text-center text-gray-400 mb-6">Enter your email to receive a password reset link.</p>
                {error && <p className="bg-red-500/20 text-red-300 p-3 rounded-md mb-4 text-center">{error}</p>}
                
                <form onSubmit={handleSubmit}>
                    <div className="mb-6">
                        <label className="block text-gray-400 mb-2" htmlFor="email">Email Address</label>
                        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" required />
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-brand-light text-brand-deep-black font-bold py-3 rounded-md hover:bg-opacity-80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        {loading ? 'Sending...' : 'Send Reset Link'}
                    </button>
                </form>
                <p className="text-center text-gray-400 mt-6">
                    Remember your password? <button onClick={() => navigate('login')} className="font-semibold text-brand-light hover:underline">Log in here</button>
                </p>
            </div>
        </div>
    );
};

import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';

export const RegisterPage = ({ navigate }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [phone, setPhone] = useState(''); // New state for phone number
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;

            // Save user info (including phone number) to Firestore
            await setDoc(doc(db, "users", user.uid), {
                uid: user.uid,
                email: user.email,
                phone: phone,
                createdAt: new Date(),
            });

            navigate('home');
        } catch (err) {
            setError('Failed to create an account. The email may already be in use.');
            console.error(err);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen bg-brand-deep-black flex items-center justify-center pt-20 px-4">
            <div className="max-w-md w-full mx-auto p-8 bg-[#012a30] rounded-lg shadow-lg">
                <h2 className="text-3xl font-extrabold text-center text-brand-light mb-6">Create Your Account</h2>
                {error && <p className="bg-red-500/20 text-red-300 p-3 rounded-md mb-4 text-center">{error}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-400 mb-2" htmlFor="email">Email Address</label>
                        <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" required />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-400 mb-2" htmlFor="phone">Phone Number</label>
                        <input type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" required />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-400 mb-2" htmlFor="password">Password (min. 6 characters)</label>
                        <input type="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" required />
                    </div>
                    <button type="submit" disabled={loading} className="w-full bg-brand-light text-brand-deep-black font-bold py-3 rounded-md hover:bg-opacity-80 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                        {loading ? 'Creating Account...' : 'Register'}
                    </button>
                </form>
                <p className="text-center text-gray-400 mt-6">
                    Already have an account? <button onClick={() => navigate('login')} className="font-semibold text-brand-light hover:underline">Log in here</button>
                </p>
            </div>
        </div>
    );
};

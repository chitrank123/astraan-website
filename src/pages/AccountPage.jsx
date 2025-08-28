import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../hooks/useProducts';
import { db } from '../firebaseConfig';
import { doc, onSnapshot, collection, query, where, getDocs, updateDoc, getDoc, setDoc, arrayRemove } from 'firebase/firestore';
import { Icons } from '../assets/icons';
import { useToast } from '../context/ToastContext';

const ProfileSettings = ({ currentUser }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const { addToast } = useToast();

    useEffect(() => {
        const userRef = doc(db, 'users', currentUser.uid);
        getDoc(userRef).then(docSnap => {
            if (docSnap.exists()) {
                setName(docSnap.data().name || '');
                setPhone(docSnap.data().phone || '');
            }
        });
    }, [currentUser.uid]);

    const handleUpdate = async (e) => {
        e.preventDefault();
        const userRef = doc(db, 'users', currentUser.uid);
        try {
            // THIS IS THE FIX: Use setDoc with merge to create or update
            await setDoc(userRef, { name, phone }, { merge: true });
            addToast('Profile updated successfully!', 'success');
        } catch (error) {
            addToast('Failed to update profile.', 'error');
            console.error(error);
        }
    };

    return (
        <div>
            <h3 className="text-2xl font-bold text-white mb-6">Profile Settings</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" />
                <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone Number" className="w-full p-3 bg-black/20 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-brand-light" />
                <button type="submit" className="bg-brand-light text-brand-deep-black font-bold py-2 px-6 rounded-md hover:bg-white transition-colors">Save Changes</button>
            </form>
        </div>
    );
};

// ... (OrderHistory and Wishlist components remain the same as previous version) ...

export const AccountPage = ({ navigate }) => {
    // ... (rest of the component is the same as previous version) ...
    const { currentUser, logout } = useAuth();
    const [activeTab, setActiveTab] = useState('profile');

    const handleLogout = async () => {
        try { await logout(); navigate('home'); } 
        catch (error) { console.error("Failed to log out", error); }
    };

    if (!currentUser) {
        return (
             <div className="min-h-screen bg-brand-deep-black flex items-center justify-center pt-24 pb-12">
                <p>Please <button onClick={() => navigate('login')} className="underline hover:text-brand-light">log in</button> to view your account.</p>
            </div>
        )
    }
    const OrderHistory = ({ currentUser, navigate }) => {
        const [orders, setOrders] = useState([]);
        const [loading, setLoading] = useState(true);
    
        useEffect(() => {
            const fetchOrders = async () => {
                const ordersQuery = query(collection(db, "orders"), where("userId", "==", currentUser.uid));
                onSnapshot(ordersQuery, (querySnapshot) => {
                    setOrders(querySnapshot.docs.map(doc => ({id: doc.id, ...doc.data()})));
                    setLoading(false);
                });
            };
            fetchOrders();
        }, [currentUser.uid]);
    
        if (loading) return <p>Loading orders...</p>;
        if (orders.length === 0) return <p className="text-gray-400">You have no previous orders.</p>;
    
        return (
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white mb-6">Your Orders</h3>
                {orders.map(order => (
                    <div key={order.id} className="bg-brand-deep-black/50 p-4 rounded-md flex justify-between items-center">
                        <div>
                            <p className="font-semibold text-sm text-gray-400">Order #{order.id.substring(0, 7)}</p>
                            <p className="text-sm text-gray-500">{new Date(order.createdAt.seconds * 1000).toLocaleDateString()}</p>
                            <p className="font-semibold text-brand-light mt-1">Rs {order.total.toFixed(2)}</p>
                        </div>
                        <button onClick={() => navigate('orderDetail', order)} className="bg-brand-light/20 text-brand-light font-bold py-2 px-4 rounded-md text-sm hover:bg-brand-light/30">View Details</button>
                    </div>
                ))}
            </div>
        );
    };
    
    const Wishlist = ({ navigate }) => {
        const { currentUser } = useAuth();
        const { products, loading: productsLoading } = useProducts();
        const [wishlistItems, setWishlistItems] = useState([]);
        const [loading, setLoading] = useState(true);
    
        useEffect(() => {
            if (!currentUser || products.length === 0) {
                if(!productsLoading) setLoading(false);
                return;
            }
            const wishlistRef = doc(db, 'wishlists', currentUser.uid);
            const unsubscribe = onSnapshot(wishlistRef, (wishlistSnap) => {
                if (wishlistSnap.exists()) {
                    const wishlistProductIds = wishlistSnap.data().productIds || [];
                    setWishlistItems(products.filter(p => wishlistProductIds.includes(p.id)));
                } else {
                    setWishlistItems([]);
                }
                setLoading(false);
            });
            return () => unsubscribe();
        }, [currentUser, products, productsLoading]);
        
        const handleRemoveFromWishlist = async (productId) => {
            const wishlistRef = doc(db, 'wishlists', currentUser.uid);
            await updateDoc(wishlistRef, { productIds: arrayRemove(productId) });
        };
    
        if (loading) return <p>Loading wishlist...</p>;
        if (wishlistItems.length === 0) return <p className="text-gray-400">Your wishlist is empty.</p>;
    
        return (
            <div>
                 <h3 className="text-2xl font-bold text-white mb-6">Your Wishlist</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {wishlistItems.map((product) => (
                        <div key={product.id} className="group relative">
                            <div className="relative overflow-hidden rounded-lg">
                                <img src={product.gallery[0]} alt={product.name} className="w-full h-full object-cover aspect-[3/4]" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                <button onClick={() => handleRemoveFromWishlist(product.id)} className="absolute top-2 right-2 p-1.5 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Icons.Trash />
                                </button>
                                <div className="absolute bottom-0 left-0 p-4">
                                    <h3 className="font-bold text-white text-sm">{product.name}</h3>
                                    <button onClick={() => navigate('productDetail', product)} className="mt-1 text-xs text-brand-light font-semibold hover:underline">View</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    const renderContent = () => {
        switch(activeTab) {
            case 'profile': return <ProfileSettings currentUser={currentUser} />;
            case 'orders': return <OrderHistory currentUser={currentUser} navigate={navigate} />;
            case 'wishlist': return <Wishlist navigate={navigate} />;
            default: return <ProfileSettings currentUser={currentUser} />;
        }
    }

    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                <div className="flex flex-col md:flex-row justify-between md:items-center mb-8">
                    <h1 className="text-4xl font-extrabold tracking-tighter text-brand-light">My Account</h1>
                    <p className="text-gray-400 mt-2 md:mt-0">{currentUser?.email}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-1">
                        <div className="flex flex-row md:flex-col gap-2 bg-[#012a30] p-4 rounded-lg">
                            <button onClick={() => setActiveTab('profile')} className={`w-full text-left p-3 rounded-md transition-colors ${activeTab === 'profile' ? 'bg-brand-light text-brand-deep-black font-bold' : 'hover:bg-white/10'}`}>Profile</button>
                            <button onClick={() => setActiveTab('orders')} className={`w-full text-left p-3 rounded-md transition-colors ${activeTab === 'orders' ? 'bg-brand-light text-brand-deep-black font-bold' : 'hover:bg-white/10'}`}>My Orders</button>
                            <button onClick={() => setActiveTab('wishlist')} className={`w-full text-left p-3 rounded-md transition-colors ${activeTab === 'wishlist' ? 'bg-brand-light text-brand-deep-black font-bold' : 'hover:bg-white/10'}`}>Wishlist</button>
                            <button onClick={handleLogout} className="w-full text-left p-3 rounded-md text-red-400 hover:bg-red-500/20 transition-colors">Log Out</button>
                        </div>
                    </div>
                    <div className="md:col-span-3 bg-[#012a30] p-8 rounded-lg">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
};
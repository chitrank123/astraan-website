import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebaseConfig';
import { doc, getDoc, collection, getDocs } from 'firebase/firestore';

export const WishlistPage = ({ navigate }) => {
    const { currentUser } = useAuth();
    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchWishlist = async () => {
            if (!currentUser) {
                setLoading(false);
                return;
            }
            try {
                // 1. Get all products
                const productsSnapshot = await getDocs(collection(db, 'products'));
                const allProducts = productsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));

                // 2. Get user's wishlist of product IDs
                const wishlistRef = doc(db, 'wishlists', currentUser.uid);
                const wishlistSnap = await getDoc(wishlistRef);

                if (wishlistSnap.exists()) {
                    const wishlistProductIds = wishlistSnap.data().productIds || [];
                    // 3. Filter all products to find the ones in the wishlist
                    const items = allProducts.filter(product => wishlistProductIds.includes(product.id));
                    setWishlistItems(items);
                }
            } catch (error) {
                console.error("Error fetching wishlist:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchWishlist();
    }, [currentUser]);

    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-extrabold tracking-tighter text-brand-light mb-8">My Wishlist</h1>
                {loading && <p>Loading your wishlist...</p>}
                {!loading && !currentUser && <p>Please <button onClick={() => navigate('login')} className="underline hover:text-brand-light">log in</button> to see your wishlist.</p>}
                {!loading && currentUser && wishlistItems.length === 0 && <p>Your wishlist is empty. Start adding some items!</p>}
                {!loading && currentUser && wishlistItems.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {wishlistItems.map((product) => (
                            <div key={product.id} className="group relative overflow-hidden rounded-lg">
                                <img src={product.gallery[0]} alt={product.name} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-4">
                                    <h3 className="font-bold text-white">{product.name}</h3>
                                    <button onClick={() => navigate('productDetail', product)} className="mt-2 text-sm text-brand-light font-semibold group-hover:underline">View Product</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};
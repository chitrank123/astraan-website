import React, { useState, useEffect } from 'react';
import { Icons } from '../assets/icons';
import { AccordionItem } from '../components/AccordionItem';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { doc, updateDoc, arrayUnion, arrayRemove, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebaseConfig';

export const ProductDetailPage = ({ product, navigate }) => {
    const { addToCart } = useCart();
    const { currentUser } = useAuth();
    const { addToast } = useToast();
    const [selectedImage, setSelectedImage] = useState(product.gallery[0]);
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
    const [isInWishlist, setIsInWishlist] = useState(false);
    
    // Check if the product is out of stock
    const isOutOfStock = product.stock <= 0;

    useEffect(() => {
        if (!currentUser) return;
        const wishlistRef = doc(db, 'wishlists', currentUser.uid);
        const unsubscribe = onSnapshot(wishlistRef, (doc) => {
            if (doc.exists()) {
                setIsInWishlist(doc.data().productIds.includes(product.id));
            }
        });
        return unsubscribe;
    }, [currentUser, product.id]);
    
    const handleAddToCart = () => {
        if (!currentUser) {
            addToast("Please log in to add items to your cart.", "error");
            navigate('login');
            return;
        }
        addToCart({ ...product, price: parseFloat(product.price.replace('Rs ', '')), color: selectedColor, size: selectedSize });
        addToast(`${product.name} added to cart!`, "success");
    }
    
    const handleToggleWishlist = async () => {
        if (!currentUser) {
            addToast("Please log in to manage your wishlist.", "error");
            navigate('login');
            return;
        }
        // ... (wishlist logic remains the same)
    }

    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <button onClick={() => navigate('home', 'all-products')} className="text-sm text-gray-400 hover:text-white mb-8">&larr; Back to Collection</button>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
                    {/* ... (Image Gallery JSX is the same) ... */}
                    <div className="flex flex-col-reverse md:flex-row gap-4">
                        <div className="flex md:flex-col gap-4">
                            {product.gallery.map((img, index) => (
                                <button key={index} onClick={() => setSelectedImage(img)} className={`w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 transition-all ${selectedImage === img ? 'ring-2 ring-brand-light' : 'opacity-70 hover:opacity-100'}`}>
                                    <img src={img} alt={`Thumbnail ${index + 1}`} className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                        <div className="flex-grow rounded-lg overflow-hidden aspect-square bg-black/20">
                            <img src={selectedImage} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                    </div>
                    <div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white">{product.name}</h1>
                        <p className="text-3xl text-brand-light mt-2 font-bold">{product.price}</p>
                        <p className="text-gray-300 mt-6 leading-relaxed">{product.description}</p>
                        {/* ... (Color and Size selectors are the same) ... */}
                        
                        {/* THIS IS THE CHANGE: The Add to Cart button is now aware of stock */}
                        <div className="flex items-center gap-4 mt-10">
                            <button 
                                onClick={handleAddToCart} 
                                disabled={isOutOfStock}
                                className="w-full bg-brand-light text-brand-deep-black font-bold py-4 rounded-md text-lg hover:bg-white transition-transform transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:scale-100"
                            >
                                {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                            <button onClick={handleToggleWishlist} className={`p-4 rounded-md transition-colors ${isInWishlist ? 'bg-red-500/20 text-red-400' : 'bg-black/20 text-white hover:bg-white/20'}`}>
                                <Icons.Heart style={{ fill: isInWishlist ? 'currentColor' : 'none' }} />
                            </button>
                        </div>
                        {/* ... (Accordion is the same) ... */}
                    </div>
                </div>
            </div>
        </div>
    );
};
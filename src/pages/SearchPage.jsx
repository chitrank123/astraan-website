import React from 'react';
import { useProducts } from '../hooks/useProducts';

export const SearchPage = ({ searchQuery, navigate }) => {
    const { products, loading, error } = useProducts();

    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-3xl font-extrabold tracking-tighter text-white">
                    Search results for: <span className="text-brand-light">"{searchQuery}"</span>
                </h1>
                <p className="text-gray-400 mt-2">{filteredProducts.length} products found.</p>

                <div className="border-t border-brand-light/20 my-8"></div>

                {loading && <p>Searching...</p>}
                {error && <p className="text-red-400">{error}</p>}
                
                {!loading && filteredProducts.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="group relative overflow-hidden rounded-lg">
                                <img src={product.gallery[0]} alt={product.name} className="w-full h-full object-cover aspect-[3/4] transition-transform duration-500 group-hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                                <div className="absolute bottom-0 left-0 p-4">
                                    <h3 className="font-bold text-white">{product.name}</h3>
                                    <p className="mt-1 text-sm text-brand-light font-semibold">{product.price}</p>
                                    <button onClick={() => navigate('productDetail', product)} className="mt-2 text-xs text-white font-semibold group-hover:underline">View Product</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {!loading && filteredProducts.length === 0 && (
                    <div className="text-center py-16">
                        <h2 className="text-2xl text-white">No products found</h2>
                        <p className="text-gray-500 mt-2">Try a different search term or browse our full collection.</p>
                        <button onClick={() => navigate('home', 'all-products')} className="mt-6 bg-brand-light text-brand-deep-black font-bold py-2 px-6 rounded-md">
                            View All Products
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
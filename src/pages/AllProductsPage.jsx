import React, { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';

export const AllProductsPage = ({ navigate }) => {
    const { products, loading, error } = useProducts();
    const [filters, setFilters] = useState({ category: 'all' });
    const [sort, setSort] = useState('newest');

    const handleFilterChange = (type, value) => {
        setFilters(prev => ({ ...prev, [type]: value }));
    };

    const filteredAndSortedProducts = useMemo(() => {
        let items = [...products];

        if (filters.category !== 'all') {
            items = items.filter(p => p.category === filters.category);
        }

        if (sort === 'price-asc') {
            items.sort((a, b) => parseFloat(a.price.replace('Rs ', '')) - parseFloat(b.price.replace('Rs ', '')));
        } else if (sort === 'price-desc') {
            items.sort((a, b) => parseFloat(b.price.replace('Rs ', '')) - parseFloat(a.price.replace('Rs ', '')));
        }
        
        return items;
    }, [products, filters, sort]);

    const FilterButton = ({ type, value, label }) => (
        <button onClick={() => handleFilterChange(type, value)} className={`px-4 py-2 text-left w-full rounded-md transition-colors ${filters[type] === value ? 'bg-brand-light text-brand-deep-black font-semibold' : 'hover:bg-white/10'}`}>
            {label}
        </button>
    );

    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Filters Sidebar */}
                    <aside className="md:col-span-1">
                        <div className="bg-[#012a30] p-6 rounded-lg sticky top-24">
                            <h2 className="text-xl font-bold text-white mb-4">Filters</h2>
                            <div>
                                <h3 className="font-semibold text-brand-light mb-2">Category</h3>
                                <div className="space-y-1">
                                    <FilterButton type="category" value="all" label="All Products" />
                                    <FilterButton type="category" value="Tee" label="Tees" />
                                    <FilterButton type="category" value="Hoodie" label="Hoodies" />
                                </div>
                            </div>
                            {/* Placeholder for future filters */}
                             <div className="mt-6">
                                <h3 className="font-semibold text-brand-light mb-2">Size</h3>
                                <p className="text-sm text-gray-500">(Coming Soon)</p>
                            </div>
                        </div>
                    </aside>

                    {/* Products Grid */}
                    <main className="md:col-span-3">
                        <div className="flex justify-between items-center mb-6">
                            <h1 className="text-3xl font-extrabold tracking-tighter text-white">
                                {filters.category === 'all' ? 'All Products' : `${filters.category}s`}
                            </h1>
                            <select onChange={(e) => setSort(e.target.value)} value={sort} className="bg-black/20 p-2 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-brand-light">
                                <option value="newest">Newest</option>
                                <option value="price-asc">Price: Low to High</option>
                                <option value="price-desc">Price: High to Low</option>
                            </select>
                        </div>

                        {loading && <p className="text-center py-16">Loading products...</p>}
                        {error && <p className="text-center py-16 text-red-400">{error}</p>}
                        
                        {!loading && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {filteredAndSortedProducts.map((product) => (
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
                    </main>
                </div>
            </div>
        </div>
    );
};
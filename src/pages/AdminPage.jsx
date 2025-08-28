import React, { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import { useOrders } from '../hooks/useOrders'; // Import the new hook
import { ProductForm } from '../components/ProductForm';
import { db } from '../firebaseConfig';
import { doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { useToast } from '../context/ToastContext';

// --- Sub-components for the Admin Page ---

const ManageProducts = ({ products, loading, error, navigate }) => {
    const [view, setView] = useState('list');
    const [productToEdit, setProductToEdit] = useState(null);
    const { addToast } = useToast();

    const handleEdit = (product) => {
        setProductToEdit(product);
        setView('edit');
    };
    
    const handleDelete = async (productId) => {
        if (window.confirm("Are you sure you want to delete this product?")) {
            try {
                await deleteDoc(doc(db, 'products', productId));
                addToast('Product deleted successfully!', 'success');
            } catch (err) {
                addToast('Failed to delete product.', 'error');
            }
        }
    };

    if (view === 'add' || view === 'edit') {
        return <ProductForm productToEdit={productToEdit} onFormClose={() => { setView('list'); setProductToEdit(null); }} />;
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-white">Your Products</h3>
                <button onClick={() => setView('add')} className="bg-brand-light text-brand-deep-black font-bold py-2 px-6 rounded-md hover:bg-white transition-colors">Add New Product</button>
            </div>
            {loading && <p>Loading products...</p>}
            {error && <p className="text-red-400">{error}</p>}
            <div className="space-y-4">
                {products.map(product => (
                    <div key={product.id} className="bg-brand-deep-black/50 p-4 rounded-md flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <img src={product.gallery[0]} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                            <div>
                                <p className="font-semibold">{product.name}</p>
                                <p className="text-sm text-gray-400">{product.price} | Stock: {product.stock}</p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <button onClick={() => handleEdit(product)} className="text-sm font-semibold text-brand-light hover:underline">Edit</button>
                            <button onClick={() => handleDelete(product.id)} className="text-sm font-semibold text-red-400 hover:underline">Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const ViewOrders = ({ orders, loading, error, navigate }) => {
    const { addToast } = useToast();
    
    const handleStatusChange = async (orderId, newStatus) => {
        const orderRef = doc(db, 'orders', orderId);
        try {
            await updateDoc(orderRef, { status: newStatus });
            addToast(`Order status updated to ${newStatus}`, 'success');
        } catch (err) {
            addToast('Failed to update order status.', 'error');
        }
    };

    if (loading) return <p>Loading orders...</p>;
    if (error) return <p className="text-red-400">{error}</p>;
    if (orders.length === 0) return <p className="text-gray-400">No orders found.</p>;

    return (
        <div>
            <h3 className="text-2xl font-bold text-white mb-6">All Customer Orders</h3>
            <div className="space-y-4">
                {orders.map(order => (
                    <div key={order.id} className="bg-brand-deep-black/50 p-4 rounded-md">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-semibold text-sm text-gray-400">Order #{order.id.substring(0, 7)}</p>
                                <p className="text-brand-light font-bold text-lg">Rs {order.total.toFixed(2)}</p>
                            </div>
                            <div className="text-right">
                                <p className="font-semibold">{order.shippingDetails.name}</p>
                                <p className="text-sm text-gray-400">{new Date(order.createdAt.seconds * 1000).toLocaleString()}</p>
                            </div>
                        </div>
                        <div className="mt-4 flex justify-between items-center">
                            <select onChange={(e) => handleStatusChange(order.id, e.target.value)} defaultValue={order.status} className="bg-black/30 p-2 rounded-md text-sm">
                                <option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option>
                            </select>
                            <button onClick={() => navigate('adminOrderDetail', order)} className="bg-brand-light/20 text-brand-light font-bold py-2 px-4 rounded-md text-sm hover:bg-brand-light/30">View Details</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AnalyticsDashboard = ({ orders, products, loading, error }) => {
    const stats = useMemo(() => {
        if (!orders || orders.length === 0) {
            return { totalRevenue: 0, totalOrders: 0, avgOrderValue: 0, bestSellers: [] };
        }

        const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
        const totalOrders = orders.length;
        const avgOrderValue = totalRevenue / totalOrders;

        const productSales = {};
        orders.forEach(order => {
            order.items.forEach(item => {
                productSales[item.id] = (productSales[item.id] || 0) + item.quantity;
            });
        });
        
        const bestSellers = Object.entries(productSales)
            .sort(([, a], [, b]) => b - a)
            .slice(0, 5)
            .map(([productId, quantity]) => {
                const product = products.find(p => p.id === productId);
                return { ...product, quantitySold: quantity };
            });

        return { totalRevenue, totalOrders, avgOrderValue, bestSellers };
    }, [orders, products]);

    if (loading) return <p>Loading analytics...</p>;
    if (error) return <p className="text-red-400">{error}</p>;

    return (
        <div>
            <h3 className="text-2xl font-bold text-white mb-6">Business Analytics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-brand-deep-black/50 p-6 rounded-lg text-center">
                    <p className="text-sm text-gray-400">Total Revenue</p>
                    <p className="text-3xl font-bold text-brand-light mt-2">Rs {stats.totalRevenue.toFixed(2)}</p>
                </div>
                <div className="bg-brand-deep-black/50 p-6 rounded-lg text-center">
                    <p className="text-sm text-gray-400">Total Orders</p>
                    <p className="text-3xl font-bold text-white mt-2">{stats.totalOrders}</p>
                </div>
                <div className="bg-brand-deep-black/50 p-6 rounded-lg text-center">
                    <p className="text-sm text-gray-400">Avg. Order Value</p>
                    <p className="text-3xl font-bold text-white mt-2">Rs {stats.avgOrderValue.toFixed(2)}</p>
                </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-6">Best-Selling Products</h3>
            <div className="space-y-4">
                {stats.bestSellers.length > 0 ? stats.bestSellers.map(product => (
                    <div key={product.id} className="bg-brand-deep-black/50 p-4 rounded-md flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <img src={product.gallery[0]} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                            <p className="font-semibold">{product.name}</p>
                        </div>
                        <p className="font-bold text-brand-light">{product.quantitySold} units sold</p>
                    </div>
                )) : <p className="text-gray-400">No sales data yet.</p>}
            </div>
        </div>
    );
};

export const AdminPage = ({ navigate }) => {
    const [activeTab, setActiveTab] = useState('analytics');
    const { products, loading: productsLoading, error: productsError } = useProducts();
    const { orders, loading: ordersLoading, error: ordersError } = useOrders();

    const renderContent = () => {
        switch(activeTab) {
            case 'products': return <ManageProducts products={products} loading={productsLoading} error={productsError} navigate={navigate} />;
            case 'orders': return <ViewOrders orders={orders} loading={ordersLoading} error={ordersError} navigate={navigate} />;
            case 'analytics': return <AnalyticsDashboard orders={orders} products={products} loading={ordersLoading || productsLoading} error={ordersError || productsError} />;
            default: return <AnalyticsDashboard orders={orders} products={products} loading={ordersLoading || productsLoading} error={ordersError || productsError} />;
        }
    };

    return (
        <div className="min-h-screen bg-brand-deep-black pt-24 sm:pt-32 pb-12">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
                <h1 className="text-4xl font-extrabold tracking-tighter text-brand-light mb-8">Admin Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-1">
                        <div className="flex flex-row md:flex-col gap-2 bg-[#012a30] p-4 rounded-lg">
                            <button onClick={() => setActiveTab('analytics')} className={`w-full text-left p-3 rounded-md transition-colors ${activeTab === 'analytics' ? 'bg-brand-light text-brand-deep-black font-bold' : 'hover:bg-white/10'}`}>Analytics</button>
                            <button onClick={() => setActiveTab('products')} className={`w-full text-left p-3 rounded-md transition-colors ${activeTab === 'products' ? 'bg-brand-light text-brand-deep-black font-bold' : 'hover:bg-white/10'}`}>Products</button>
                            <button onClick={() => setActiveTab('orders')} className={`w-full text-left p-3 rounded-md transition-colors ${activeTab === 'orders' ? 'bg-brand-light text-brand-deep-black font-bold' : 'hover:bg-white/10'}`}>Orders</button>
                        </div>
                    </div>
                    <div className="md:col-span-3">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
};

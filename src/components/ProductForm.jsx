import React, { useState, useEffect } from 'react';
import { db } from '../firebaseConfig';
import { collection, addDoc, doc, updateDoc } from 'firebase/firestore';
import { useToast } from '../context/ToastContext';

// --- Cloudinary Configuration ---
const CLOUDINARY_CLOUD_NAME = "dxrirpnwt";
const CLOUDINARY_UPLOAD_PRESET = "astraan_unsigned";

export const ProductForm = ({ productToEdit, onFormClose }) => {
    const [product, setProduct] = useState({
        name: '', price: '', description: '', category: 'Tee',
        colors: '', sizes: '', stock: 0,
    });
    const [galleryFiles, setGalleryFiles] = useState([null, null, null]);
    const [galleryURLs, setGalleryURLs] = useState(['', '', '']);
    const [loading, setLoading] = useState(false);
    const { addToast } = useToast();

    useEffect(() => {
        if (productToEdit) {
            setProduct({
                name: productToEdit.name || '',
                price: productToEdit.price || '',
                description: productToEdit.description || '',
                category: productToEdit.category || 'Tee',
                colors: productToEdit.colors.join(', '),
                sizes: productToEdit.sizes.join(', '),
                stock: productToEdit.stock || 0,
            });
            setGalleryURLs(productToEdit.gallery || ['', '', '']);
        }
    }, [productToEdit]);

    const handleChange = (e) => {
        const { name, value, type } = e.target;
        setProduct(prev => ({ ...prev, [name]: type === 'number' ? Number(value) : value }));
    };
    
    const handleFileChange = (index, file) => {
        const newFiles = [...galleryFiles];
        newFiles[index] = file;
        setGalleryFiles(newFiles);

        if (file) {
            const newURLs = [...galleryURLs];
            newURLs[index] = URL.createObjectURL(file);
            setGalleryURLs(newURLs);
        }
    };

    const uploadImageToCloudinary = (file) => {
        return new Promise((resolve, reject) => {
            const formData = new FormData();
            formData.append('file', file);
            formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

            fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
                method: 'POST',
                body: formData,
            })
            .then(response => response.json())
            .then(data => {
                if (data.secure_url) {
                    resolve(data.secure_url);
                } else {
                    reject(new Error('Cloudinary upload failed'));
                }
            })
            .catch(error => reject(error));
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const uploadedUrls = await Promise.all(
                galleryFiles.map((file, index) => {
                    if (file) {
                        return uploadImageToCloudinary(file);
                    }
                    return Promise.resolve(galleryURLs[index]);
                })
            );

            const productData = {
                ...product,
                gallery: uploadedUrls.filter(url => url), // Filter out any empty URLs
                colors: product.colors.split(',').map(s => s.trim()),
                sizes: product.sizes.split(',').map(s => s.trim()),
                stock: Number(product.stock),
            };

            if (productToEdit) {
                const productRef = doc(db, 'products', productToEdit.id);
                await updateDoc(productRef, productData);
                addToast('Product updated successfully!', 'success');
            } else {
                await addDoc(collection(db, 'products'), productData);
                addToast('Product added successfully!', 'success');
            }
            onFormClose();
        } catch (error) {
            console.error("Error saving product: ", error);
            addToast('Failed to save product.', 'error');
        }
        setLoading(false);
    };

    return (
        <div className="bg-[#012a30] p-8 rounded-lg">
            <h2 className="text-2xl font-bold text-white mb-6">{productToEdit ? 'Edit Product' : 'Add New Product'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input name="name" value={product.name} onChange={handleChange} placeholder="Product Name" className="w-full p-3 bg-black/20 rounded-md" required />
                <div className="flex gap-4">
                    <input name="price" value={product.price} onChange={handleChange} placeholder="Price (e.g., Rs 55.00)" className="w-1/2 p-3 bg-black/20 rounded-md" required />
                    <input name="stock" type="number" value={product.stock} onChange={handleChange} placeholder="Stock Quantity" className="w-1/2 p-3 bg-black/20 rounded-md" required />
                </div>
                <textarea name="description" value={product.description} onChange={handleChange} placeholder="Description" className="w-full p-3 bg-black/20 rounded-md h-24" required />
                
                <div>
                    <label className="text-gray-400 text-sm">Category</label>
                    <select name="category" value={product.category} onChange={handleChange} className="w-full p-3 mt-1 bg-black/20 rounded-md">
                        <option>Tee</option>
                        <option>Hoodie</option>
                    </select>
                </div>

                <div>
                    <label className="text-gray-400 text-sm">Product Images</label>
                    <div className="grid grid-cols-3 gap-4 mt-2">
                        {[0, 1, 2].map(index => (
                            <div key={index} className="aspect-square bg-black/20 rounded-md flex items-center justify-center relative">
                                {galleryURLs[index] && <img src={galleryURLs[index]} alt={`preview ${index}`} className="w-full h-full object-cover rounded-md" />}
                                <input type="file" accept="image/*" onChange={(e) => handleFileChange(index, e.target.files[0])} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                {!galleryURLs[index] && <span className="text-xs text-gray-500">Click to upload</span>}
                            </div>
                        ))}
                    </div>
                </div>

                <input name="colors" value={product.colors} onChange={handleChange} placeholder="Colors (comma-separated, e.g., #000000, #ffffff)" className="w-full p-3 bg-black/20 rounded-md" required />
                <input name="sizes" value={product.sizes} onChange={handleChange} placeholder="Sizes (comma-separated, e.g., S, M, L)" className="w-full p-3 bg-black/20 rounded-md" required />
                
                <div className="flex gap-4 pt-4">
                    <button type="submit" disabled={loading} className="bg-brand-light text-brand-deep-black font-bold py-2 px-6 rounded-md hover:bg-white transition-colors disabled:opacity-50">
                        {loading ? 'Uploading...' : 'Save Product'}
                    </button>
                    <button type="button" onClick={onFormClose} className="bg-black/20 text-white font-bold py-2 px-6 rounded-md hover:bg-white/10 transition-colors">
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};
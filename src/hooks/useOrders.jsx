import { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebaseConfig';

// A dedicated hook to fetch all orders for the admin panel
export const useOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const ordersQuery = query(collection(db, "orders"), orderBy("createdAt", "desc"));
        
        const unsubscribe = onSnapshot(ordersQuery, (snapshot) => {
            const ordersData = snapshot.docs.map(doc => ({id: doc.id, ...doc.data()}));
            setOrders(ordersData);
            setLoading(false);
        }, (err) => {
            console.error("Error fetching orders: ", err);
            setError("Failed to load orders.");
            setLoading(false);
        });

        return () => unsubscribe(); // Cleanup listener on component unmount
    }, []);

    return { orders, loading, error };
};
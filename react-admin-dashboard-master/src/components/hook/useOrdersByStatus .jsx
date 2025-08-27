import { useEffect, useState } from 'react';

export const useOrdersByStatus = (status) => {
  const [orders, setOrders] = useState([]);
  const [OrderStatusloading, setLoading] = useState(true);
  const [error, setError] = useState(null);

useEffect(() => {
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/orders/${status}`);
      const data = await response.json();

      // Check if backend sent a message instead of data
      if (response.ok) {
        if (data.message) {
          setOrders([]);  // treat it as empty list
          setError(null);
        } else {
          setOrders(data);
          setError(null);
        }
      } else {
        throw new Error(data.message || 'Failed to fetch orders');
      }
    } catch (err) {
      setError(err.message);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  if (status) {
    fetchOrders();
  }
}, [status]);


  return { orders, OrderStatusloading, error };
};

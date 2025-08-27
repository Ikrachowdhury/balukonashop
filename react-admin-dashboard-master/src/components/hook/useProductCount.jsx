import { useState, useEffect } from 'react';

export const useProductCounts  = () => {
  const [productCounts, setProductCounts] = useState(null);
  const [loading2, setLoading] = useState(true);
  const [error2, setError] = useState(null);

  useEffect(() => {
    const fetchProductCounts = async () => {
      try {
        const response = await fetch(`/api/productCount`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch status counts');
        }
        
        const data = await response.json();
        setProductCounts(data); // corrected
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProductCounts();
  }, []);

  return { productCounts, loading2, error2 };
};

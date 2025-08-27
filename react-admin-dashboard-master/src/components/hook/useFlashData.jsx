import { useState, useEffect } from 'react';

const useFlashSale = () => {
  const [flashSaleData, setFlashSaleData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorFooter, setError] = useState(null);

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
         const response = await fetch(`/api/flashSale`);
        if (!response.ok) {
          throw new Error('Failed to fetch flash sale data');
        }
        const data = await response.json();
        setFlashSaleData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFooterData();
  }, []);

  return { flashSaleData, loading, errorFooter };
};

export default useFlashSale;

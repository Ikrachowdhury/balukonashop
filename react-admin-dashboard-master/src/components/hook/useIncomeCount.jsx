import { useState, useEffect } from 'react';

export const useIncomeCounts  = () => {
  const [incomeCounts, setIncomeCounts] = useState(null);
  const [loading3, setLoading] = useState(true);
  const [error3, setError] = useState(null);

  useEffect(() => {
    const fetchIncomeCounts = async () => {
      try {
        const response = await fetch(`/api/totalIncome`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch status counts');
        }
        
        const data = await response.json();
        setIncomeCounts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchIncomeCounts();
  }, []);

  return { incomeCounts, loading3, error3 };
};

import { useState, useEffect } from 'react';

export const useStatusCounts = () => {
  const [statusCounts, setStatusCounts] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStatusCounts = async () => {
      try {
        const response = await fetch(`/api/statusCounts`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch status counts');
        }
        
        const data = await response.json();
        setStatusCounts(data[0]); 
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchStatusCounts();
  }, []);

  return { statusCounts, loading, error };
};
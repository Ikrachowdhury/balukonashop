// hooks/useGroupedCatalogueData.js
import { useState, useEffect } from 'react';

const useGroupedCatalogueData = () => {
  const [groupedData, setGroupedData] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchGroupedData = async () => {
      try {
        const response = await fetch("/api/getCatalogueProducts");
        
        if (!response.ok) {
          throw new Error('Failed to fetch grouped catalogue data');
        }
        
        const data = await response.json();
        setGroupedData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchGroupedData();
  }, []);

  return { groupedData, loading, error };
};

export default useGroupedCatalogueData;
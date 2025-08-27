import { useEffect, useState } from 'react';

const useWeeklySell = (type = 'sell') => {
  const [salesData, setSalesData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchWeeklySell = async () => {
        console.log(type);
      try {
        const response = await fetch(`/api/weekly/${type}`);
        if (!response.ok) {
          throw new Error('Failed to fetch weekly sales data');
        }
        const data = await response.json();
        setSalesData(data.daily_totals);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWeeklySell();
  }, [type]); // Refetch if type changes

  return { salesData, loading, error };
};

export default useWeeklySell;

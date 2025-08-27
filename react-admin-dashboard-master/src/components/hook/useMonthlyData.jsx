// hooks/useMonthlyData.js
import { useEffect, useState } from 'react';

const useMonthlyData = (type, month) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMonthlyData = async () => {
      setLoading(true);
// console.log(type)
// console.log(month)
      
      try {
        const response = await fetch(`/api/monthly/${type}/${month}`);
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const result = await response.json();

        const transformed = result.daily_totals.map((item) => ({
          name: item.date.split("-")[2], 
          sales: item.total_price,
        }));

        // console.log(transformed)

        setData(transformed);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMonthlyData();
  }, [type, month]);

  return { data, loading, error };
};

export default useMonthlyData;

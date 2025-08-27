import { useState, useEffect } from 'react';

const useBannerData = () => {
  const [banner, setBanner] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBanner = async () => {
      try {
        const response = await fetch(`/api/banner`);
        if (!response.ok) {
          throw new Error("Failed to fetch banner");
        }
        const data = await response.json();
        setBanner(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBanner();
  }, []);

  return { banner, loading, error };
};

export default useBannerData;

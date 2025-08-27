// hooks/useCatalogueQuantities.js
import { useState, useEffect } from 'react';

const useCatalogueQuantities = () => {
  const [catalogueQuantities, setCatalogueQuantities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCatalogueQuantities = async () => {
      try {
        const response = await fetch(
          `/api/catalogue-quantities`
        );
        if (!response.ok) {
          throw new Error("Failed to fetch catalogue quantities");
        }
        const result = await response.json();

        if (result.success && Array.isArray(result.data)) {
          const formatted = result.data.map(item => ({
            name: item.catalogue,
            "স্টক": item.total_items_quantity || 0,
            "বিক্রি": item.delivered_quantity || 0,
            "অবশিষ্ট": (item.total_items_quantity || 0) - (item.delivered_quantity || 0)
          }));
          setCatalogueQuantities(formatted);
        } else {
          throw new Error("Invalid API data format");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalogueQuantities();
  }, []);

  return { catalogueQuantities, loading, error };
};

export default useCatalogueQuantities;

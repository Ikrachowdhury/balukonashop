import { useState, useEffect } from 'react';

const useAllProductsData = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading1, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const response = await fetch(`/api/getAllProduct`);
        if (!response.ok) {
          throw new Error("Failed to fetch data");
        }
        const data = await response.json();
        setAllProducts(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

  return { allProducts, loading1, error };
};

export default useAllProductsData;
// import { useState, useEffect } from 'react';

// const useAllProductsData = () => {
//   const [allProducts, setAllProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchAllProducts = async () => {
//       try {
//         const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/getAllProduct`, {
//           method: 'GET',
//           credentials: 'include', // Important for cookies/sessions
//           headers: {
//             'Content-Type': 'application/json',
//             'Accept': 'application/json'
//           }
//         });

//         if (!response.ok) {
//           throw new Error(`HTTP error! status: ${response.status}`);
//         }

//         const data = await response.json();
//         setAllProducts(data);
//       } catch (err) {
//         setError(err.message);
//         console.error('Fetch error:', err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchAllProducts();
//   }, []);

//   return { allProducts, loading, error };
// };

// export default useAllProductsData;
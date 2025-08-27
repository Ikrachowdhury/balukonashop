// src/hook/useUsersData.js
import { useState, useEffect } from "react";

const useCustomerData = () => {
  const [customers, setCustomers] = useState([]);
  const [loadingCustomers, setLoading] = useState(true);
  const [errorCustomers, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      const response = await fetch(`/api/customers`);
      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }
      const data = await response.json();
      setCustomers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (customer_id) => {
    try {
      const res = await fetch(`/api/deleteCustomer`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customer_id}),
      });

      const result = await res.json();
      if (!res.ok) {
        throw new Error(result.message || "Failed to delete user");
      }

      // Update local state
      setCustomers((prev) => prev.filter((u) => u.customer_id !== customer_id));
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return { customers, loadingCustomers, errorCustomers, deleteUser };
};

export default useCustomerData;

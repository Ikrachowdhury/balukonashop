import { useState } from 'react';

export const useStatusUpdate = () => {
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState(null);

  const updateStatus = async (orderId, newStatus) => {
    setUpdating(true);
    try {
      const response = await fetch(`/api/updateStatus`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          order_id: orderId,
          status: newStatus,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Status update failed');
      }

      setError(null);
      return { success: true, message: result.message };
    } catch (err) {
      setError(err.message);
      return { success: false, message: err.message };
    } finally {
      setUpdating(false);
    }
  };

  return { updateStatus, updating, error };
};

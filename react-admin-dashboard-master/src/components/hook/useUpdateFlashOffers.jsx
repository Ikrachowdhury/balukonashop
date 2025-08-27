import { useState } from 'react';
import toast from 'react-hot-toast';

const useUpdateFlashOffers = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const updateFlashOffers = async (selectedItemIds,percentage) => {
    console.log("percentage",percentage);
    setLoading(true);
    setError(null);
    setSuccess(false);
    
    try {
      const response = await fetch(`/api/items/update-flash-offers`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ selected_items: selectedItemIds, percentage:percentage })
      });

    //   if (!response.ok) {
    //     throw new Error('Failed to update flash offers');
    //   }

      const data = await response.json();
    //   setSuccess(true);
    //   return data;
    // } catch (err) {
    //   setError(err.message);
    //   throw err;
    // } finally {
    //   setLoading(false);
    // }

    //   const result = await res.json();

      if (response.ok && data.success) {
        toast.success("ফ্ল্যাশ সেল সফলভাবে আপডেট হয়েছে!");
        window.location.reload();
        return true;
      } else {
        toast.error("ফ্ল্যাশ সেল আপডেট করতে ব্যর্থ: " + (data.message || "Unknown error"));
        return false;
      }
    } catch (error) {
      toast.error(error.message || "ফ্ল্যাশ সেল আপডেট করতে ব্যর্থ!");
      return false;
    }finally {
      setLoading(false);
    }
  };

  return { updateFlashOffers, loading, error, success };
};

export default useUpdateFlashOffers;
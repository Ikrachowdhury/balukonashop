import { useCallback } from "react";
import toast from "react-hot-toast";

const useOffFlashSale = () => {
  const offFlashSale = useCallback(async (id) => {
    try {
      const res = await fetch(`/api/offFlashSale`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        body: JSON.stringify({ id }),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        toast.success("ফ্ল্যাশ সেল সফলভাবে বন্ধ হয়েছে!");
        return true;
      } else {
        toast.error("ফ্ল্যাশ সেল বন্ধ করতে ব্যর্থ: " + (result.message || "Unknown error"));
        return false;
      }
    } catch (error) {
      toast.error(error.message || "ফ্ল্যাশ সেল বন্ধ করতে ব্যর্থ!");
      return false;
    }
  }, []);

  return { offFlashSale };
};

export default useOffFlashSale;

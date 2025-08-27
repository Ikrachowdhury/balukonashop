import { useState } from "react";
import toast from "react-hot-toast";

const useAddFlashSale = () => {
  const [loading, setLoading] = useState(false);

  const addFlashSale = async (days, hour,percentage) => {
    setLoading(true);
    try {
      console.log(percentage);
      const res = await fetch(`/api/addFlashSale`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ days, hour,percentage }),
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("ফ্ল্যাশ সেল সফলভাবে শুরু হয়েছে!");
        return data;
      } else {
        toast.error(data.message || "ফ্ল্যাশ সেল শুরু করতে ব্যর্থ!");
        return null;
      }
    } catch (err) {
      toast.error(err.message || "কিছু ভুল হয়েছে!");
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { addFlashSale, loading };
};

export default useAddFlashSale;

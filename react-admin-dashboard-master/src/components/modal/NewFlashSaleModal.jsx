import { useState } from "react";
import useAddFlashSale from "../hook/useAddFlashSale"; // নতুন হুক

const FlashSaleModal = ({ isOpen, onClose }) => {
  const [days, setDays] = useState("");
  const [hour, setHour] = useState("");
  const [percentage, setPercentage] = useState("");
  const { addFlashSale, loading } = useAddFlashSale();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await addFlashSale(Number(days), Number(hour), Number(percentage));
    if (result) {
      setDays("");
      setHour("");
      setPercentage("");
      onClose();
      window.location.reload();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow-md space-y-4 w-full max-w-md"
      >
        <h2 className="text-lg font-bold text-black">ফ্ল্যাশ সেল শুরু করুন</h2>

        <div>
          <label className="block text-gray-700">দিন</label>
          <input
            type="number"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            className="border border-gray-300 p-2 rounded w-full text-gray-500"
            required
            min="0"
          />
        </div>

        <div>
          <label className="block text-gray-700">ঘন্টা</label>
          <input
            type="number"
            value={hour}
            onChange={(e) => setHour(e.target.value)}
            className="border border-gray-300 p-2 rounded w-full text-gray-500"
            required
            min="0"
            max="23"
          />
        </div>

        <div>
          <label className="block text-gray-700">ডিস্কাউন্ট পার্সেন্টেজ</label>
          <input
            type="number"
            value={percentage}
            onChange={(e) => setPercentage(e.target.value)}
            className="border border-gray-300 p-2 rounded w-full text-gray-500"
            required
            min="0"
          />
        </div>

        <div className="flex justify-end space-x-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-gray-400 text-white rounded"
          >
            ক্যান্সেল
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-green-500 text-white rounded"
          >
            {loading ? "শুরু হচ্ছে..." : "শুরু করুন"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default FlashSaleModal;

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Edit, Search, Trash2 } from "lucide-react";
import ConfirmDialog from "../common/ConfirmDialog";
import FlashSaleModal from "../modal/NewFlashSaleModal";
import useFlashSale from "../hook/useFlashData";
import { BsCartXFill } from "react-icons/bs";
import useOffFlashSale from "../hook/useOffFlashSale";
import { GiTravelDress } from "react-icons/gi";
import useAllProductsData from "../hook/useAllProductsData";
import useUpdateFlashOffers from "../hook/useUpdateFlashOffers";

const FlashSaleTable = () => {
  const { flashSaleData, loading } = useFlashSale();
  const { offFlashSale } = useOffFlashSale();
  const [showConfirm, setShowConfirm] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleCloseModal = () => setIsModalOpen(false);
  const { allProducts, loading1 } = useAllProductsData();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [checkedItems, setCheckedItems] = useState([]);
  const [percentage, setPercentage] = useState(null);
  const { updateFlashOffers, loading: isUpdating } = useUpdateFlashOffers();

 useEffect(() => {
  if (flashSaleData && flashSaleData.percentage !== undefined) {
    console.log(flashSaleData.percentage);
    setPercentage(flashSaleData.percentage);
  } else {
    setPercentage(null);
  }
}, [flashSaleData]);


  useEffect(() => {
    const initialChecked = filteredProducts.map(product => product.flashOffer === 1);
    setCheckedItems(initialChecked);
  }, [filteredProducts]);


  useEffect(() => {
    const filtered = allProducts.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [allProducts, searchTerm]);

  const handleSearch = (e) => { setSearchTerm(e.target.value); };
  const handleSubmit = async () => {
    const selectedItemIds = filteredProducts
      .filter((_, index) => checkedItems[index])
      .map(product => product.item_id);

    try {
      await updateFlashOffers(selectedItemIds, percentage);
      console.log('percentage', percentage)
      console.log('Flash offers updated successfully');
      // Optionally refresh your data here
    } catch (err) {
      console.error('Failed to update flash offers:', err);
    }
  };

  if (loading || isUpdating) return (
    <div className="flex justify-center items-center text-white p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
    </div>
  );

  if (!loading && flashSaleData.length === 0) {
    return (
      <motion.div
        className='text-center text-gray-300 py-10 border border-gray-700 rounded-xl bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg my-5'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <BsCartXFill className="mx-auto w-40 h-40 mb-5 opacity-60 " />
        <h3 className="text-lg font-semibold mb-2 mt-5">কোনো ফ্ল্যাশ সেল পাওয়া যায়নি</h3>
      </motion.div>
    );
  }

  const flashSaleItems = flashSaleData
    ? [{
      id: flashSaleData.id,
      days: Number.isFinite(flashSaleData.remaining_seconds)
        ? Math.floor(flashSaleData.remaining_seconds / (3600 * 24))
        : 0,
      hour: Number.isFinite(flashSaleData.remaining_seconds)
        ? Math.floor((flashSaleData.remaining_seconds % (3600 * 24)) / 3600)
        : 0,
        percentage:flashSaleData.percentage
    }]
    : [];

  const handleOpenModal = () => setIsModalOpen(true);

  const handleConfirmOff = async () => {
    const success = await offFlashSale(flashSaleItems[0]?.id);
    if (success) window.location.reload();
    setShowConfirm(false);
  };

  return (
    <>
      <FlashSaleModal isOpen={isModalOpen} onClose={handleCloseModal} />

      <motion.div
        className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-100">⚡ ফ্ল্যাশ সেল</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead>
              <tr>
                {/* <th className="px-6 py-3 text-gray-400 text-center">আইডি</th> */}
                <th className="px-6 py-3 text-gray-400 text-center">দিন</th>
                <th className="px-6 py-3 text-gray-400 text-center">ঘন্টা</th>
                <th className="px-6 py-3 text-gray-400 text-center">পারসেন্টেজ</th>
                <th className="px-6 py-3 text-gray-400 text-center">একশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {flashSaleItems.map((item) => (
                <motion.tr key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {/* <td className="px-6 py-4 text-gray-100 text-center">{item.id}</td> */}
                  <td className="px-6 py-4 text-gray-300 text-center">{item.days}</td>
                  <td className="px-6 py-4 text-gray-300 text-center">{item.hour}</td>
                  <td className="px-6 py-4 text-gray-300 text-center">{item.percentage}</td>
                  <td className="px-6 py-4 text-center flex items-center justify-center gap-4">
                    <button
                      className="text-red-400 hover:text-red-300"
                      onClick={() => setShowConfirm(true)}
                    >
                      <Trash2 size={18} />
                    </button>
                    <button
                      className="text-green-400 hover:text-green-300"
                      onClick={handleOpenModal}
                    >
                      <Edit size={18} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        <ConfirmDialog
          isOpen={showConfirm}
          onClose={() => setShowConfirm(false)}
          onConfirm={handleConfirmOff}
          title="আপনি কি নিশ্চিত?"
          message="এই ফ্ল্যাশ সেলটি বন্ধ করতে চান?"
        />
      </motion.div>

      {/* product table */}
      {flashSaleData.available && (
        <motion.div
          className='bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700 my-5'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className='flex justify-between items-center mb-6'>
            <div className='relative'>
              <input
                type='text'
                placeholder='প্রোডাক্ট সার্চ করুন'
                className='bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
                onChange={handleSearch}
                value={searchTerm}
              />
              <Search className='absolute left-3 top-2.5 text-gray-400' size={18} />
            </div>
            <button
              onClick={handleSubmit}
              className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition'
            >
              Submit
            </button>
          </div>

          <div className='overflow-x-auto'>
            {filteredProducts.length > 0 ? (
              <table className='min-w-full divide-y divide-gray-700 table-fixed'>
                <thead>
                  <tr>
                    <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 w-[10%]'>একশন</th>
                    <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 w-[20%]'>ইমেজ</th>
                    <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 w-[40%]'>টাইটেল</th>
                    <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 w-[10%]'>দাম</th>
                    <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 w-[10%]'>ডিস্কাউন্ট</th>
                    <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 w-[10%]'>ফ্ল্যাশসেল</th>
                  </tr>
                </thead>

                <tbody className='divide-y divide-gray-700'>
                  {filteredProducts.map((product, index) => (
                    <motion.tr
                      key={product.item_id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <td className='px-6 py-4 text-sm text-gray-300 text-center w-[10%]'>
                        <input
                          type="checkbox"
                          checked={checkedItems[index] || false}
                          onChange={() => {
                            const newCheckedItems = [...checkedItems];
                            newCheckedItems[index] = !newCheckedItems[index];
                            setCheckedItems(newCheckedItems);
                          }}
                          className='h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500'
                        />
                      </td>
                      <td className='px-6 py-4 text-sm font-medium text-gray-100 w-[20%]'>
                        <div className='flex justify-center items-center gap-2 overflow-hidden'>
                          <img
                            src={`${import.meta.env.VITE_API_BASE_URL}/${product.img_path?.[0]}`}
                            alt={product.title}
                            className='h-8 w-8 rounded-md object-cover object-top flex-shrink-0'
                          />
                        </div>
                      </td>
                      <td className='px-6 py-4 text-sm font-medium text-gray-100 w-[40%] truncate'>
                        <span>{product.title}</span>
                      </td>
                      <td className='px-6 py-4 text-sm text-gray-300 text-center w-[10%]'>
                        {product.price.toFixed(0)}
                      </td>
                      <td className='px-6 py-4 text-sm text-gray-300 text-center w-[10%]'>
                        {product.discount}
                      </td>
                      <td className='px-6 py-4 text-sm text-gray-300 text-center w-[10%]'>
                        {product.flashPrice}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            ) : (
              !loading1 && (
                <div className="text-center py-10 text-gray-400">
                  <GiTravelDress className="mx-auto w-16 h-16 mb-4 opacity-60" />
                  <h3 className="text-lg font-semibold">কোনো পণ্য পাওয়া যায়নি</h3>
                  <p className="text-sm mt-2">আপনার অনুসন্ধানের সাথে মিলে এমন কোনো পণ্য পাওয়া যায়নি</p>
                </div>
              )
            )}
          </div>
        </motion.div>
      )}
    </>
  );
};

export default FlashSaleTable;

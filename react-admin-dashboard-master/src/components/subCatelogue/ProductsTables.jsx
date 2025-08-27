import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import NewItemModal from "../modal/NewItemModal";
import useAllProductsData from "../hook/useAllProductsData";
import { GiTravelDress } from "react-icons/gi";
import toast from "react-hot-toast";
import ConfirmationModal from "../modal/ConfirmationModal";
import useCatalogueData from "../hook/useCatalogueData";
import CopyItemModal from "../hook/useNewCopyItem";
import ProductDetailsModal from "../modal/ProductDetailsModal";

const ProductsTables = () => {
  const { allProducts, loading1, error } = useAllProductsData();
  const { catalogues } = useCatalogueData();
  const [selectedCatelogue, setSelectedCatelogue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCopyModalOpen, setIsCopyModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isProductsModalOpen, setIsProductsModalOpen] = useState(false);
  const [selectedProductDetails, setSelectedProductDetails] = useState(null);

  const handleRowClick = (e, order) => {
    if (e.target.closest('td:first-child')) {
      return;
    }
    setSelectedProductDetails(order);
    setIsProductsModalOpen(true);
  };

  useEffect(() => {
    if (catalogues.length > 0 && !selectedCatelogue) {
      setSelectedCatelogue(catalogues[0].title);
    }
  }, [catalogues, selectedCatelogue]);

  useEffect(() => {
    const filtered = allProducts.filter(product =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (selectedCatelogue ? product.catalogue.toLowerCase() === selectedCatelogue.toLowerCase() : true)
    );
    setFilteredProducts(filtered);
  }, [allProducts, searchTerm, selectedCatelogue]);

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);
  // const handleCopyOpenModal = () => setIsCopyModalOpen(true);
  const handleCopyCloseModal = () => setIsCopyModalOpen(false);
  const handleSearch = (e) => { setSearchTerm(e.target.value); };
  const [editingItem, setEditingItem] = useState(null);
  const [copyItem, setCopyItem] = useState(null);

  const handleEditClick = (product) => {
    setEditingItem({
      ...product,
      // Ensure these arrays exist
      ItemImage: product.img_path?.map(path => ({
        img_path: path,
        id: path, // Use path as ID for tracking
        url: `${import.meta.env.VITE_API_BASE_URL}/${path}`,
        existing: true
      })) || [],
      // Same for videos if needed
      ItemVideo: product.video_path?.map(path => ({
        video_path: path,
        id: path,
        url: `${import.meta.env.VITE_API_BASE_URL}/${path}`,
        existing: true
      })) || []
    });
    setIsModalOpen(true);
  };

  const handleCopyClick = (product) => {
    setCopyItem({
      ...product,
      // Ensure these arrays exist
      ItemImage: product.img_path?.map(path => ({
        img_path: path,
        id: path, // Use path as ID for tracking
        url: `${import.meta.env.VITE_API_BASE_URL}/${path}`,
        existing: true
      })) || [],
      // Same for videos if needed
      ItemVideo: product.video_path?.map(path => ({
        video_path: path,
        id: path,
        url: `${import.meta.env.VITE_API_BASE_URL}/${path}`,
        existing: true
      })) || []
    });
    setIsCopyModalOpen(true);
  };

  const handleDeleteClick = (itemId) => {
    setItemToDelete(itemId);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/delete-item/${itemToDelete}`, {
        method: "DELETE",
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        credentials: "include",
      });

      const result = await response.json();

      if (result.success) {
        toast.success("পণ্যটি সফলভাবে মুছে ফেলা হয়েছে");
        setFilteredProducts(prev => prev.filter(product => product.item_id !== itemToDelete));
      } else {
        toast.error("পণ্য মুছতে ব্যর্থ: " + result.message);
      }
    } catch (err) {
      toast.error("সার্ভার সমস্যা: " + err.message);
    } finally {
      setDeleteModalOpen(false);
      setItemToDelete(null);
      setIsLoading(false)
    }
  };

  if (loading1 || isLoading) return (
    <div className="flex justify-center items-center text-[#429B39] p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
    </div>
  );
  if (error) return <div className="bg-[#111926] p-4 text-white">Error: {error}</div>;

  return (
    <>
      <NewItemModal isOpen={isModalOpen} onClose={() => { handleCloseModal(); setEditingItem(null); }} selectedCatelogue={selectedCatelogue} editingItem={editingItem} />
      <CopyItemModal isOpen={isCopyModalOpen} onClose={() => { handleCopyCloseModal(); setCopyItem(null); }} selectedCatelogue={selectedCatelogue} copyItem={copyItem} />
      <ConfirmationModal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} onConfirm={handleConfirmDelete} heading=" আপনি কি এই পণ্যটি মুছে ফেলতে চান?" />
      <ProductDetailsModal
        isOpen={isProductsModalOpen}
        onClose={() => setIsProductsModalOpen(false)}
        order={selectedProductDetails}
      />

      <motion.div
        className='bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700 mb-8'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <div className='flex justify-between items-center mb-6'>
          <div>
            <select
              className='bg-gray-700 text-white rounded-md px-5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
              value={selectedCatelogue}
              onChange={(e) => setSelectedCatelogue(e.target.value)}
            >
              {catalogues.map((item) => (
                <option key={item.catalogue_id} value={item.title}>
                  {item.title}
                </option>
              ))}
            </select>

            <button
              onClick={handleOpenModal}
              className="mx-5 bg-gray-600 text-white py-1 px-4 rounded-lg hover:bg-gray-700 transition"
            >
              + নতুন পণ্য
            </button>
          </div>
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
        </div>

        <div className='overflow-x-auto'>
          {filteredProducts.length > 0 ? (
            <table className='min-w-full divide-y divide-gray-700'>
              <thead>
                <tr>
                  <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 '>একশন</th>
                  <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 '>টাইটেল</th>
                  {/* <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 '>বর্ণনা</th> */}
                  {/* <th className='px-6 py-3 text-center text-sm font-medium text-gray-400'>সাইজ</th> */}
                  <th className='px-6 py-3 text-center text-sm font-medium text-gray-400'>দাম</th>
                  {/* <th className='px-6 py-3 text-center text-sm font-medium text-gray-400'>উপাদান</th> */}
                  {/* <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 '>রঙ</th> */}
                  <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 '>ডিস্কাউন্ট</th>
                  <th className='px-6 py-3 text-center text-sm font-medium text-gray-400 '>পরিমান</th>
                </tr>
              </thead>

              <tbody className='divide-y divide-gray-700'>
                {filteredProducts.map((product) => (
                  <motion.tr
                    key={product.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => handleRowClick(e, product)}
                  >
                    <td className="px-6 py-4 text-center max-w-[200px]">
                      <select
                        className="bg-gray-700 text-white rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        defaultValue="" // prevents auto-select
                        onChange={(e) => {
                          const action = e.target.value;
                          if (action === "copy") {
                            handleCopyClick(product);
                          } else if (action === "edit") {
                            handleEditClick(product);
                          } else if (action === "delete") {
                            handleDeleteClick(product.item_id);
                          }
                          e.target.value = ""; // reset dropdown after action
                        }}
                      >
                        <option value="" disabled>
                          Actions
                        </option>
                        <option value="edit">Edit</option>
                        <option value="copy">Copy</option>
                        <option value="delete">Delete</option>
                      </select>
                    </td>
                    {/* <td className='px-6 py-4 break-words text-sm text-gray-300 text-center max-w-[5%]'>
                        <DropdownMenu
                        trigger={<MoreVertical size={18} className="text-gray-300" />}
                        items={[
                          { label: "Copy", icon: Copy, onClick: () => handleCopyClick(product) },
                          { label: "Edit", icon: Edit, onClick: () => handleEditClick(product) },
                          { label: "Delete", icon: Trash2, danger: true, onClick: () => handleDeleteClick(product.item_id) },
                        ]}
                      />
                    </td> */}
                    <td className='px-6 py-4 break-words text-sm font-medium text-gray-100 max-w-[20%]'>
                      <div className='flex items-center gap-2 overflow-hidden'>
                        <img
                          src={`${import.meta.env.VITE_API_BASE_URL}/${product.img_path?.[0]}`}
                          alt={product.title}
                          className='h-8 w-8 rounded-md object-cover object-top flex-shrink-0'
                        />
                        <div className="truncate overflow-hidden whitespace-nowrap max-w-[200px] mx-auto">
                          {product.title}
                        </div>
                        {/* <span >{product.title}</span> */}
                      </div>
                    </td>

                    {/* <td className="px-6 py-4 text-sm text-gray-300 text-center w-[20%]">
                      <div className="truncate overflow-hidden whitespace-nowrap max-w-[200px] mx-auto">
                        {product.description}
                      </div>
                    </td> */}
                    {/* <td className="px-6 py-4 text-sm text-gray-300 text-center w-[10%]">
                      <div className="truncate overflow-hidden whitespace-nowrap max-w-[200px] mx-auto">
                        {product.size}
                      </div>
                    </td> */}
                    {/* <td className='px-6 py-4 break-words text-sm text-gray-300 text-center max-w-[10%]'>{product.size}</td> */}
                    <td className='px-6 py-4 break-words text-sm text-gray-300 text-center max-w-[10%]'>
                      {product.price.toFixed(0)}
                    </td>
                    {/* <td className="px-6 py-4 text-sm text-gray-300 text-center w-[10%]">
                      <div className="truncate overflow-hidden whitespace-nowrap max-w-[200px] mx-auto">
                        {product.material}
                      </div>
                    </td> */}

                    {/* <td className="px-6 py-4 text-sm text-gray-300 text-center w-[10%]">
                      <div className="truncate overflow-hidden whitespace-nowrap max-w-[200px] mx-auto">
                        {product.color}
                      </div>
                    </td> */}
                    {/* <td className='px-6 py-4 break-words text-sm text-gray-300 text-center max-w-[10%]'>{product.color}</td> */}

                    <td className='px-6 py-4 break-words text-sm text-gray-300 text-center max-w-[5%]'>{product.discount}</td>
                    <td className='px-6 py-4 break-words text-sm text-gray-300 text-center max-w-[5%]'>{product.quantity}</td>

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
    </>
  );
};

export default ProductsTables;
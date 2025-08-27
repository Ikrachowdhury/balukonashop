import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useStatusUpdate } from "../hook/useStatusUpdate";
import ConfirmationModal from "./ConfirmationModal";

const OrderDetailsModal = ({ isOpen, onClose, order, status }) => {
  const { updateStatus, updating, } = useStatusUpdate();
  const [selectedOrder, setSelectedOrder] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [modalHeading, setModalHeading] = useState('');
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [selectedOrderStatus, setSelectedOrderStatus] = useState(status || "");

  useEffect(() => {
    if (status) {
      setSelectedOrderStatus(status); // set default dropdown from prop
    }
  }, [status]);
  if (!isOpen || !order) return null;

  const handleConfirm = async () => {
    console.log("selectedStatus", selectedStatus);
    console.log("selectedOrder", selectedOrder);

    if (selectedOrder.length > 0 && selectedStatus) {
      const result = await updateStatus(selectedOrder, selectedStatus); // sending array

      if (result.success) {
        toast.success(`অর্ডারগুলো ${selectedStatus} করা হয়েছে`, { duration: 1000 });
        setTimeout(() => window.location.reload(), 1000);
      } else {
        toast.error(`স্ট্যাটাস পরিবর্তন করতে ব্যর্থ: ${result.message}`, { duration: 3000 });
      }

      setIsActionModalOpen(false);
    }
  };

  const confirmStatusChange = (order, status) => {
    const statusMessages = {
      pending: "আপনি কি এই অর্ডারগুলোকে Pending করতে চান?",
      processing: "আপনি কি এই অর্ডারগুলোকে Processing করতে চান?",
      hold: "আপনি কি এই অর্ডারগুলোকে Hold করতে চান?",
      pickup: "আপনি কি এই অর্ডারগুলোকে Pickup করতে চান?",
      delivered: "আপনি কি এই অর্ডারগুলোকে Delivered করতে চান?",
      partial: "আপনি কি এই অর্ডারগুলোকে Partial করতে চান?",
      reject: "আপনি কি এই অর্ডারগুলোকে Reject করতে চান?",
    };

    // 👇 collect all order_ids from products
    const orderIds = order.products.map((p) => p.order_id);

    setSelectedOrder(orderIds);   // now it's an array
    setSelectedStatus(status);
    setModalHeading(statusMessages[status] || "স্ট্যাটাস পরিবর্তন করতে চান?");
    setIsActionModalOpen(true);
  };


  const {
    customer_name,
    phone,
    address,
    district,
    upazilla,
    delivery_option,
    products,
  } = order;
  const totalPrice = products?.reduce(
    (sum, product) => sum + (product.price || 0),
    0
  );
  return (
    <>
      <ConfirmationModal
        isOpen={isActionModalOpen}
        onClose={() => setIsActionModalOpen(false)}
        onConfirm={handleConfirm}
        heading={modalHeading}
      />
      <div className="fixed inset-0 flex items-center justify-center z-50">
        {/* Overlay */}
        <div
          className="absolute inset-0 bg-black bg-opacity-50"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="relative bg-gray-900 rounded-xl shadow-lg w-[90%] max-w-2xl max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="bg-gray-800 px-6 py-4 border-b border-gray-700 sticky top-0 z-20 flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-white">{customer_name}</h2>
              <p className="text-gray-300">{phone}</p>
              <p className="text-gray-400 text-sm mb-1">{address}</p>
              <p className="text-gray-400 text-sm mb-1">
                জেলাঃ {district} | থানাঃ {upazilla} | ডেলিভারীঃ {delivery_option}
              </p>
              <p className="text-gray-200 text-sm">
                মোটঃ {totalPrice} + ডেলিভারী চার্জ
              </p>
            </div>
            <div className="flex">
              <div className="mr-5">
                <select
                  className="bg-gray-700 text-white rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={selectedOrderStatus}
                  onChange={(e) => {
                    setSelectedOrderStatus(e.target.value); // <-- update local state
                    confirmStatusChange(order, e.target.value);
                  }}
                  disabled={updating}
                >
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="hold">Hold</option>
                  <option value="pickup">Pickup</option>
                  <option value="delivered">Delivered</option>
                  <option value="partial">Partial</option>
                  <option value="reject">Reject</option>
                </select>

              </div>
              <div>
                <button
                  onClick={onClose}
                  className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-lg text-sm text-white"
                >
                  ✕ Close
                </button>
              </div>
            </div>

          </div>

          {/* Scrollable Content */}
          <div className="p-6 space-y-4">
            {products?.map((product) => (
              <div
                key={product.order_id}
                className="bg-gray-800 rounded-lg shadow-md p-4 flex gap-4"
              >
                {/* Product Image */}
                <div className="flex-shrink-0">
                  {product.item?.img_path?.length > 0 ? (
                    <img
                      src={`${import.meta.env.VITE_API_BASE_URL}/${product.item.img_path[0]}`}
                      alt="Product"
                      className="w-[120px] h-[120px] object-cover rounded-lg border border-gray-700"
                    />
                  ) : (
                    <p className="text-gray-400 text-sm">No image</p>
                  )}
                </div>

                {/* Product Details */}
                <div className="flex flex-col justify-between">
                  <p className="text-sm text-gray-200 font-semibold">
                    {product.item?.title}
                  </p>
                  <p className="text-gray-300 text-sm">সাইজঃ {product.size}</p>
                  <p className="text-gray-300 text-sm">রঙঃ {product.color}</p>
                  <p className="text-gray-300 text-sm">পরিমাণঃ {product.quantity}</p>
                  <p className="text-gray-300 text-sm">টাকাঃ {product.price}</p>
                  <p className="text-gray-400 text-xs italic">
                    স্ট্যাটাসঃ {product.status}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </>
  );
};

export default OrderDetailsModal;

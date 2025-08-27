import { motion } from "framer-motion";

const ProductDetailsModal = ({ isOpen, onClose, order }) => {
  if (!isOpen || !order) return null;


  return (
    <div className="fixed inset-0 flex items-center justify-center z-50">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 text-white rounded-xl shadow-lg w-[90%] max-w-5xl max-h-[90vh] overflow-hidden relative z-10"
      >
        {/* Header (fixed) */}
        <div className="bg-gray-800 px-6 py-4 border-b border-gray-700 sticky top-0 z-20 flex justify-between items-start">
          <div>
           <p>প্রোডাক্ট</p>
          </div>
          <button
            onClick={onClose}
            className="bg-gray-700 hover:bg-gray-600 px-3 py-1 rounded-lg text-sm"
          >
            ✕ Close
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto max-h-[75vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left: Images */}
            <div className="space-y-3 overflow-y-auto max-h-[65vh] pr-2">
              {order?.img_path && order.img_path.length > 0 ? (
                order.img_path.map((img, idx) => (
                  <img
                    key={idx}
                    src={`${import.meta.env.VITE_API_BASE_URL}/${img}`}
                    alt={`Product ${idx}`}
                    className="w-full rounded-lg border border-gray-700"
                  />
                ))
              ) : (
                <p className="text-gray-400">No images available</p>
              )}
            </div>

            {/* Right: Details */}
            <div className="space-y-4 overflow-y-auto max-h-[65vh] pl-2">
              <h3 className="text-lg font-semibold">{order?.title}</h3>
              <p className="text-gray-300 text-sm whitespace-pre-line">{order?.description}</p>
              {order?.extraDescription && (
                <p className="text-gray-400 text-sm  whitespace-pre-line">
                  {order.extraDescription}
                </p>
              )}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <p><span className="font-semibold">Price:</span> {order?.price} ৳</p>
                <p><span className="font-semibold">Flash Price:</span> {order?.flashPrice} ৳</p>
                <p><span className="font-semibold">Discount:</span> {order?.discount}</p>
                <p><span className="font-semibold">Available Qty:</span> {order?.quantity}</p>
                <p><span className="font-semibold">Size:</span> {order?.size}</p>
                <p><span className="font-semibold">Color:</span> {order?.color}</p>
                <p><span className="font-semibold">Material:</span> {order?.material}</p>
                <p><span className="font-semibold">Catalogue:</span> {order?.catalogue}</p>
                <p><span className="font-semibold">SubCatalogue:</span> {order?.subCatalogue}</p>
                <p><span className="font-semibold">Status:</span> {order?.status}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProductDetailsModal;

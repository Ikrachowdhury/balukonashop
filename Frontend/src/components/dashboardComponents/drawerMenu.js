import useCatalogueData from 'hook/useCatalogueData';
import { useState } from 'react';
import { GiTravelDress } from 'react-icons/gi';
import { Link } from 'react-router-dom';

// const categories = [
//   { icon: "👗", label: "সকল পণ্য" },
//   { icon: "👚", label: "ওয়ান পিস" },
//   { icon: "👘", label: "টু পিস" },
//   { icon: "👗", label: "থ্রি পিস" },
//   { icon: "🧕", label: "ওড়না" },
//   { icon: "🖤", label: "আবায়া" },
//   { icon: "💐", label: "অ্যাক্সেসরিজ" },
//   { icon: "👗", label: "CO-ORDS SET" },
//   { icon: "👗", label: "PARTY DRESS" },
// ];
export default function DrawerMenu({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('Category'); // State for active tab
  const { catalogues, loadingCatalogue, errorCatalogue } = useCatalogueData();

  // if (loadingCatalogue) return (
  //   <div className="flex justify-center items-center text-[#429B39] p-4">
  //     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
  //   </div>
  // );
  if (errorCatalogue) return <div className="bg-[#111926] p-4 text-white">Error: {errorCatalogue}</div>;
  if (!loadingCatalogue && catalogues.length === 0) {
    return (
      <div
        className='text-center text-[#1b3518] py-10 my-5'
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <GiTravelDress className="mx-auto w-40 h-40 mb-5 opacity-60 " />
        <h3 className="text-lg font-semibold mb-2 mt-5">কোনো পণ্য পাওয়া যায়নি</h3>
      </div>
    );
  }


  return (
    <div className="relative">
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-30 z-40"
          onClick={onClose}
        ></div>
      )}

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-md z-50 transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "-translate-x-full"
          } md:relative md:translate-x-0 md:shadow-none md:w-64`}
      >
        {/* Search Bar */}
        <div className="border-b">
          <input
            type="text"
            placeholder="Search for products"
            className="w-full px-3 py-4 text-sm text-gray-400"
          />
        </div>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            className={`flex-1 py-3 text-xs font-medium ${activeTab === 'Category' ? ' border-b-2 border-green-600 bg-gray-200' : 'text-gray-500'}`}
            onClick={() => setActiveTab('Category')}
          >
            ক্যাটাগরি
          </button>
          <button
            className={`flex-1 py-3 text-xs font-medium ${activeTab === 'Menu' ? 'border-b-2 border-green-600 bg-gray-200' : 'text-gray-500'}`}
            onClick={() => setActiveTab('Menu')}
          >
            ম্যানু
          </button>
        </div>

        {/* Tab Content */}
        <div className="overflow-y-auto h-[calc(100%-120px)]">
          {activeTab === 'Category' && (
            <div className="flex flex-col">
              {catalogues.map((item, idx) => (
                <Link to={`/category/${item.title.toLowerCase()}`}>
                  <div key={idx} className="flex items-center space-x-3 text-black hover:text-green-600 cursor-pointer border-b py-3 px-4">
                    <img
                    src={`${process.env.REACT_APP_API_BASE_URL}/${item?.image_path}`}
                      alt={item.title || "Category image"}
                      className="w-6 h-6 object-contain"
                    />
                    <span className="text-xs font-medium">{item.title}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {activeTab === 'Menu' && (
            <div className="flex flex-col">
              <Link to="/" className="flex items-center space-x-3 text-gray-700 hover:text-green-600 cursor-pointer border-b py-3 px-4">
                <span className="text-xs">🏠</span>
                <span className="text-xs font-medium">Home</span>
              </Link>
              <Link to="/hotOffer" className="flex items-center space-x-3 text-gray-700 hover:text-green-600 cursor-pointer border-b py-3 px-4">
                <span className="text-xs">🔥</span>
                <span className="text-xs font-medium">Hot Offers</span>
              </Link>
              <Link to="/cart" className="flex items-center space-x-3 text-gray-700 hover:text-green-600 cursor-pointer border-b py-3 px-4">
                <span className="text-xs">🛒</span>
                <span className="text-xs font-medium">Cart</span>
              </Link>
              <Link to="/orderDetails" className="flex items-center space-x-3 text-gray-700 hover:text-green-600 cursor-pointer border-b py-3 px-4">
                <span className="text-xs">📋</span>
                <span className="text-xs font-medium">Order Details</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
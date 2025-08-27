import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineX } from 'react-icons/hi';

const QuickAddDrawer = ({ isOpen, onClose }) => {
    const [loading, setLoading] = useState(true);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        if (isOpen) {
            setLoading(true);
            setTimeout(() => {
                const storedItems = JSON.parse(localStorage.getItem("quickAddItems") || "[]");
                setProducts(storedItems);
                setLoading(false);
            }, 500);
        }
    }, [isOpen]);

    const updateLocalStorage = (updatedProducts) => {
        localStorage.setItem("quickAddItems", JSON.stringify(updatedProducts));
    };

//       if (loading) return (
//     <div className="flex justify-center items-center text-[#429B39] p-4">
//       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
//     </div>
//   );

    // const increaseQuantity = (index) => {
    //     const updated = [...products];
    //     updated[index].quantity = (updated[index].quantity || 1) + 1;
    //     setProducts(updated);
    //     updateLocalStorage(updated);
    // };

    // const decreaseQuantity = (index) => {
    //     const updated = [...products];
    //     if ((updated[index].quantity || 1) > 1) {
    //         updated[index].quantity -= 1;
    //         setProducts(updated);
    //         updateLocalStorage(updated);
    //     }
    // };

    const removeItem = (index) => {
        const updated = products.filter((_, i) => i !== index);
        setProducts(updated);
        updateLocalStorage(updated);
    };

    const subtotal = products.reduce((total, item) => total + item.flashPrice * (item.quantity || 1), 0);

    return (
        <div>
            {isOpen && (
                <div className="fixed inset-0 bg-opacity-40 z-30" onClick={onClose}></div>
            )}

            <div className={`fixed top-0 right-0 z-40 h-screen md:w-96 w-64 bg-white transform transition-transform duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
                {/* Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-300 sticky top-0 bg-white z-10">
                    <h2 className="text-base md:text-lg font-bold text-black uppercase">Shopping Cart</h2>
                    <button onClick={onClose} className="text-black text-2xl hover:text-red-500">
                        ✖
                    </button>
                </div>

                {/* Content */}
                <div className="overflow-y-auto px-4 pb-32 space-y-4 h-[calc(100vh-128px)]">
                    {loading ? (
                           <div className="flex justify-center items-center text-[#429B39] p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
    </div>
                    ) : products.length === 0 ? (
                        <div className="text-center py-10 text-gray-600 font-medium">কোনো প্রোডাক্ট কার্টে যুক্ত করা হয়নি</div>
                    ) : (
                        products.map((item, index) => (
                            <div key={index} className="flex gap-3 mt-4">
                                <img
                                    src={`${process.env.REACT_APP_API_BASE_URL}/${item.img_path?.[0]}`}
                                    alt={item.name}
                                    className="w-20 h-20 object-top object-cover border"
                                />
                                <div className="flex flex-col flex-1">
                                    <div className="flex items-center justify-between w-full">
                                        <p className="text-sm md:text-base font-medium">
                                            {item.title || item.name}
                                        </p>
                                        <button
                                            onClick={() => removeItem(index)}
                                            className="text-red-500 hover:text-red-700"
                                        >
                                            <HiOutlineX className="w-5 h-5" />
                                        </button>
                                    </div>

                                    {/* Quantity x Price */}
                                    <p className="font-semibold mt-1 text-sm md:text-base">
                                        <span className="pr-2 text-gray-400">{item?.quantity || 1}</span>x
                                        <span className="text-[#429B39]"> {item.flashPrice} ৳</span>
                                    </p>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {!loading && products.length > 0 && (
                    <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t">
                        <div className="flex justify-between items-center text-sm font-medium mb-3">
                            <span className='md:text-xl text-base'>Subtotal</span>
                            <span className="font-bold md:text-xl text-base text-[#429B39]"> {subtotal.toFixed(2)} <span className='text-3xl font-bold'> ৳</span> </span>
                        </div>
                        <div>
                            <div className='mb-4'>
                                <Link to={'/cart'}>
                                    <button className="w-full bg-[#429B39] text-white font-bold py-3 rounded md:text-base text-sm">
                                        কার্ট দেখুন
                                    </button>
                                </Link>
                            </div>
                            <div>
                                <Link to={'/orderDetails'}>
                                    <button className="w-full bg-[#429B39] text-white font-bold py-3 rounded md:text-base text-sm">
                                        অর্ডার
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};


export default QuickAddDrawer;

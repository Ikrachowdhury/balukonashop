import React, { useEffect, useState } from 'react';
import { FaMapMarkerAlt, FaUser } from 'react-icons/fa';
import { FaSquarePhone } from 'react-icons/fa6';
import FooterSection from 'assets/Footer';
import Navbar from 'assets/Navbar';
import { TbCurrencyTaka } from 'react-icons/tb';
import { BsCartXFill } from 'react-icons/bs';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { HiOutlineX } from 'react-icons/hi';
import useDistrictData from 'hook/useDistrictData';
import useUpazillaData from 'hook/useUpzillaData';

const OrderDetails = () => {
  const deliveryOptions = [
    { label: "ঢাকা সিটির বাহিরে", price: 150 },
    { label: "ঢাকা সাব-এরিয়া", price: 100 },
    { label: "ঢাকা সিটি", price: 70 },
  ];
  const [form, setForm] = useState({
    name: '', phone: '', address: '', district: "", upazilla: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [selectedOption, setSelectedOption] = useState(deliveryOptions[0]);
  const { district, loadingDistrict, errorDistrict } = useDistrictData();
  const { upazilla, loadingUpazilla, errorUpazilla } = useUpazillaData(form.district);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const storedItems = JSON.parse(localStorage.getItem("quickAddItems") || "[]");
      setProducts(storedItems);
      setLoading(false);
    }, 500);
  }, []);

  const updateLocalStorage = (items) => {
    localStorage.setItem("quickAddItems", JSON.stringify(items));
  };

  const increaseQuantity = (index) => {
    const updated = [...products];
    updated[index].quantity = (updated[index].quantity || 1) + 1;
    setProducts(updated);
    updateLocalStorage(updated);
  };

  const decreaseQuantity = (index) => {
    const updated = [...products];
    if ((updated[index].quantity || 1) > 1) {
      updated[index].quantity -= 1;
      setProducts(updated);
      updateLocalStorage(updated);
    }
  };

  const removeItem = (index) => {
    const updated = [...products];
    updated.splice(index, 1); // remove the item
    setProducts(updated);
    updateLocalStorage(updated);
  };

  const handleChange = (option) => {
    setSelectedOption(option);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // reset upazilla if district changes
    if (name === "district") {
      setForm({ ...form, district: value, upazilla: "" });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "আপনার নাম দিন";
    if (!form.phone.trim()) newErrors.phone = "আপনার নাম্বার দিন";
    if (!/^01\d{9}$/.test(form.phone)) newErrors.phone = "Phone must start with 01 and be 11 digits";
    if (!form.address.trim()) newErrors.address = "সম্পূর্ন ঠিকানা দিন";
    if (!form.district) newErrors.district = "জেলা নির্বাচন করুন";
    if (!form.upazilla) newErrors.upazilla = "উপজেলা নির্বাচন করুন";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const storedItems = JSON.parse(localStorage.getItem("quickAddItems") || "[]");
      setProducts(storedItems);
      setLoading(false);
    }, 500);
  }, []);

  const subtotal = products.reduce((total, item) => total + item.flashPrice * item.quantity, 0);
  const totalPrice = subtotal + selectedOption.price;

  const handleSubmit = async () => {
    if (!validateForm()) return;
    const selectedDistrict = district?.data?.find(d => d.id === form.district);
    const districtName = selectedDistrict ? selectedDistrict.bn_name : "";

    // Find the selected upazilla name from your upazilla list
    const selectedUpazilla = upazilla?.data?.find(u => u.bn_name === form.upazilla);
    const upazillaName = selectedUpazilla ? selectedUpazilla.bn_name : "";
    const payload = {
      deliveryCharge: selectedOption.label,
      name: form.name,
      phone: form.phone,
      address: form.address,
      district: districtName,
      upazilla: upazillaName,
      items: products.map(p => ({
        id: Number(p.item_id),
        color:String(p.selectedColor),
        size:String(p.selectedSize),
        title: String(p.title),
        quantity: Number(p.quantity || 1),
        price: Number(p.flashPrice*p.quantity),
      }))
    };

    try {
      console.log("payload", payload)
      const res = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok) {
        toast.success("💖স্যার/ম্যাম আপনার অর্ডারটি কনফার্ম করা হয়েছে, খুব শীঘ্রই আমাদের প্রতিনিধি আপনার সাথে যোগাযোগ করবে।🤳", {
          autoClose: 5000,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined
        });
        localStorage.removeItem("quickAddItems");
        setProducts([]);
        setForm({ name: "", phone: "", address: "", district: "", upazilla: "" });
      } else {
        toast.error("❌ অর্ডার ব্যর্থ হয়েছে।", {
          autoClose: 5000,
          closeOnClick: true
        });
      }
    } catch (err) {
      console.error("Network error:", err);
      toast.error("⚠️ নেটওয়ার্ক সমস্যার কারণে অর্ডার সম্পন্ন হয়নি।", {
        autoClose: 5000,
        closeOnClick: true
      });
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#F5F5F5]">
      <Navbar />
      {loading ? (
        <div className="flex justify-center items-center text-[#429B39] p-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
        </div>
      ) : products.length === 0 ? (
        <div className='text-center text-[#429B39] py-10 my-5'>
          <BsCartXFill className="mx-auto w-24 h-24 sm:w-40 sm:h-40 mb-5 opacity-60" />
          <h3 className="text-base sm:text-lg font-semibold mb-2 mt-5">কোনো পণ্য পাওয়া যায়নি</h3>
        </div>
      ) : (
        <>
          <div className="container mx-auto px-4 sm:px-5 mt-5">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* <div className="w-full lg:w-2/3">
                                <div className="bg-[#F5F5F5] p-4">
                                    <div className="hidden md:grid grid-cols-5 font-semibold border-b pb-2">
                                        <div className="col-span-2">Product</div>
                                        <div className="text-center">Price</div>
                                        <div className="text-center">Quantity</div>
                                        <div className="text-right">Total</div>
                                    </div>

                                    {products.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex flex-col md:grid md:grid-cols-5 gap-3 md:gap-4 items-center border-b py-4"
                                        >
                                            <div className="flex gap-3 items-center col-span-2 w-full">
                                                <img
                                                    src={`${process.env.REACT_APP_API_BASE_URL}/${item?.img_path?.[0]}`}
                                                    alt={item?.title}
                                                    className="w-16 h-16 sm:w-20 sm:h-20 object-top object-cover rounded"
                                                />
                                                <div className="flex-1">
                                                    <p className="font-medium text-sm sm:text-base hidden md:flex">{item?.title}</p>
                                                    <p className="text-xs sm:text-sm text-gray-500 mt-1 md:hidden">{item.title}</p>
                                                </div>
                                            </div>

                                            <div className="hidden md:flex justify-center items-center text-[#429B39]">
                                                <span className="font-medium lg:text-base text-sm">{item.flashPrice}</span>
                                                <TbCurrencyTaka className="text-[#429B39] font-bold" />
                                            </div>

                                            <div className="hidden md:flex items-center justify-center space-x-2">
                                                 <span className="w-8 text-center">{item.quantity || 1}</span> 
                                            </div>

                                            <div className="md:hidden w-full mt-2">
                                                <div className="flex justify-end items-center">
                                                    <div className="flex font-medium items-center text-[#429B39]">
                                                        {(item.flashPrice * (item.quantity || 1))} <TbCurrencyTaka />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="hidden md:flex justify-end font-medium items-center text-[#429B39]">
                                                {(item.flashPrice * (item.quantity || 1))}  <TbCurrencyTaka />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div> */}

              <div className="w-full lg:w-2/3">
                <div className="bg-[#F5F5F5]  p-4">
                  {/* Desktop Header */}
                  <div className="hidden md:grid grid-cols-5 font-semibold border-b pb-2">
                    <div className="col-span-2">Product</div>
                    <div className="text-center">Price</div>
                    <div className="text-center">Quantity</div>
                    <div className="text-right">Total</div>
                  </div>

                  {products.map((item, index) => (
                    <div
                      key={index}
                      className="flex flex-col md:grid md:grid-cols-5 gap-3 md:gap-4 items-center border-b py-4"
                    >
                      {/* Product Info */}
                      <div className="flex gap-3 items-center col-span-2 w-full">
                        <img
                          src={`${process.env.REACT_APP_API_BASE_URL}/${item?.img_path?.[0]}`}
                          alt={item?.title}
                          className="w-16 h-16 sm:w-20 sm:h-20 object-top object-cover rounded"
                        />
                        <div className="flex-1">
                          <p className="font-medium text-sm sm:text-base hidden md:flex">{item?.title}</p>
                          <p className="text-xs sm:text-sm text-gray-500 mt-1 md:hidden">{item.title}</p>
                          {/* <button
                                                        className="text-red-600 text-xs sm:text-sm mt-1 flex items-center"
                                                        onClick={() => removeItem(index)}
                                                      >
                                                        <HiOutlineX className="w-4 h-4 mr-1" />
                                                      </button> */}
                        </div>
                      </div>

                      {/* Price - Desktop */}
                      <div className="hidden md:flex justify-center items-center text-[#429B39]">
                        <span className="font-medium lg:text-base text-sm">{item.flashPrice}</span>
                        <TbCurrencyTaka className="text-[#429B39] font-bold" />
                      </div>

                      {/* Quantity Controls - Desktop */}
                      <div className="hidden md:flex items-center justify-center space-x-2">
                        <button
                          className="border-2 border-gray-300 w-8 h-8 flex items-center justify-center text-red-600 rounded disabled:opacity-50"
                          onClick={() => decreaseQuantity(index)}
                          disabled={(item.quantity || 1) <= 1}
                        >
                          -
                        </button>
                        <span className="w-8 text-center">{item.quantity || 1}</span>
                        <button
                          className="border-2 border-gray-300 w-8 h-8 flex items-center justify-center text-[#429B39] rounded"
                          onClick={() => increaseQuantity(index)}
                        >
                          +
                        </button>
                      </div>

                      {/* Mobile View - Price and Quantity */}
                      <div className="md:hidden w-full mt-2">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center">
                            <button
                              className="border-2 border-gray-300 w-8 h-8 flex items-center justify-center text-red-600 rounded disabled:opacity-50"
                              onClick={() => decreaseQuantity(index)}
                              disabled={(item.quantity || 1) <= 1}
                            >
                              -
                            </button>
                            <span className="w-8 text-center">{item.quantity || 1}</span>
                            <button
                              className="border-2 border-gray-300 w-8 h-8 flex items-center justify-center text-[#429B39] rounded"
                              onClick={() => increaseQuantity(index)}
                            >
                              +
                            </button>
                          </div>
                          <div className='flex'>
                            <div className=" flex font-medium items-center text-[#429B39]">
                              {(item.flashPrice * (item.quantity || 1)).toFixed(2)} <TbCurrencyTaka />
                            </div>
                            <button
                              className="text-red-600 text-xs sm:text-sm mt-1"
                              onClick={() => removeItem(index)}
                            >
                              <HiOutlineX className="w-4 h-4 mr-1" />
                            </button>

                          </div>
                        </div>
                      </div>

                      {/* Total - Desktop */}
                      <div className='flex items-center justify-end'>
                        <div className="hidden md:flex justify-end font-medium items-center text-[#429B39]">
                          {(item.flashPrice * (item.quantity || 1)).toFixed(2)}  <TbCurrencyTaka />
                        </div>
                        <button
                          className="text-red-600 text-xs sm:text-sm mt-1 hidden md:flex"
                          onClick={() => removeItem(index)}
                        >
                          <HiOutlineX className="w-4 h-4 mr-1" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {/* </> */}
                  {/* )} */}

                </div>
              </div>

              <div className="w-full lg:w-1/3 mb-5">
                <div className="bg-[#F5F5F5] border-4 border-gray-200 rounded-lg shadow-sm p-5 sticky top-4">
                  <div>
                    <h2 className="lg:text-xl md:text-lg text-base text-[#429B39] font-semibold mb-5">CART</h2>
                    <div className="border-t pt-3 my-3 font-semibold flex justify-between md:text-lg text-md">
                      <span>Total</span>
                      <span className='text-[#429B39]'>{totalPrice}<TbCurrencyTaka className="inline" /></span>
                    </div>
                    <div className="space-y-5">
                      <div className="flex justify-between items-start mb-4">
                        <div className="md:text-sm text-xs font-semibold">ডেলিভারি চার্জ</div>
                        <div className="md:text-sm text-xs text-right space-y-2">
                          {deliveryOptions.map((option, index) => (
                            <label key={index} className="flex items-center gap-2">
                              <input
                                type="radio"
                                name="delivery"
                                value={option.label}
                                checked={selectedOption.label === option.label}
                                onChange={() => handleChange(option)}
                              />
                              {option.label}:{" "}
                              <span className="text-[#429B39]">{option.price} ৳</span>
                            </label>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                  <div>
                    <h2 className="lg:text-xl md:text-lg text-base font-semibold mb-5 border-t pt-3 text-[#429B39]">যোগাযোগ তথ্য</h2>
                    <div className="space-y-4">
                      <div className="flex items-center border rounded-xl px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
                        <FaUser className="text-gray-500 mr-3" />
                        <input
                          type="text"
                          name='name'
                          value={form.name}
                          onChange={handleInputChange}
                          placeholder="আপনার নাম দিন"
                          className="w-full border-none outline-none bg-transparent text-gray-700 placeholder-gray-400"
                        />
                      </div>
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}

                      <div className="flex items-center border rounded-xl px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
                        <FaSquarePhone className="text-gray-500 mr-3" />
                        <input
                          type="tel"
                          placeholder="আপনার নাম্বার দিন"
                          name="phone"
                          value={form.phone}
                          onChange={handleInputChange}
                          className="w-full border-none outline-none bg-transparent text-gray-700 placeholder-gray-400"
                        />
                      </div>
                      {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}

                      <div className="flex items-center border rounded-xl px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
                        <FaMapMarkerAlt className="text-gray-500 mr-3" />
                        <input
                          type="text"
                          placeholder="সম্পূর্ন ঠিকানা দিন"
                          name="address"
                          value={form.address}
                          onChange={handleInputChange}
                          className="w-full border-none outline-none bg-transparent text-gray-700 placeholder-gray-400"
                        />
                      </div>
                      {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address}</p>}
                      <div className="flex items-center border rounded-xl px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
                        <select
                          name="district"
                          value={form.district}
                          onChange={handleInputChange}
                          className="w-full border-none outline-none bg-transparent text-gray-700"
                        >
                          <option value="">জেলা নির্বাচন করুন</option>
                          {loadingDistrict && <option>Loading...</option>}
                          {errorDistrict && <option>Error loading districts</option>}
                          {district?.data?.map((d) => (
                            <option key={d.id} value={d.id}>
                              {d.bn_name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
                      <div className="flex items-center border rounded-xl px-4 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500 ">
                        <select
                          name="upazilla"
                          value={form.upazilla}
                          onChange={handleInputChange}
                          disabled={!form.district}
                          className="w-full border-none outline-none bg-transparent text-gray-700 disabled:text-gray-400"
                        >
                          <option value="">
                            {form.district ? "থানা নির্বাচন করুন" : "প্রথমে জেলা নির্বাচন করুন"}
                          </option>
                          {loadingUpazilla && <option>লোড হচ্ছে...</option>}
                          {/* {errorUpazilla && <option>লোড ব্যর্থ হয়েছে</option>} */}
                          {upazilla?.data?.map((u) => (
                            <option key={u.id} value={u.bn_name}>
                              {u.bn_name}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.upazilla && <p className="text-red-500 text-xs mt-1">{errors.upazilla}</p>}

                      {/* Submit Button */}

                      <div className='items-center flex justify-center'>
                        <button type="button"
                          onClick={handleSubmit}
                          className="w-full bg-[#429B39] hover:bg-[#36852F] text-white md:py-3 py-2 rounded-lg transition-colors lg:text-base text-sm">
                          🛒 অর্ডার করুন
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <FooterSection />

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
};

export default OrderDetails;

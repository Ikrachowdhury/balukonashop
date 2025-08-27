import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useCatalogueData from "../hook/useCatalogueData";
import useProductsByCatalogue from "../hook/useProductsByCatalogue";
// const projectPath = import.meta.env.VITE_BACKEND_URL;

const NewOrderEntryModal = ({ isOpen, onClose, }) => {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [catalogue, setCatalogue] = useState("");
  const [title, setTitle] = useState("");
  const [productId, setProductId] = useState("");
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");
  const [color, setColor] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [quantity, setQuantity] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [formErrors, setFormErrors] = useState({ catalogue: "", title: "", size: "", color: "", name: "", address: "", phone: "", quantity: "" });
  const { catalogues } = useCatalogueData();
  const selectedCatalogueName = catalogue;
  const { products } = useProductsByCatalogue(selectedCatalogueName);

  useEffect(() => {
    if (products.length > 0) {
      const defaultProduct = products[0];
      setProductId(defaultProduct.item_id);
      setTitle(defaultProduct.title);
    } else {
      setProductId("");
      setTitle("");
    }
  }, [products]);

useEffect(() => {
  if (isOpen) {
    const today = new Date().toISOString().split("T")[0];
    setDate(today);
  }
}, [isOpen]);


  useEffect(() => {
    console.log("pro", productId)
    const selectedProduct = products.find(product => product.item_id === productId);
    if (selectedProduct) {
      console.log("User selected product:", selectedProduct);
      console.log("🟢 Selected Product Title:", selectedProduct.productId);
      console.log("📦 Selected Product Value (Object):", selectedProduct);
    }
  }, [productId, products]);


  useEffect(() => {
    if (catalogues.length > 0 && !catalogue) {
      const defaultCatalogueTitle = catalogues[0].title;
      setCatalogue(defaultCatalogueTitle);
    }
  }, [catalogues, catalogue]);


  const handleCloseModal = () => {
    setName("");
    setAddress("");
    setTitle("");
    setProductId("");
    setCatalogue("");
    setSize("");
    setPrice("");
    setColor("");
    setPhone("");
    setQuantity("");
    setDate("");
    setFormErrors({});
    onClose();
  };

  const handleSubmit = async (e) => {
    console.log("submitting")

    e.preventDefault();
    const errors = { catalogue: "", productId: "", title: "", size: "", color: "", name: "", address: "", phone: "", quantity: "", price: "", date: "", };
    if (!catalogue.trim()) errors.catalogue = "ক্যাটালগ অবশ্যই প্রদান করতে হবে";
    if (!title.trim()) errors.title = "টাইটেল অবশ্যই প্রদান করতে হবে";
    if (!size.trim()) errors.size = "সাইজ অবশ্যই প্রদান করতে হবে";
    // if (!String(price).trim()) errors.price = "দাম অবশ্যই প্রদান করতে হবে";
    if (!color.trim()) errors.color = "রঙ অবশ্যই প্রদান করতে হবে";
    if (!name.trim()) errors.name = "কাস্টমার নাম অবশ্যই প্রদান করতে হবে";
    if (!address.trim()) errors.address = "ঠিকানা অবশ্যই প্রদান করতে হবে";
    if (!phone.trim()) errors.phone = "ফোন নাম্বার অবশ্যই প্রদান করতে হবে";
    if (!date.trim()) errors.date = "তারিখ অবশ্যই প্রদান করতে হবে";
    if (!String(quantity).trim()) errors.quantity = "পরিমান অবশ্যই প্রদান করতে হবে";
    if (!String(price).trim()) errors.price = "দাম অবশ্যই প্রদান করতে হবে";
    if (!/^01\d{9}$/.test(phone)) errors.phone = "ফোন নাম্বার 01 দিয়ে শুরু হতে হবে এবং 11 সংখ্যা হতে হবে";
    setFormErrors(errors);
    if (errors.title || errors.phone || errors.size || errors.price || errors.color || errors.quantity || errors.name || errors.address || errors.date || errors.catalogue) return;

    const form = e.target;
    const formData = new FormData(form);
    console.log("submitting")
    formData.append('catalogue', catalogue);
    formData.append('product_id', productId);
    formData.append('title', title);
    formData.append('size', size);
    formData.append('price', price);
    formData.append('color', color);
    formData.append('name', name);
    formData.append('address', address);
    formData.append('phone', phone);
    formData.append('date', date);
    formData.append('quantity', quantity);

    console.log("submit title", title)
    console.log("submit id", productId)

    console.log("FormData contents:");
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }

    setIsLoading(true);

    try {
      const response = await fetch(`/api/manualOrder`, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        credentials: "include",
      });

      const result = await response.json();

      if (response.ok) {
        toast.success("🛒 অর্ডার সফলভাবে সম্পন্ন হয়েছে!", {
          autoClose: 5000,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined
        });
      } else {
        console.error("API error:", result);
        toast.error("❌ অর্ডার ব্যর্থ হয়েছে।", {
          autoClose: 5000,
          closeOnClick: true
        });
      }

      setCatalogue("");
      setTitle("");
      setProductId("");
      setSize("");
      setPrice("");
      setColor("");
      setName("");
      setAddress("");
      setPhone("");
      setDate("");
      setQuantity("");
      setFormErrors({});
      onClose();
    } catch (error) {
      console.error("❌ Upload error:", error);
      toast.error("সার্ভার সমস্যা: " + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;
  if (isLoading) return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black bg-opacity-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#429B39]"></div>
    </div>
  );
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative w-full max-w-3xl mx-4 my-4 bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col p-6 max-h-[90vh]">
        <button
          onClick={() => {
            onClose,
              handleCloseModal()
          }}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-600 text-2xl font-bold z-10"
        >
          &times;
        </button>

        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 text-center">
            নতুন অর্ডার যুক্ত করুন
          </h2>
        </div>
        <div className="overflow-y-auto p-6 flex-1">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="নাম"
              className={`w-full text-black border ${formErrors.name ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
            />
            {formErrors.name && (
              <p className="text-red-500 text-sm mt-2">{formErrors.name}</p>
            )}
            <textarea
              name="address"
              rows="3"
              placeholder="ঠিকানা"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className={`w-full text-black border ${formErrors.address ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
            ></textarea>
            {formErrors.address && (
              <p className="text-red-500 text-sm mt-2">{formErrors.address}</p>
            )}
            <div>
              <select
                className='text-black rounded-lg w-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-black border border-gray-300'
                value={catalogue}
                onChange={(e) => setCatalogue(e.target.value)}
              >
                {catalogues.map((item) => (
                  <option key={item.catalogue_id} value={item.title}>
                    {item.title}
                  </option>
                ))}
              </select>
              {formErrors.catalogue && (
                <p className="text-red-500 text-sm mt-2">{formErrors.catalogue}</p>
              )}
            </div>

            <div>
              <select
                className='text-black rounded-lg w-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-black border border-gray-300'
                value={productId} // set by item_id
                onChange={(e) => {
                  const selectedId = e.target.value;
                  const selectedProduct = products.find(item => item.item_id.toString() === selectedId);
                  if (selectedProduct) {
                    setProductId(selectedProduct.item_id);
                    setTitle(selectedProduct.title);
                  }
                }}
              >
                {products.map((item) => (
                  <option key={item.item_id} value={item.item_id}>
                    {item.title}
                  </option>
                ))}
              </select>
              {formErrors.title && (
                <p className="text-red-500 text-sm mt-2">{formErrors.title}</p>
              )}
            </div>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <div>
                <input
                  type="text"
                  name="phone"
                  placeholder="ফোন"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={`w-full text-black border ${formErrors.phone ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
                />
                {formErrors.phone && (
                  <p className="text-red-500 text-sm mt-2">{formErrors.phone}</p>
                )}
              </div>

              {/* Price input with error */}
              <div>
                <input
                  type="number"
                  name="price"
                  placeholder="দাম"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className={`w-full text-black border ${formErrors.price ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
                />
                {formErrors.price && (
                  <p className="text-red-500 text-sm mt-2">{formErrors.price}</p>
                )}
              </div>
            </div>


           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
           {/*     <div>
                <input
                  type="text"
                  name="date"
                  placeholder="তারিখ"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className={`w-full text-black border ${formErrors.date ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
                />
                {formErrors.date && (
                  <p className="text-red-500 text-sm mt-2">{formErrors.date}</p>
                )}
              </div> */}
            <div>
              <input
                type="date"
                name="date"
                placeholder="তারিখ"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`w-full text-black border ${formErrors.date ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
              />
              {formErrors.date && (
                <p className="text-red-500 text-sm mt-2">{formErrors.date}</p>
              )}
            </div>


            {/* Color input with error */}
            <div>
              <input
                type="text"
                name="color"
                placeholder="রঙ"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className={`w-full text-black border ${formErrors.color ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
              />
              {formErrors.color && (
                <p className="text-red-500 text-sm mt-2">{formErrors.color}</p>
              )}
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* discount input with error */}
          <div>
            <input
              type="text"
              name="size"
              placeholder="সাইজ"
              value={size}
              onChange={(e) => setSize(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 text-black"
            />
            {formErrors.size && (
              <p className="text-red-500 text-sm mt-2">{formErrors.size}</p>
            )}
          </div>

          {/* quantity input with error */}
          <div>
            <input
              type="number"
              name="quantity"
              placeholder="পরিমান"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className={`w-full text-black border ${formErrors.quantity ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
            />
            {formErrors.quantity && (
              <p className="text-red-500 text-sm mt-2">{formErrors.quantity}</p>
            )}
          </div>
        </div>
        <div className="text-center pt-2">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            সাবমিট
          </button>
        </div>
      </form>
    </div>
      </div >
    </div >
  );
};

export default NewOrderEntryModal;
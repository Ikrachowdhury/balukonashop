import { useEffect, useState } from "react";
import toast from "react-hot-toast";
// const projectPath = import.meta.env.VITE_BACKEND_URL;

const NewItemModal = ({ isOpen, onClose, selectedCatelogue, editingItem }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [extraDescription, setExtraDescription] = useState("");
  const [size, setSize] = useState("");
  const [price, setPrice] = useState("");
  const [color, setColor] = useState("");
  const [material, setMaterial] = useState("");
  const [discount, setDiscount] = useState("");
  const [quantity, setQuantity] = useState("");
  const [imagePreviews, setImagePreviews] = useState([]);
  const [videoPreviews, setVideoPreviews] = useState([]);
  const [formErrors, setFormErrors] = useState({ title: "", description: "", extraDescription: "", size: "", price: "", color: "", material: "", discount: "", quantity: "" });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (editingItem) {
      setTitle(editingItem.title);
      setDescription(editingItem.description);
      setExtraDescription(editingItem.extraDescription);
      setSize(editingItem.size);
      setPrice(editingItem.price);
      setColor(editingItem.color);
      setMaterial(editingItem.material);
      setDiscount(editingItem.discount);
      setQuantity(editingItem.quantity);
      setImagePreviews(
        editingItem.ItemImage.map((img) => ({
          id: img.img_path,
          url: `${import.meta.env.VITE_API_BASE_URL}/${img.img_path}`,
          file: null,
          existing: true,
        }))
      );
      setVideoPreviews(
        editingItem.ItemVideo.map((vid) => ({
          id: vid.video_path,
          url: `${import.meta.env.VITE_API_BASE_URL}/${vid.video_path}`,
          file: null,
          existing: true,
        }))
      );
    } else {
      setTitle("");
      setDescription("");
      setExtraDescription("");
      setSize("");
      setPrice("");
      setColor("");
      setMaterial("");
      setDiscount("");
      setQuantity("");
      setImagePreviews([]);
      setVideoPreviews([]);
    }
  }, [editingItem]);

  const handleCloseModal = () => {
    setTitle("");
    setDescription("");
    setExtraDescription("");
    setSize("");
    setPrice("");
    setColor("");
    setMaterial("");
    setQuantity("");
    setDiscount(0);
    setImagePreviews([]);
    setVideoPreviews([]);
    setFormErrors({});
    onClose();
  };

  const handleImageChange = (e) => {
    console.log("selectedCatelogue", selectedCatelogue)
    const files = Array.from(e.target.files);
    const previews = files.map((file) => ({
      id: URL.createObjectURL(file),
      file, existing: false,
    }));
    setImagePreviews((prev) => [...prev, ...previews]);
  };

  const removeImage = (id) => {
    setImagePreviews((prev) => prev.filter((img) => img.id !== id));
    URL.revokeObjectURL(id);
  };

  const handleVideoChange = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => ({
      id: URL.createObjectURL(file),
      file, existing: false,
    }));
    setVideoPreviews((prev) => [...prev, ...previews]);
  };

  const removeVideo = (id) => {
    setVideoPreviews((prev) => prev.filter((vid) => vid.id !== id));
    URL.revokeObjectURL(id);
  };

  const handleSubmit = async (e) => {
    console.log("submitting")

    e.preventDefault();
    const errors = { title: "", description: "", size: "", image: "", price: "", color: "", material: "", quantity: "", extraDescription: "", discount: "" };
    if (!title.trim()) errors.title = "টাইটেল অবশ্যই প্রদান করতে হবে";
    if (!description.trim()) errors.description = "বর্ণনা অবশ্যই প্রদান করতে হবে";
    if (!size.trim()) errors.size = "সাইজ অবশ্যই প্রদান করতে হবে";
    // if (!String(price).trim()) errors.price = "দাম অবশ্যই প্রদান করতে হবে";
    if (!String(price).trim()) {
      errors.price = "দাম অবশ্যই প্রদান করতে হবে";
    } else if (parseFloat(price) <= 0) {
      errors.price = "দাম অবশ্যই একটি পজিটিভ নাম্বার হতে হবে";
    }
    if (!String(quantity).trim()) {
      errors.quantity = "পরিমান অবশ্যই প্রদান করতে হবে";
    } else if (parseFloat(quantity) <= 0) {
      errors.quantity = "পরিমান অবশ্যই একটি পজিটিভ নাম্বার হতে হবে";
    }
    if (!String(discount).trim()) {
      errors.discount = "ডিসকাউন্ট অবশ্যই প্রদান করতে হবে";
    } else if (parseFloat(discount) <= 0) {
      errors.discount = "ডিসকাউন্ট অবশ্যই একটি পজিটিভ নাম্বার হতে হবে";
    }
    // if (!String(discount).trim()) errors.discount = "ডিসকাউন্ট অবশ্যই প্রদান করতে হবে";
    if (String(price).trim() && String(discount).trim()) {
      const priceValue = parseFloat(price);
      const discountValue = parseFloat(discount);

      if (discountValue <= priceValue) {
        errors.discount = "দাম, ডিসকাউন্ট থেকে বেশি হতে পারে না";
      }
    }


    if (!color.trim()) errors.color = "রঙ অবশ্যই প্রদান করতে হবে";
    if (!material.trim()) errors.material = "উপাদান অবশ্যই প্রদান করতে হবে";
    if (imagePreviews.length === 0) errors.image = "একটি ছবি আপলোড করুন";
    setFormErrors(errors);
    if (errors.title || errors.description || errors.size || errors.price || errors.color || errors.material || errors.quantity || errors.image) return;

    const form = e.target;
    const formData = new FormData(form);
    console.log("selectedCatelogue", selectedCatelogue)
    console.log("submitting")
    formData.append('catalogue', selectedCatelogue || editingItem.catalogue);
    formData.append('title', title);
    formData.append('description', description);
    formData.append('extraDescription', extraDescription);
    formData.append('size', size);
    formData.append('price', price);
    formData.append('color', color);
    formData.append('material', material);
    formData.append('subCatalogue', selectedCatelogue || editingItem.subCatalogue);
    formData.append('discount', discount);
    formData.append('quantity', quantity);

    // imagePreviews.forEach((img) => {
    //   if (!img.existing && img.file) {
    //     formData.append("images[]", img.file);
    //   }
    // });
    if (editingItem) {
      // For editing - send existing and new images separately
      imagePreviews.forEach((img) => {
        if (img.existing) {
          formData.append("existing_images[]", img.id);
        } else if (img.file) {
          formData.append("new_images[]", img.file);
        }
      });
    } else {
      // For new product - send all images as new
      imagePreviews.forEach((img) => {
        if (img.file) {
          formData.append("images[]", img.file); // Use same field name as backend expects
        }
      });
    }

    // videoPreviews.forEach((vid) => {
    //   if (!vid.existing && vid.file) {
    //     formData.append("videos[]", vid.file);
    //   }
    // });
    if (editingItem) {
      videoPreviews.forEach((vid) => {
        if (vid.existing) {
          formData.append("existing_videos[]", vid.id);
        } else if (vid.file) {
          formData.append("new_videos[]", vid.file);
        }
      });
    } else {
      videoPreviews.forEach((vid) => {
        if (vid.file) {
          formData.append("videos[]", vid.file);
        }
      });
    }

    console.log("FormData contents:");
    for (let [key, value] of formData.entries()) {
      console.log(key, value);
    }
    const endpoint = editingItem
      ? `/api/updateItem/${editingItem.item_id}`
      : `/api/newItems`;

    for (let [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
    }

    setIsLoading(true);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
          "X-Requested-With": "XMLHttpRequest",
        },
        credentials: "include",
      });

      const result = await response.json();
      setTitle("");
      setDescription("");
      setExtraDescription(""),
      setSize("");
      setPrice("");
      setColor("");
      setMaterial("");
      setQuantity("");
      setDiscount("");
      setImagePreviews([]);
      setVideoPreviews([]);
      setFormErrors({});
      onClose();
      if (result.success) {
        window.location.reload();
        toast.success(editingItem ? "পণ্য আপডেট হয়েছে" : "পণ্য যুক্ত হয়েছে");
        onClose();
      } else {
        toast.error("ব্যর্থ: " + result.message);
      }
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
          onClick={()=>{
            onClose,
            handleCloseModal()
          }}
          className="absolute top-4 right-4 text-gray-400 hover:text-red-600 text-2xl font-bold z-10"
        >
          &times;
        </button>

        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800 text-center">
             {editingItem ? "নতুন ইডিট করুন" : "নতুন পণ্য যুক্ত করুন"}
          </h2>
        </div>
        <div className="overflow-y-auto p-6 flex-1">
          <form className="space-y-5" onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="টাইটেল"
              className={`w-full text-black border ${formErrors.title ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
            />
            {formErrors.title && (
              <p className="text-red-500 text-sm mt-2">{formErrors.title}</p>
            )}
            <textarea
              name="description"
              rows="3"
              placeholder="বর্ণনা"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={`w-full text-black border ${formErrors.description ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
            ></textarea>
            {formErrors.description && (
              <p className="text-red-500 text-sm mt-1">{formErrors.description}</p>
            )}

            <textarea
              name="extraDescription"
              rows="3"
              placeholder="অতিরিক্ত তথ্য"
              value={extraDescription}
              onChange={(e) => setExtraDescription(e.target.value)}
              className={`w-full text-black border ${formErrors.extraDescription ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
            ></textarea>
            {formErrors.extraDescription && (
              <p className="text-red-500 text-sm mt-2">{formErrors.extraDescription}</p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Size input with error */}
              <div>
                <input
                  type="text"
                  name="size"
                  placeholder="সাইজ"
                  value={size}
                  onChange={(e) => setSize(e.target.value)}
                  className={`w-full text-black border ${formErrors.size ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
                />
                {formErrors.size && (
                  <p className="text-red-500 text-sm mt-2">{formErrors.size}</p>
                )}
              </div>

              {/* Price input with error */}
              <div>
                <input
                  type="number"
                  name="price"
                  min="1"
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
              {/* Material input with error */}
              <div>
                <input
                  type="text"
                  name="material"
                  placeholder="উপাদান"
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                  className={`w-full text-black border ${formErrors.material ? 'border-red-500' : 'border-gray-300'} rounded-lg p-3`}
                />
                {formErrors.material && (
                  <p className="text-red-500 text-sm mt-2">{formErrors.material}</p>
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
                  type="number"
                  name="discount"
                  min="2"
                  placeholder="ডিসকাউন্ট"
                  value={discount}
                  onChange={(e) => setDiscount(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg p-3 text-black"
                />
                {formErrors.discount && (
                  <p className="text-red-500 text-sm mt-2">{formErrors.discount}</p>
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

            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                ছবি আপলোড
              </label>

              <div className={`border-2 ${formErrors.image ? 'border-red-500' : 'border-blue-400'} border-dashed rounded-lg p-4 text-center bg-blue-50`}>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  id="image-upload"
                  onChange={handleImageChange}
                />
                <label
                  htmlFor="image-upload"
                  className="cursor-pointer text-blue-700 hover:underline"
                >
                  ছবি আপলোডের জন্য ক্লিক করুন
                </label>
                <p className="text-sm text-gray-500 mt-1">
                  ছবির সর্বোচ্চ সাইজ ৫ mb
                </p>
                {formErrors.image && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.image}</p>
                )}
              </div>

              {imagePreviews.length > 0 && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {imagePreviews.map((img) => (
                    <div
                      key={img.id}
                      className="relative border rounded-lg overflow-hidden shadow-sm"
                    >
                      <img
                        src={img.existing ? img.url : img.id}
                        alt="Preview"
                        className="object-cover object-top w-full h-32"
                      />
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        className="absolute top-1 right-1 bg-white text-red-600 rounded-full w-6 h-6 flex items-center justify-center shadow hover:bg-red-600 hover:text-white"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <label className="block text-gray-700 mb-2 font-medium">
                ভিডিও আপলোড
              </label>
              <div className="border-2 border-dashed border-blue-400 rounded-lg p-4 text-center bg-blue-50">
                <input
                  type="file"
                  accept="video/*"
                  name="video"
                  multiple
                  className="hidden"
                  id="video-upload"
                  onChange={handleVideoChange}
                />

                <label
                  htmlFor="video-upload"
                  className="cursor-pointer text-blue-700 hover:underline"
                >
                  ভিডিও আপলোডের জন্য ক্লিক করুন
                </label>
                <p className="text-sm text-gray-500 mt-1">
                  ভিডিও সর্বোচ্চ সাইজ ৫০০ mb
                </p>
              </div>
              {videoPreviews.length > 0 && (
                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                  {videoPreviews.map((vid) => (
                    <div
                      key={vid.id}
                      className="relative border rounded-lg overflow-hidden shadow-sm"
                    >
                      <video
                        src={vid.existing ? vid.url : vid.id}
                        controls
                        className="w-full h-32 object-cover cursor-pointer"
                      />
                      <button
                        type="button"
                        onClick={() => removeVideo(vid.id)}
                        className="absolute top-1 right-1 bg-white text-red-600 rounded-full w-6 h-6 flex items-center justify-center shadow hover:bg-red-600 hover:text-white"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="text-center pt-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
              >
                {editingItem ? "আপডেট করুন" : "সাবমিট"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default NewItemModal;
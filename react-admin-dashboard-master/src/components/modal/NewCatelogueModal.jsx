import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const CatelogueModal = ({ isOpen, onClose, editingCatalogue }) => {
    const [imagePreviews, setImagePreviews] = useState([]);
    const [title, setTitle] = useState("");
    const [formErrors, setFormErrors] = useState({ title: "", image: "" });
    const [isLoading, setIsLoading] = useState(false);
    const [existingImagePath, setExistingImagePath] = useState("");

    useEffect(() => {
        if (editingCatalogue) {
            setTitle(editingCatalogue.title || "");
            setExistingImagePath(editingCatalogue.image_path || "");
        } else {
            setTitle("");
            setExistingImagePath("");
            setImagePreviews([]);
        }
    }, [editingCatalogue]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errors = { title: "", image: "" };

        if (!title.trim()) errors.title = "টাইটেল অবশ্যই প্রদান করতে হবে";
        if (!editingCatalogue && imagePreviews.length === 0) errors.image = "একটি ছবি আপলোড করুন";

        setFormErrors(errors);
        if (errors.title || errors.image) return;
        setIsLoading(true);
        try {
            const formData = new FormData();
            formData.append('title', title);
            if (imagePreviews.length > 0) {
                formData.append("image", imagePreviews[0].file);
            }

            let url = `/api/catalogue`;
            let method = "POST";
            if (editingCatalogue) {
                url = `/api/catalogue/${editingCatalogue.catalogue_id}`;
                method = "POST";
                formData.append("_method", "PUT");
            }
            const response = await fetch(url, {
                method: method,
                body: formData,
                headers: {
                    Accept: "application/json",
                    "X-Requested-With": "XMLHttpRequest",
                },
                credentials: "include",
            });

            const data = await response.json();

            if (!response.ok) {
                toast.error(data.message);
                // throw new Error(data.message || `Server responded with ${response.status}`);
            }
            toast.success(editingCatalogue ? "ক্যাটালগ আপডেট হয়েছে!" : "ক্যাটালগ যুক্ত হয়েছে!");

            setTitle("");
            setImagePreviews([]);
            setFormErrors({ title: "", image: "" });
            window.location.reload();
            onClose();
        } catch (error) {
            console.error('❌ Upload error:', error);
            // toast.error("সমস্যা হয়েছে");
        } finally {
            setIsLoading(false);
        }
    };
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (imagePreviews.length > 0) {
            URL.revokeObjectURL(imagePreviews[0].id);
        }

        const preview = {
            id: URL.createObjectURL(file),
            file,
        };

        setImagePreviews([preview]);
        e.target.value = null;
    };


    const removeImage = (id) => {
        setImagePreviews((prev) => prev.filter((img) => img.id !== id));
        URL.revokeObjectURL(id);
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
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-red-600 text-2xl font-bold z-10"
                >
                    &times;
                </button>

                <div className="p-6 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-gray-800 text-center">
                        নতুন পণ্য যুক্ত করুন
                    </h2>
                </div>

                <div className="overflow-y-auto p-6 flex-1 ">
                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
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
                        </div>

                        <div>
                            <label className="block text-gray-700 mb-2 font-medium">
                                ছবি আপলোড
                            </label>

                            <div className={`border-2 ${formErrors.image ? 'border-red-500' : 'border-blue-400'} border-dashed rounded-lg p-4 text-center bg-blue-50`}>
                                <input
                                    type="file"
                                    accept="image/*"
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

                            {(imagePreviews.length > 0 || existingImagePath) && (
                                <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                    {imagePreviews.length > 0 ? (
                                        imagePreviews.map((img) => (
                                            <div key={img.id} className="relative border rounded-lg overflow-hidden shadow-sm">
                                                <img src={img.id} alt="Preview" className="object-cover w-full h-32" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeImage(img.id)}
                                                    className="absolute top-1 right-1 bg-white text-red-600 rounded-full w-6 h-6 flex items-center justify-center shadow hover:bg-red-600 hover:text-white"
                                                >
                                                    &times;
                                                </button>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="relative border rounded-lg overflow-hidden shadow-sm">
                                            <img
                                                src={`/${existingImagePath}`}
                                                alt="Existing"
                                                className="object-cover w-full h-32"
                                            />
                                        </div>
                                    )}
                                </div>
                            )}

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
            </div>
        </div>
    );
};

export default CatelogueModal;
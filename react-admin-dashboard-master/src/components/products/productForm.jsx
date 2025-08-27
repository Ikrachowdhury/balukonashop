
const productForm = () => {
    return (
        <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-3xl bg-white shadow-lg rounded-2xl p-8 space-y-6">
                <h2 className="text-2xl font-bold text-gray-800 text-center">Upload Product</h2>
                <form className="space-y-4" >
                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Title</label>
                        <input type="text" name="title" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Description</label>
                        <textarea name="description" rows="4" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" required></textarea>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Size</label>
                            <input type="text" name="size" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Price ($)</label>
                            <input type="number" name="price" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Material</label>
                            <input type="text" name="material" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Color</label>
                            <input type="text" name="color" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Discount (%)</label>
                        <input type="number" name="discount" className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500" />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Upload Images</label>
                        <input type="file" name="images" accept="image/*" multiple className="block w-full text-gray-700" />
                        <p className="text-sm text-gray-500 mt-1">You can upload multiple images.</p>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">Upload Video</label>
                        <input type="file" name="video" accept="video/*" className="block w-full text-gray-700" />
                        <p className="text-sm text-gray-500 mt-1">Upload a promotional video (optional).</p>
                    </div>

                    <div className="text-center">
                        <button type="submit" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition duration-300">
                            Submit Product
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default productForm;
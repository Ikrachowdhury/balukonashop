import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { motion } from "framer-motion";
import useCatalogueQuantities from "../hook/fetchCatalogueQuantities";
import { BsCartXFill } from "react-icons/bs";

// const productPerformanceData = [
// 	{ name: "শাল", স্টক: 1000, বিক্রি: 500, অবশিষ্ট: 500 },
// 	{ name: "নকশি কাথা", স্টক: 500, বিক্রি: 500, অবশিষ্ট: 0 },
// 	{ name: "মশারি", স্টক: 500, বিক্রি: 125, অবশিষ্ট: 375 },
// 	{ name: "বেডশীট", স্টক: 300, বিক্রি: 178, অবশিষ্ট: 122 },
// 	{ name: "শাড়ি", স্টক: 350, বিক্রি: 135, অবশিষ্ট: 265 },
// ];

const ProductPerformance = () => {
	const { catalogueQuantities, loading, error } = useCatalogueQuantities();
	return (
  <motion.div
    className="bg-gray-800 bg-opacity-50 backdrop-filter backdrop-blur-lg shadow-lg rounded-xl p-6 border border-gray-700"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 }}
  >
    <h2 className="text-xl font-semibold text-gray-100 mb-4">ক্যাটালগ ধারণা</h2>

    {loading && (
      <div className="flex justify-center items-center text-[#429B39] p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
      </div>
    )}

    {!loading && !error && (
      catalogueQuantities.length > 0 ? (
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={catalogueQuantities}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="name" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(31, 41, 55, 0.8)",
                  borderColor: "#4B5563",
                }}
                itemStyle={{ color: "#E5E7EB" }}
              />
              <Legend />
              <Bar dataKey="স্টক" fill="#8B5CF6" />
              <Bar dataKey="বিক্রি" fill="#10B981" />
              <Bar dataKey="অবশিষ্ট" fill="#F59E0B" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <motion.div
          className="text-center text-gray-300 py-10 border border-gray-700 rounded-xl bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg my-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <BsCartXFill className="mx-auto w-40 h-40 mb-5 opacity-60" />
          <h3 className="text-lg font-semibold mb-2 mt-5">
            কোনো তথ্য পাওয়া যায়নি
          </h3>
        </motion.div>
      )
    )}
  </motion.div>
);

};
export default ProductPerformance;

import { motion } from "framer-motion";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import useCatalogueQuantities from "../hook/fetchCatalogueQuantities";
import { BsCartXFill } from "react-icons/bs";

// const categoryData = [
// 	{ name: "শাল", value: 500 },
// 	{ name: "নকশি কাথা", value: 500 },
// 	{ name: "মশারি", value: 125 },
// 	{ name: "বেডশীট", value: 178 },
// 	{ name: "শাড়ি", value: 135 },
// ];

const COLORS = ["#6366F1", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B"];

const CategoryDistributionChart = () => {
  const { catalogueQuantities, loading, error } = useCatalogueQuantities();
const numericData = catalogueQuantities
  .map(item => ({
    ...item,
    "বিক্রি": Number(item["বিক্রি"]) || 0,
  }))
  .filter(item => item["বিক্রি"] > 0);  // filter out zero sales


  return (
  <motion.div
    className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3 }}
  >
    <h2 className="text-lg mb-4 text-gray-100 font-semibold">ক্যাটালগ ভিত্তিক বিক্রি</h2>

    {loading && (
      <div className="flex justify-center items-center text-[#429B39] p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
      </div>
    )}

    {/* Show chart or empty state */}
    {!loading && !error && (
      catalogueQuantities.length > 0 ? (
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={numericData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                fill="#8884d8"
                dataKey="বিক্রি"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {catalogueQuantities.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(31, 41, 55, 0.8)",
                  borderColor: "#4B5563",
                }}
                itemStyle={{ color: "#E5E7EB" }}
              />
              <Legend />
            </PieChart>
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

export default CategoryDistributionChart;

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { motion } from "framer-motion";

const salesData = [
	{ name: "জানুয়ারী", sales: 6100 },
	{ name: "ফেব্রুয়ারী", sales: 5900 },
	{ name: "মার্চ", sales: 6800 },
	{ name: "এপ্রিল", sales: 6300 },
	{ name: "মে", sales: 7100 },
	{ name: "জুন", sales: 7500 },
	{ name: "জুলাই", sales: 4200 },
	{ name: "আগষ্ট", sales: 3800 },
	{ name: "সেপ্টেম্বর", sales: 5100 },
	{ name: "অক্টোবর", sales: 4600 },
	{ name: "নভেম্বর", sales: 5400 },
	{ name: "ডিসেম্বর", sales: 7200 },
];

const SalesOverviewChart = () => {
	return (
		<motion.div
			className='bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700 lg:col-span-2'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.2 }}
		>
			{/* <h2 className='text-lg font-medium mb-4 text-gray-100'>বাৎসরিক হিসাব বিক্রির ধারণা</h2> */}
			<div className='flex justify-between items-center mb-6'>
				<h2 className='text-lg font-semibold mb-4 text-gray-100'>বাৎসরিক বিক্রির ধারনা</h2>
				<div>
					<select
						className='bg-gray-700 text-white rounded-md px-5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
						// value={selectedCatelogue}
						// onChange={(e) => handleMonthChange(e.target.value)}
					>
						<option>বিক্রি</option>
						<option>অর্ডার</option>
						<option>ক্যাটালগ</option>
					</select>
				</div>
			</div>

			<div className='h-80'>
				<ResponsiveContainer width={"100%"} height={"100%"}>
					<LineChart data={salesData}>
						<CartesianGrid strokeDasharray='3 3' stroke='#4B5563' />
						<XAxis dataKey={"name"} stroke='#9ca3af' />
						<YAxis stroke='#9ca3af' />
						<Tooltip
							contentStyle={{
								backgroundColor: "rgba(31, 41, 55, 0.8)",
								borderColor: "#4B5563",
							}}
							itemStyle={{ color: "#E5E7EB" }}
						/>
						<Line
							type='monotone'
							dataKey='sales'
							stroke='#6366F1'
							strokeWidth={3}
							dot={{ fill: "#6366F1", strokeWidth: 2, r: 6 }}
							activeDot={{ r: 8, strokeWidth: 2 }}
						/>
					</LineChart>
				</ResponsiveContainer>
			</div>
		</motion.div>
	);
};
export default SalesOverviewChart;

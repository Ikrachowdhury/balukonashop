import { motion } from "framer-motion";
import {
	BarChart,
	Bar,
	XAxis,
	YAxis,
	CartesianGrid,
	Tooltip,
	ResponsiveContainer,
	Legend,
	Cell,
} from "recharts";

const COLORS = ["#6366F1", "#8B5CF6", "#EC4899", "#10B981", "#F59E0B"];

const months = [
	"জানুয়ারী", "ফেব্রুয়ারী", "মার্চ", "এপ্রিল", "মে", "জুন",
	"জুলাই", "আগষ্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
];

const SalesChannelChart = ({ monthlyChartData, onMonthChange, onMonthlyTypeChange}) => {

	return (
		<motion.div
			className='bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 lg:col-span-2 border border-gray-700'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.4 }}
		>
			<div className='flex justify-between items-center mb-6'>
				<h2 className='text-lg font-semibold mb-4 text-gray-100'>মাসিক হিসাব বিক্রির ধারণা</h2>
				<div className="flex">
					<div className="mx-5">
					<select
						className='bg-gray-700 text-white rounded-md px-5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
						onChange={onMonthlyTypeChange}
					>
						<option>বিক্রি</option>
						<option>অর্ডার</option>
					</select>
				</div>
				<div>
					<select
						className='bg-gray-700 text-white rounded-md px-5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
						onChange={onMonthChange}
					>
						{months.map((month) => (
							<option key={month}>{month}</option>
						))}
					</select>
				</div>
				</div>

			</div>

			<div className='h-80'>
				<ResponsiveContainer>
					<BarChart data={monthlyChartData}>
						<CartesianGrid strokeDasharray='3 3' stroke='#4B5563' />
						<XAxis dataKey='name' stroke='#9CA3AF' />
						<YAxis stroke='#9CA3AF' />
						<Tooltip
							contentStyle={{
								backgroundColor: "rgba(31, 41, 55, 0.8)",
								borderColor: "#4B5563",
							}}
							itemStyle={{ color: "#E5E7EB" }}
						/>
						<Legend />
						<Bar dataKey={"sales"} fill='#8884d8'>
							{monthlyChartData.map((entry, index) => (
								<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
							))}
						</Bar>
					</BarChart>
				</ResponsiveContainer>
			</div>
		</motion.div>
	);
};

export default SalesChannelChart;

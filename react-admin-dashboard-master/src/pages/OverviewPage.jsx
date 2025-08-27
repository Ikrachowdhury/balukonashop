import { AlertTriangle, DollarSign, ShoppingBag, Clock4, Loader2, Pause, Truck, PackageCheck, CopyMinus, XOctagon } from "lucide-react";
import { motion } from "framer-motion";

import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";
import SalesOverviewChart from "../components/overview/SalesOverviewChart";
import CategoryDistributionChart from "../components/overview/CategoryDistributionChart";
import SalesChannelChart from "../components/overview/SalesChannelChart";
// import SalesTrendChart from "../components/products/SalesTrendChart";
import ProductPerformance from "../components/analytics/ProductPerformance";
import DailySalesTrend from "../components/sales/DailySalesTrend";
import { useStatusCounts } from "../components/hook/useStatusCounts";
import { useProductCounts } from "../components/hook/useProductCount";
import { useIncomeCounts } from "../components/hook/useIncomeCount";
import useWeeklySell from "../components/hook/useWeeklySell";
import useMonthlyData from "../components/hook/useMonthlyData";
import { useState } from "react";
import { BsCartXFill } from "react-icons/bs";

const banglaDays = ['শনিবার', 'রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্প্রতিবার', 'শুক্রবার'];
const OverviewPage = () => {
	const monthNames = [
		"january", "february", "march", "april", "may", "june",
		"july", "august", "september", "october", "november", "december"
	];

	const currentMonth = new Date().getMonth(); // 0-indexed
	const [selectedMonth, setSelectedMonth] = useState(monthNames[currentMonth]);
	const [selectedMonthlyType, setMonthlySelectedType] = useState("sell");
	const [type, setType] = useState("sell");
	const { statusCounts, loading, error } = useStatusCounts();
	const { productCounts, loading2, error2 } = useProductCounts();
	const { incomeCounts, loading3, error3 } = useIncomeCounts();
	const { salesData, loading4, error4 } = useWeeklySell(type);
	const { data, loading5, error5 } = useMonthlyData(selectedMonthlyType, selectedMonth);

	if (loading || loading2 || loading3 || loading4 || loading5) return (
		<div className="flex justify-center items-center text-white p-4">
			<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
		</div>
	);
	if (error || error2 || error3 || error4 || error5) return <div>সমস্যা হয়েছে: {error}</div>;
	if (!statusCounts || !productCounts || !salesData || !data) return (
		<motion.div
			className='text-center text-gray-300 py-10 border border-gray-700 rounded-xl bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg my-5'
			initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.3 }}
		>
			<BsCartXFill className="mx-auto w-40 h-40 mb-5 opacity-60 " />
			<h3 className="text-lg font-semibold mb-2 mt-5">কোনো ডাটা পাওয়া যায়নি</h3>
		</motion.div>
	);

	const chartData = salesData.map((item, index) => ({
		name: banglaDays[index],
		sales: item.total_price,
	}));

	// const monthlyChartData = data.map((item) => ({
	// 	name: item.name,
	// 	sales: item.total_price,
	// }));

	const handleTypeChange = (e) => {
		const value = e.target.value;

		if (value === "বিক্রি") setType("sell");
		else if (value === "অর্ডার") setType("order");
	};

	const handleMonthChange = (e) => {
		const value = e.target.value;
		if (value === "জানুয়ারী") setSelectedMonth("january");
		else if (value === "ফেব্রুয়ারী") setSelectedMonth("february");
		else if (value === "মার্চ") setSelectedMonth("march");
		else if (value === "এপ্রিল") setSelectedMonth("april");
		else if (value === "মে") setSelectedMonth("may");
		else if (value === "জুন") setSelectedMonth("june");
		else if (value === "জুলাই") setSelectedMonth("july");
		else if (value === "আগষ্ট") setSelectedMonth("august");
		else if (value === "সেপ্টেম্বর") setSelectedMonth("september");
		else if (value === "অক্টোবর") setSelectedMonth("october");
		else if (value === "নভেম্বর") setSelectedMonth("november");
		else if (value === "ডিসেম্বর") setSelectedMonth("december");
	};
	const handleMonthlyTypeChange = (e) => {
		const value = e.target.value;
		if (value === "বিক্রি") setMonthlySelectedType("sell");
		else if (value === "অর্ডার") setMonthlySelectedType("order");
	};
	return (
		<div className='flex-1 overflow-auto relative z-10 mb-5'>
			<Header title='Overview' />
			<main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
				<motion.div
					className='grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 mb-8'
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1 }}
				>
					{/* <StatCard name='মোট প্রোডাক্ট' icon={Package} value={productCounts.count} color='#6366F1' /> */}
					{/* <StatCard name='মোট বিক্রি' icon={TrendingUp} value={statusCounts.delivered} color='#10B981' /> */}
					<StatCard name='মোট অবশিষ্ট' icon={AlertTriangle} value={productCounts.count - statusCounts.delivered} color='#F59E0B' />
					<StatCard name='মোট টাকা' icon={DollarSign} value={incomeCounts.total_price} color='#EF4444' />
					<StatCard name='মোট অর্ডার' icon={ShoppingBag} value={statusCounts.total} color='#6366F1' />
					<StatCard name='পেন্ডিং অর্ডার' icon={Clock4} value={statusCounts.pending} color='#f59e0b' />
					<StatCard name='প্রসেসিং অর্ডার' icon={Loader2} value={statusCounts.processing} color='#3b82f6' />
					<StatCard name='হোল্ড অর্ডার' icon={Pause} value={statusCounts.hold} color='#64748b' />
					<StatCard name='পিকাপ অর্ডার' icon={Truck} value={statusCounts.pickup} color='#f97316' />
					<StatCard name='ডেলিভার্ড অর্ডার' icon={PackageCheck} value={statusCounts.delivered} color='#10b981' />
					<StatCard name='পারসিয়াল অর্ডার' icon={CopyMinus} value={statusCounts.partial} color='#84cc16' />
					<StatCard name='রিজেক্ট অর্ডার' icon={XOctagon} value={statusCounts.reject} color='#ef4444' />
				</motion.div>
				<div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
					<ProductPerformance />
					<CategoryDistributionChart />
					{/* <DailySalesTrend /> */}
					<DailySalesTrend data={chartData} onTypeChange={handleTypeChange} />
					{/* <SalesChannelChart /> */}
					<SalesChannelChart onMonthlyTypeChange={handleMonthlyTypeChange} onMonthChange={handleMonthChange} monthlyChartData={data} />
					<SalesOverviewChart />
					{/* <SalesTrendChart /> */}
				</div>
			</main>
		</div>
	);
};
export default OverviewPage;

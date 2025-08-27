import { motion } from "framer-motion";

import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";

import { DollarSign, AlertTriangle, Package, TrendingUp } from "lucide-react";
// import CategoryDistributionChart from "../components/overview/CategoryDistributionChart";
// import SalesTrendChart from "../components/products/SalesTrendChart";
// import ProductsTable from "../components/products/ProductsTable";
import ProductsTables from "../components/subCatelogue/ProductsTables";
import { useProductCounts } from "../components/hook/useProductCount";
import { useStatusCounts } from "../components/hook/useStatusCounts";
import { useIncomeCounts } from "../components/hook/useIncomeCount";

const ProductPage = () => {
	const { productCounts, loading2, error2 } = useProductCounts();
		const { statusCounts, loading, error } = useStatusCounts();
		const { incomeCounts, loading3, error3 } = useIncomeCounts();
		if (loading || loading2 || loading3) return (
		<div className="flex justify-center items-center text-white p-4">
			<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
		</div>
	);
		if (error || error2 || error3) return <div>সমস্যা হয়েছে: {error}</div>;
	return (
		<div className='flex-1 overflow-auto relative z-10'>
			<Header title='পণ্য তালিকা' />

			<main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
				{/* STATS */}
				<motion.div
					className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1 }}
				>
					<StatCard name='মোট প্রোডাক্ট' icon={Package} value={productCounts?.count ?? 0} color='#6366F1' />
					<StatCard name='মোট বিক্রি' icon={TrendingUp} value={statusCounts?.delivered ?? 0} color='#10B981' />
					<StatCard name='মোট অবশিষ্ট' icon={AlertTriangle} value={(productCounts?.count ?? 0) - (statusCounts?.delivered ?? 0)} color='#F59E0B' />
					<StatCard name='মোট ইনকাম' icon={DollarSign} value={incomeCounts?.total_price??0} color='#EF4444' />
				</motion.div>

				<ProductsTables />

				{/* CHARTS */}
				{/* <div className='grid grid-col-1 lg:grid-cols-2 gap-8'>
					<SalesTrendChart />
					<CategoryDistributionChart />
				</div> */}
			</main>
		</div>
	);
};
export default ProductPage;

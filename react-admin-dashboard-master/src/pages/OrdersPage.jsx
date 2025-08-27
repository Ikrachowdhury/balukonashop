import { CheckCircle, Clock, DollarSign, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";

import Header from "../components/common/Header";
import StatCard from "../components/common/StatCard";
// import DailyOrders from "../components/orders/DailyOrders";
// import OrderDistribution from "../components/orders/OrderDistribution";
import OrdersTable from "../components/orders/OrdersTable";
import { useOrdersByStatus } from "../components/hook/useOrdersByStatus ";

const orderStats = {
	totalOrders: "1,234",
	pendingOrders: "56",
	deliveredOrders: "1,178",
	totalRevenue: "$98,765",
};

const OrdersPage = () => {
	const { orders, loading, error } = useOrdersByStatus('new');
	return (
		<div className='flex-1 relative z-10 overflow-auto'>
			<Header title={"নতুন অর্ডার লিস্ট"} />

			<main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
				<motion.div
					className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 1 }}
				>
					<StatCard name='মোট অর্ডার' icon={ShoppingBag} value={orderStats.totalOrders} color='#6366F1' />
					<StatCard name='পেন্ডিং অর্ডার' icon={Clock} value={orderStats.pendingOrders} color='#F59E0B' />
					<StatCard name='ডেলিভার্ড অর্ডার' icon={CheckCircle} value={orderStats.deliveredOrders} color='#10B981'/>
					<StatCard name='মোট ইনকাম' icon={DollarSign} value={orderStats.totalRevenue} color='#EF4444' />
				</motion.div>

				<OrdersTable orders={orders} loading={loading} error={error} action1={'pending'} action2 = {'hold'} action3={'reject'} status={'new'}/>

				{/* <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8 mb-4'>
					<DailyOrders />
					<OrderDistribution />
				</div> */}
			</main>
		</div>
	);
};
export default OrdersPage;

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useEffect, useState } from "react";
import { BsCartXFill } from "react-icons/bs";
import { formatDate } from "../../utils/dateUtils";
import NewOrderEntryModal from "../modal/NewOrderEntryModal";
import OrderDetailsModal from "../modal/OrderDetailsModal";

const OrdersTable = ({ orders, loading, error, status }) => {
	const [searchTerm, setSearchTerm] = useState("");
	const [filteredOrders, setFilteredOrders] = useState(orders || []);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const handleOpenModal = () => setIsModalOpen(true);
	const handleCloseModal = () => setIsModalOpen(false);
	const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
	const [selectedOrderDetails, setSelectedOrderDetails] = useState(null);


	const handleRowClick = (order) => {
		setSelectedOrderDetails(order);
		setIsDetailsModalOpen(true);
	};

	useEffect(() => {
		setFilteredOrders(orders || []);
	}, [orders]);

	const handleSearch = (e) => {
		const term = e.target.value.toLowerCase();
		setSearchTerm(term);
		const filtered = orders.filter(
			(order) => order.phone.includes(term) || order.customer_name.toLowerCase().includes(term)
		);
		setFilteredOrders(filtered);
	};

	if (loading ) return (
		<div className="flex justify-center items-center text-[#0e0f0e] p-4">
			<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
		</div>
	)
	if (error ) return <p className="text-red-500">Error</p>;
	return (
		<>
			<NewOrderEntryModal isOpen={isModalOpen} onClose={() => { handleCloseModal(); }} />
			<motion.div
				className='bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700 my-5'
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.4 }}
			>
				
				<OrderDetailsModal
					isOpen={isDetailsModalOpen}
					onClose={() => setIsDetailsModalOpen(false)}
					order={selectedOrderDetails}
					status={status}
				/>
				<div className='flex justify-between items-center mb-6'>
					<h2 className='text-xl font-semibold text-gray-100'>অর্ডার লিস্ট</h2>
					{status === "pending" && (
						<button
							onClick={handleOpenModal}
							className="mx-5 bg-gray-600 text-white py-1 px-4 rounded-lg hover:bg-gray-700 transition"
						>
							+ অর্ডার
						</button>
					)}
					{orders.length > 0 && (
						<div className='relative'>
							<input
								type='text'
								placeholder='সার্চ করুন'
								className='bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
								value={searchTerm}
								onChange={handleSearch}
							/>
							<Search className='absolute left-3 top-2.5 text-gray-400' size={18} />
						</div>
					)}
				</div>
				{orders.length > 0 ? (
					<div className='overflow-x-auto'>
						<table className='min-w-full divide-y divide-gray-700'>
							<thead>
								<tr>
									<th className='px-6 py-3 text-left font-medium text-gray-400  text-sm'>নাম</th>
									<th className='px-6 py-3 text-left font-medium text-gray-400   text-sm'>ঠিকানা</th>
									<th className='px-6 py-3 text-center font-medium text-gray-400   text-sm'>মোবাইল</th>
									<th className='px-6 py-3 text-center font-medium text-gray-400  text-sm'>তারিখ</th>
								</tr>
							</thead>

							<tbody className='divide divide-gray-700'>
								{filteredOrders.map((order) => (
									<motion.tr
										key={order.id}
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										transition={{ duration: 0.3 }}
										onClick={() => handleRowClick(order)}
									>
										<td className='px-6 py-4 text-sm font-medium text-gray-100 break-words max-w-[150px]'>{order.customer_name}</td>
										<td className='px-6 py-4 text-sm font-medium text-gray-100 break-words max-w-[180px]'>{order.address}</td>
										<td className='px-6 py-4 text-sm font-medium text-gray-100 break-words max-w-[135px] text-center'>{order.phone}</td>
										<td className='px-6 py-4 text-sm font-medium text-gray-300 break-words max-w-[120px] text-center'> {formatDate(order.date)}</td>
									</motion.tr>
								))}
							</tbody>
						</table>
					</div>
				) : (
					<motion.div
						className='text-center text-gray-300 py-10 border border-gray-700 rounded-xl bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg my-5'
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.3 }}
					>
						<BsCartXFill className="mx-auto w-40 h-40 mb-5 opacity-60 " />
						<h3 className="text-lg font-semibold mb-2 mt-5">কোনো অর্ডার পাওয়া যায়নি</h3>
						<p className="text-sm text-gray-400">এই মুহূর্তে এই স্ট্যাটাসের জন্য কোনো অর্ডার নেই।</p>
					</motion.div>
				)}
			</motion.div>
		</>
	);
};
export default OrdersTable;
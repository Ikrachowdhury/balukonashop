import { motion } from "framer-motion";
import { Edit, Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import CatelogueModal from "../modal/NewCatelogueModal";
import toast from "react-hot-toast";
import ConfirmationModal from "../modal/ConfirmationModal";
import useCatalogueData from "../hook/useCatalogueData";
import { GiTravelDress } from "react-icons/gi";

const CatalogueTable = () => {
	const [searchTerm, setSearchTerm] = useState("");
	const [filteredProducts, setFilteredProducts] = useState([]);
	const [isModalOpen, setIsModalOpen] = useState(false);
	const [deleteModalOpen, setDeleteModalOpen] = useState(false);
	const [itemToDelete, setItemToDelete] = useState(null);
	const [isLoading, setIsLoading] = useState(false);
	const [editingCatalogue, setEditingCatalogue] = useState(null);
	const { catalogues, loadingCatalogue, errorCatalogue } = useCatalogueData();

	useEffect(() => {
		const filtered = catalogues.filter(product =>
			product.title.toLowerCase().includes(searchTerm.toLowerCase())
		);
		setFilteredProducts(filtered);
	}, [catalogues, searchTerm,]);

	const handleEditClick = (catalogue) => {
		setEditingCatalogue(catalogue);
		setIsModalOpen(true);
	};

	const handleOpenModal = () => setIsModalOpen(true);
	const handleCloseModal = () => {
		setIsModalOpen(false);
		setEditingCatalogue(null); // reset
	};
	const handleSearch = (e) => { setSearchTerm(e.target.value); };

	const handleDeleteClick = (itemId) => {
		setItemToDelete(itemId);
		setDeleteModalOpen(true);
	};

	const handleConfirmDelete = async () => {
		try {
			setIsLoading(true);
			const response = await fetch(`/api/delete-catalogue/${itemToDelete}`, {
				method: "DELETE",
				headers: {
					Accept: "application/json",
					"X-Requested-With": "XMLHttpRequest",
				},
				credentials: "include",
			});

			const result = await response.json();

			if (result.success) {
				toast.success("পণ্যটি সফলভাবে মুছে ফেলা হয়েছে");
				setFilteredProducts(prev => prev.filter(product => product.catalogue_id !== itemToDelete));
			} else {
				toast.error("পণ্য মুছতে ব্যর্থ: " + result.message);
			}
		} catch (err) {
			toast.error("সার্ভার সমস্যা: " + err.message);
		} finally {
			setDeleteModalOpen(false);
			setItemToDelete(null);
			setIsLoading(false)
		}
	};

	if (loadingCatalogue || isLoading) return (
		<div className="flex justify-center items-center text-[#429B39] p-4">
			<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
		</div>
	);
	if (errorCatalogue) return <div className="bg-[#111926] p-4 text-white">Error: {errorCatalogue}</div>;

	return (
		<>
			<CatelogueModal isOpen={isModalOpen} onClose={handleCloseModal} editingCatalogue={editingCatalogue} />
			<ConfirmationModal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} onConfirm={handleConfirmDelete} heading="আপনি কি এই ক্যাটালগটি মুছে ফেলতে চান?"/>
			<motion.div
				className='bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700 mb-8'
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.2 }}
			>
				<div className='flex justify-between items-center mb-6'>
					<div className="flex">
						<h2 className='text-lg font-semibold text-gray-100'>ক্যাটালগ লিস্ট</h2>
						<button
							onClick={handleOpenModal}
							className="mx-5 bg-gray-600 text-white py-1 px-4 rounded-lg hover:bg-gray-700 transition"
						>
							+ নতুন ক্যাটালগ
						</button>
					</div>
					<div className='relative'>
						<input
							type='text'
							placeholder='ক্যাটালগ সার্চ করুন'
							className='bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
							onChange={handleSearch}
							value={searchTerm}
						/>
						<Search className='absolute left-3 top-2.5 text-gray-400' size={18} />
					</div>
				</div>

				<div className='overflow-x-auto'>
					{filteredProducts.length > 0 ? (
						<table className='min-w-full divide-y divide-gray-700'>
							<thead>
								<tr>
									<th className='px-6 py-3 text-center font-medium text-gray-400 uppercase tracking-wider'>
										টাইটেল
									</th>
									<th className='px-6 py-3 text-center font-medium text-gray-400 uppercase tracking-wider'>
										স্টক
									</th>
									<th className='px-6 py-3 text-center font-medium text-gray-400 uppercase tracking-wider'>
										বিক্রি
									</th>
									<th className='px-6 py-3 text-center font-medium text-gray-400 uppercase tracking-wider'>
										অবশিষ্ট
									</th>
									<th className='px-6 py-3 text-center font-medium text-gray-400 uppercase tracking-wider'>
										ইনকাম
									</th>
									<th className='px-6 py-3 text-center font-medium text-gray-400 uppercase tracking-wider '>
										একশন
									</th>
								</tr>
							</thead>

							<tbody className='divide-y divide-gray-700'>
								{filteredProducts.map((product) => (
									<motion.tr
										key={product.id}
										initial={{ opacity: 0 }}
										animate={{ opacity: 1 }}
										transition={{ duration: 0.3 }}
									>
										<td className='px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-100 flex gap-2 items-center'>
											<img
												src={`${import.meta.env.VITE_API_BASE_URL}/${product.image_path}`}
												alt={product.title}
												className='h-8 w-8 rounded-md object-cover'
											/>
											{product.title}
										</td>
										<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center'>
											0
										</td>
										<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center'>0</td>
										<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center'>0</td>
										<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center'>0</td>
										<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center'>
											<button onClick={() => handleEditClick(product)} className='text-indigo-400 hover:text-indigo-300 mr-2'>
												<Edit size={18} />
											</button>
											<button onClick={() => handleDeleteClick(product.catalogue_id)} className='text-red-400 hover:text-red-300'>
												<Trash2 size={18} />
											</button>
										</td>
									</motion.tr>
								))}
							</tbody>
						</table>
					) : (
						!loadingCatalogue && (
							<div className="text-center py-10 text-gray-400">
								<GiTravelDress className="mx-auto w-16 h-16 mb-4 opacity-60" />
								<h3 className="text-lg font-semibold">কোনো পণ্য পাওয়া যায়নি</h3>
								<p className="text-sm mt-2">আপনার অনুসন্ধানের সাথে মিলে এমন কোনো পণ্য পাওয়া যায়নি</p>
							</div>
						)
					)}
				</div>
			</motion.div>
		</>
	);
};
export default CatalogueTable;

import Header from "../components/common/Header";
import { motion } from "framer-motion";
import {Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import ConfirmationModal from "../components/modal/ConfirmationModal";
import useBannerData from "../components/hook/useBannerData";
import { MdImageNotSupported } from "react-icons/md";
import BannerModal from "../components/modal/BannerModal";
const BannersPage = () => {
        const [searchTerm, setSearchTerm] = useState("");
        const [filteredProducts, setFilteredProducts] = useState([]);
        const [isModalOpen, setIsModalOpen] = useState(false);
        const [deleteModalOpen, setDeleteModalOpen] = useState(false);
        const [itemToDelete, setItemToDelete] = useState(null);
        const [isLoading, setIsLoading] = useState(false);
        // const [editingCatalogue, setEditingCatalogue] = useState(null);
        const { banner, loading } = useBannerData();
    
        useEffect(() => {
            const filtered = banner.filter(product =>
                product.title.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredProducts(filtered);
        }, [banner, searchTerm,]);
    
        // const handleEditClick = (catalogue) => {
        //     setEditingCatalogue(catalogue);
        //     setIsModalOpen(true);
        // };
    
        const handleOpenModal = () => setIsModalOpen(true);
        const handleCloseModal = () => {
            setIsModalOpen(false);
       
        };
        // const handleSearch = (e) => { setSearchTerm(e.target.value); };
    
        const handleDeleteClick = (itemId) => {
            setItemToDelete(itemId);
            setDeleteModalOpen(true);
        };
    
        const handleConfirmDelete = async () => {
            try {
                setIsLoading(true);
                const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/banner/${itemToDelete}`, {
                    method: "DELETE",
                    headers: {
                        Accept: "application/json",
                        "X-Requested-With": "XMLHttpRequest",
                    },
                    credentials: "include",
                });
    
                const result = await response.json();
    
                if (result.success) {
                    toast.success("ব্যানারটি সফলভাবে মুছে ফেলা হয়েছে");
                    setFilteredProducts(prev => prev.filter(product => product.banner_id !== itemToDelete));
                } else {
                    toast.error("ব্যানারটি মুছতে ব্যর্থ: " + result.message);
                }
            } catch (err) {
                toast.error("সার্ভার সমস্যা: " + err.message);
            } finally {
                setDeleteModalOpen(false);
                setItemToDelete(null);
                setIsLoading(false)
            }
        };
    
        if (loading || isLoading) return (
            <div className="flex justify-center items-center text-[#429B39] p-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
            </div>
        );
        // if (error) return <div className="bg-[#111926] p-4 text-white">Error: {error}</div>;
    // const { productCounts, loading, error } = useProductCounts();
    // if (loading ) return (
    //     <div className="flex justify-center items-center text-[#429B39] p-4">
    //         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
    //     </div>
    // );
    // if (error) return <div>সমস্যা হয়েছে: {error}</div>;
    return (
        <div className='flex-1 overflow-auto relative z-10'>
            <Header title='ব্যানার লিস্ট' />

            <main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
                <>
			<BannerModal isOpen={isModalOpen} onClose={handleCloseModal} />
			<ConfirmationModal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)} onConfirm={handleConfirmDelete} heading="আপনি কি এই ব্যানারটি মুছে ফেলতে চান?"/>
			<motion.div
				className='bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700 mb-8'
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.2 }}
			>
				<div className='flex justify-between items-center mb-6'>
					<div className="flex">
						<h2 className='text-lg font-semibold text-gray-100'>ব্যানার লিস্ট</h2>
						
					</div>
                    <button
							onClick={handleOpenModal}
							className="mx-5 bg-gray-600 text-white py-1 px-4 rounded-lg hover:bg-gray-700 transition"
						>
							+ নতুন ব্যানার
						</button>
					{/* <div className='relative'>
						<input
							type='text'
							placeholder='ব্যানার সার্চ করুন'
							className='bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500'
							onChange={handleSearch}
							value={searchTerm}
						/>
						<Search className='absolute left-3 top-2.5 text-gray-400' size={18} />
					</div> */}
				</div>

				<div className='overflow-x-auto'>
					{filteredProducts.length > 0 ? (
						<table className='min-w-full divide-y divide-gray-700'>
							<thead>
								<tr>
									<th className='px-6 py-3 text-center font-medium text-gray-400 uppercase tracking-wider'>
										ছবি
									</th>
									<th className='px-6 py-3 text-center font-medium text-gray-400 uppercase tracking-wider'>
										টাইটেল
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
										<td className='px-6 py-3 gap-2 flex justify-center items-center '>
											<img
												src={`${import.meta.env.VITE_API_BASE_URL}/${product.image_path}`}
												alt={product.title}
												className='h-12 w-12 rounded-md object-cover object-top text-center'
											/>
											
										</td>
										<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center'>
										{product.title}
										</td>
									
										<td className='px-6 py-4 whitespace-nowrap text-sm text-gray-300 text-center'>
											{/* <button onClick={() => handleEditClick(product)} className='text-indigo-400 hover:text-indigo-300 mr-2'>
												<Edit size={18} />
											</button> */}
											<button onClick={() => handleDeleteClick(product.banner_id)} className='text-red-400 hover:text-red-300'>
												<Trash2 size={18} />
											</button>
										</td>
									</motion.tr>
								))}
							</tbody>
						</table>
					) : (
						!loading&& (
							<div className="text-center py-10 text-gray-400">
								<MdImageNotSupported  className="mx-auto w-16 h-16 mb-4 opacity-60" />
								<h3 className="text-lg font-semibold">কোনো ব্যানারটি পাওয়া যায়নি</h3>
							</div>
						)
					)}
				</div>
			</motion.div>
		</>
                {/* CHARTS */}
            </main>
        </div>
    );
};
export default BannersPage;


import Header from "../components/common/Header";
import FlashSaleTable from "../components/table/flashSaleTable";

const FlashSale = () => {
	return (
		<div className='flex-1 overflow-auto relative z-10'>
			<Header title='ফ্ল্যাশ সেল' />
			<main className='max-w-7xl mx-auto py-6 px-4 lg:px-8'>
				<FlashSaleTable />
			</main>
		</div>
	);
};
export default FlashSale;

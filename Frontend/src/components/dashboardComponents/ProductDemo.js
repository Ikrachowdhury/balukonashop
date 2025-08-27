import { useEffect, useRef, useState } from 'react';
import { likeData } from 'data/youMayLikeData';
import QuickAddDrawer from 'components/quickAddDrawer';
import { Link } from 'react-router-dom';
import { HiShoppingCart } from 'react-icons/hi';
import useAllProductsData from 'hook/useAllProductsData';
import { GiTravelDress } from 'react-icons/gi';
import { TbCurrencyTaka } from 'react-icons/tb';

const ProductDemo = () => {
    const { allProducts, loading1, error } = useAllProductsData();
    const scrollRef = useRef(null);
    const [drawerOpen, setDrawerOpen] = useState(false);
    // const [productData, setProductData] = useState([]);

    // useEffect(() => {
    //     if (allProducts.length > 0) {
    //         setProductData([...allProducts, ...allProducts, ...allProducts]);
    //     }
    // }, [allProducts]);

    // useEffect(() => {
    //     const scrollContainer = scrollRef.current;
    //     if (!scrollContainer || productData.length === 0) return;

    //     const handleScroll = () => {
    //         const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
    //         const scrollRight = scrollWidth - clientWidth - scrollLeft;

    //         if (scrollRight < clientWidth * 0.25) {
    //             scrollContainer.scrollLeft = clientWidth * 0.5;
    //         }
    //         else if (scrollLeft < clientWidth * 0.25) {
    //             scrollContainer.scrollLeft = scrollWidth - clientWidth * 1.5;
    //         }
    //     };

    //     scrollContainer.addEventListener('scroll', handleScroll);
    //     return () => scrollContainer.removeEventListener('scroll', handleScroll);
    // }, [productData]);


    if (loading1) return (
        <div className="flex justify-center items-center text-[#429B39] p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
        </div>
    );
    // if (error) return <div className="bg-[#111926] p-4 text-white">Error: {error}</div>;
    if (!loading1 && allProducts.length === 0) {
        return (
            <div
                className='text-center text-[#429B39] py-10 my-5'
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
            >
                <GiTravelDress className="mx-auto w-40 h-40 mb-5 opacity-60 " />
                <h3 className="text-lg font-semibold mb-2 mt-5">কোনো পণ্য পাওয়া যায়নি</h3>
            </div>
        );
    }

    return (
        <div className="container mx-auto mt-5 my-8">
            <div className="relative mx-4">
                <div
                    ref={scrollRef}
                    className="flex overflow-x-auto space-x-1 snap-x snap-mandatory hide-scrollbar"
                    style={{
                        scrollbarWidth: 'none',
                        msOverflowStyle: 'none',
                        gap: '2px',
                    }}
                >
                    <style>{`
            .hide-scrollbar::-webkit-scrollbar { display: none; }
          `}</style>

                    {allProducts.map((item, index) => {
                        const isOutOfStock = item.quantity === 0;
                        return (
                            <div
                                key={`${item.id}-${index}`}
                                className={`relative flex-shrink-0 lg:w-[340px] md:w-[240px] w-[calc(50%-4px)] bg-white shadow-md rounded-[10px] overflow-hidden hover:shadow-xl transition-transform duration-200 flex flex-col ${isOutOfStock ? 'cursor-not-allowed opacity-40' : ''}`}
                            >
                                {isOutOfStock && (
                                    <div className="absolute inset-0 flex items-center justify-center z-20">
                                        <div className="bg-red-600 text-white text-2xl font-bold px-3 py-2 rounded-lg shadow-lg">
                                            Stock Out
                                        </div>
                                    </div>
                                )}

                                <Link to={`/details/${item.catalogue}/${item.item_id}`}>
                                    <div className="relative group md:m-3 m-3">
                                        <img
                                            src={`${process.env.REACT_APP_API_BASE_URL}/${item?.img_path?.[0]}`}
                                            alt={item?.title}
                                            className="transition-transform duration-1000 ease-in-out transform lg:h-[320px] h-[170px] w-full group-hover:scale-105 object-fit cursor-pointer rounded-[10px]"
                                        />
                                        {/* <div className="absolute top-2 left-2">
                                            <div className="relative w-12 h-5  md:h-8 flex items-center justify-center rounded-full bg-[#429B39] text-white  text-xs z-10">
                                                SALE
                                            </div>
                                        </div> */}
                                    </div>
                                </Link>

                                <div className="md:px-3 px-3 pb-2 flex flex-col flex-grow">
                                    {/* <div className="text-black hover:text-[#222836] hover:opacity-60 font-medium font-inter text-sm mb-1">
                                        {item?.title}
                                    </div> */}
                                    <div className="text-black hover:text-[#222836] hover:opacity-60 font-medium font-inter text-sm mb-1 whitespace-nowrap overflow-hidden">
                                        {item?.title}
                                    </div>
                                     <div className="text-[#222836] opacity-60 font-medium font-inter text-sm mb-1 whitespace-nowrap overflow-hidden">
                                        {item?.catalogue}
                                    </div>
                                    <div className="flex pt-1 pb-2">
                                        <div className="relative inline-flex items-center text-gray-400 text-sm mr-2">
                                            <span className="flex items-center ">
                                                <p>{item.discount}</p>
                                                <TbCurrencyTaka className="font-semibold" />
                                            </span>
                                            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-gray-400"></div>
                                        </div>
                                        <div className="flex text-[#429B39] items-center text-sm">
                                            <p className="font-bold">{item.flashPrice} </p>
                                            <TbCurrencyTaka className=" font-semibold" />
                                        </div>
                                    </div>

                                    {!isOutOfStock && (
                                        <div className="mt-auto"> {/* This pushes button to bottom */}
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setDrawerOpen(true);
                                                    const existingItems = JSON.parse(localStorage.getItem("quickAddItems")) || [];
                                                    const key = item.item_id || item.title;
                                                    const existingIndex = existingItems.findIndex(p => (p.item_id || p.title) === key);
  const colorArray = item.color.split(",").map(s => s.trim());
   const sizeArray = item.size.split(",").map(s => s.trim());
                                                    if (existingIndex !== -1) {
                                                        existingItems[existingIndex].quantity = (existingItems[existingIndex].quantity || 1) + 1;
                                                         existingItems[existingIndex].selectedColor = colorArray[0];
                                                          existingItems[existingIndex].selectedSize = sizeArray[0];
                                                    } else {
                                                        existingItems.push({ ...item, quantity: 1,selectedColor: colorArray[0] ,    selectedSize: sizeArray[0] });
                                                    }

                                                    localStorage.setItem("quickAddItems", JSON.stringify(existingItems));
                                                }}
                                                className="group w-full text-white mb-1 bg-[#429B39] hover:bg-[#213580] rounded-lg px-4 md:py-3 py-2 md:font-bold font-semibold flex justify-center items-center"
                                            >
                                                <span className="group-hover:hidden md:text-base text-sm">এড টু কার্ট</span>
                                                <HiShoppingCart className="hidden group-hover:block w-5 h-5" />
                                            </button>
                                        </div>
                                    )}
                                </div>
                            </div>

                        );
                    })}
                </div>
            </div>

            <QuickAddDrawer
                isOpen={drawerOpen}
                onClose={() => setDrawerOpen(false)}
            />
        </div>
    );
};

export default ProductDemo;
import { useEffect, useRef, useState } from 'react';
import QuickAddDrawer from 'components/quickAddDrawer';
import { Link } from 'react-router-dom';
import { HiShoppingCart } from 'react-icons/hi';
import { PiDotsSixBold } from "react-icons/pi";
import { TbCurrencyTaka } from 'react-icons/tb';

const CatalogueWiseData = ({ catalogueName, products }) => {
    const scrollRef = useRef(null);
    const [drawerOpen, setDrawerOpen] = useState(false);
    // const [cloneData, setCloneData] = useState([]);
    // const isScrolling = useRef(false);
    // const scrollRequest = useRef(null);

    // useEffect(() => {
    //     if (products.length > 0) {
    //         setCloneData([...products, ...products, ...products]);
    //     }
    // }, [products]);
    // console.log("clone",cloneData);
    // useEffect(() => {
    //     const scrollContainer = scrollRef.current;
    //     if (!scrollContainer || cloneData.length === 0) return;

    //     const containerWidth = scrollContainer.clientWidth;
    //     const itemWidth = 250 + 16;
    //     const middlePosition = Math.floor(cloneData.length / 3) * itemWidth;
    //     scrollContainer.scrollLeft = middlePosition;

    //     const handleScroll = () => {
    //         if (isScrolling.current) return;
    //         isScrolling.current = true;

    //         if (scrollRequest.current) {
    //             cancelAnimationFrame(scrollRequest.current);
    //         }

    //         scrollRequest.current = requestAnimationFrame(() => {
    //             const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
    //             const itemWidth = 250 + 16;
    //             const threshold = clientWidth;

    //             if (scrollLeft >= scrollWidth - clientWidth - threshold) {
    //                 const jumpPosition = scrollWidth / 3 - clientWidth;
    //                 scrollContainer.scrollLeft = jumpPosition;
    //             }
    //             else if (scrollLeft <= threshold) {
    //                 const jumpPosition = (scrollWidth / 3) * 2 - clientWidth;
    //                 scrollContainer.scrollLeft = jumpPosition;
    //             }

    //             isScrolling.current = false;
    //         });
    //     };

    //     scrollContainer.addEventListener('scroll', handleScroll, { passive: true });

    //     return () => {
    //         scrollContainer.removeEventListener('scroll', handleScroll);
    //         if (scrollRequest.current) {
    //             cancelAnimationFrame(scrollRequest.current);
    //         }
    //     };
    // }, [cloneData]);

    return (
        <div className="container mx-auto my-8">
            <Link to={`/category/${catalogueName.toLowerCase()}`}>
                <div className="flex justify-end mb-4 w-full md:w-auto">
                    <div className="bg-[#429B39] md:py-3 py-2 text-white rounded-md flex md:mr-4 w-screen md:w-auto md:mx-0 mx-4 justify-center">
                        <div className="flex items-center md:px-5 px-2 md:text-3xl text-lg">
                            <PiDotsSixBold />
                        </div>
                        <p className="pr-5 md:text-xl text-md">🎁 {catalogueName}</p>
                    </div>
                </div>
            </Link>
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
                    <style jsx>{`
            .hide-scrollbar::-webkit-scrollbar {
              display: none;
            }
          `}</style>
                    {products.map((item, index) => {
                        const isOutOfStock = item.quantity === 0;
                        const firstImage = item.img_path?.[0] || '';

                        return (
                            <div
                                key={`${item.item_id}-${index}`}
                                className={`relative flex flex-col  flex-shrink-0 lg:w-[340px] md:w-[240px] w-[calc(50%-4px)] bg-white shadow-md rounded-[10px] overflow-hidden hover:shadow-xl transition-transform duration-200 ${isOutOfStock ? 'cursor-not-allowed opacity-40' : ''
                                    }`}
                            >
                                {isOutOfStock && (
                                    <div className="absolute inset-0 flex items-center justify-center z-20">
                                        <div className="bg-red-600 text-white text-2xl font-bold px-3 py-2 rounded-lg shadow-lg">
                                            Stock Out
                                        </div>
                                    </div>
                                )}

                                <Link to={`/details/${item.catalogue}/${item.item_id}`}>
                                    <div className="relative group  md:m-3 m-2">
                                        <img
                                            src={`${process.env.REACT_APP_API_BASE_URL}/${firstImage}`}
                                            alt={item.title}
                                            className="transition-transform duration-1000 ease-in-out transform lg:h-[320px] h-[170px] w-full  group-hover:scale-105 object-fit cursor-pointer rounded-[10px]"
                                        />
                                        {/* {item.discount > 0 && (
                                            <div className="absolute top-2 left-2">
                                                <div className="relative w-16 h-7 md:h-8 flex items-center justify-center rounded-full bg-[#429B39] text-white font-bold md:text-sm text-xs z-10">
                                                    {item.discount}% OFF
                                                </div>
                                            </div>
                                        )} */}
                                    </div>
                                </Link>

                                <div className="md:px-3 px-2 pb-2 flex flex-col flex-grow">
                                    {/* <div className="text-black hover:text-[#222836] hover:opacity-60 font-medium font-inter text-sm mb-1">
                                        {item.title}
                                    </div> */}
                                    <div className="text-black hover:text-[#222836] hover:opacity-60 font-medium font-inter text-sm mb-1 whitespace-nowrap overflow-hidden">
                                        {item?.title}
                                    </div>

                                    {/* <div className="flex">
                                        {item.discount > 0 && (
                                            <div className="text-gray-400 lg:text-lg md:text-base text-md pr-2">
                                                <del>{item.price} TK</del>
                                            </div>
                                        )}
                                        <div className="font-semibold text-[#429B39] lg:text-lg md:text-base text-md mb-2">
                                            {item.discount > 0 
                                                ? Math.round(item.price * (1 - item.discount/100))
                                                : item.price
                                            } TK
                                        </div>
                                    </div> */}
                                    <div className="flex py-1">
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
                                        <div className="my-1 mt-auto">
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
                                                        existingItems.push({ ...item, quantity: 1, selectedColor: colorArray[0], selectedSize: sizeArray[0] });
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
        </div >
    );
};

export default CatalogueWiseData;
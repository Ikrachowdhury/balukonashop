import Navbar from '../assets/Navbar';
import 'flowbite';
import useFlashSaleData from "hook/useFlashSaleData";
import FooterSection from 'assets/Footer';
import { useEffect, useRef, useState } from 'react';
import useAllProductsData from 'hook/useAllProductsData';
import QuickAddDrawer from 'components/quickAddDrawer';
import { HiShoppingCart } from 'react-icons/hi';
import { Link } from 'react-router-dom';
import { GiTravelDress } from 'react-icons/gi';
import { TbCurrencyTaka } from 'react-icons/tb';

const HotOffer = () => {
    const tabs = ["আজকের সেরা ডিল বালুকণা শপে",];
    const { flashSaleData, loading, } = useFlashSaleData();
    const [timeLeft, setTimeLeft] = useState(0);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const { allProducts, loading1, error } = useAllProductsData();
    const [visibleCount, setVisibleCount] = useState(12);
    const loadMoreRef = useRef(null);
    const [isVisible, setIsVisible] = useState(true);
    const flashOfferProducts = allProducts.filter(item => item.flashOffer === 1);
    const productsToShow = flashOfferProducts.slice(0, visibleCount);
    const hasMore = visibleCount < allProducts.length;
    useEffect(() => {
        if (!hasMore) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting) {
                    setVisibleCount((prev) => Math.min(prev + 12, productsToShow.length));
                }
            },
            {
                rootMargin: "100px",
            }
        );

        const currentRef = loadMoreRef.current;
        if (currentRef) observer.observe(currentRef);

        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, [hasMore, productsToShow.length]);

    useEffect(() => {
        if (flashSaleData) {
            if (flashSaleData.available === false) {
                setIsVisible(false);
                return;
            }
            setIsVisible(true);
            setTimeLeft(Math.floor(flashSaleData.remaining_seconds));
        }
    }, [flashSaleData]);

    useEffect(() => {
        if (timeLeft <= 0) {
            setIsVisible(false);
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);


    const formatTime = (totalSeconds) => {
        totalSeconds = Math.max(0, Math.floor(totalSeconds));
        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return { days, hours, minutes, seconds };
    };

    const { days, hours, minutes, seconds } = formatTime(timeLeft || 0);
    if (loading1 || loading) return (
        <div className="flex justify-center items-center text-[#429B39] p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
        </div>
    );

    // if (error) return <div className="bg-[#111926] p-4 text-white">Error: {error}</div>;
    // if (!allProducts) return <div className=" p-4 text-black">No data available</div>;
    // if (!loading && productsToShow.length === 0) {
    //     return (

    //     );
    // }

    // if (!isVisible) return null;
    return (
        <div className='bg-gray-100'>
            <Navbar />
            <div className='bg-gray-100'>
                <div className="container mx-auto pt-5 my-5 ">
                    <h1 className='text-[#429B39] lg:text-[44px] text-2xl font-bold text-center md:my-5 my-3'>অবিশ্বাস্য মূল ছাড়!!</h1>
                    <div className=" mx-auto px-4 md:py-6 py-4">
                        <div className="flex space-x-6 border-b border-gray-200 justify-center mb-5">
                            {tabs.map(tab => (
                                <p
                                    key={tab}
                                    className="pb-2 px-4 font-semibold tracking-wide transition-all border-b-2 border-[#429B39] text-black md:text-base text-md">
                                    {tab}
                                </p>
                            ))}
                        </div>

                        <div className="container mx-auto my-5 pt-5">
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mx-1 md:mx-5">

                                <p className="w-[150px] md:w-[200px] lg:w-[250px] h-[80px] md:h-[100px] lg:h-[120px] px-3 py-3 text-center font-bold bg-white rounded text-lg md:text-2xl lg:text-3xl flex flex-col items-center justify-center">
                                    {days}<br />দিন
                                </p>
                                <p className="w-[150px] md:w-[200px] lg:w-[250px] h-[80px] md:h-[100px] lg:h-[120px] px-3 py-3 text-center font-bold bg-white rounded text-lg md:text-2xl lg:text-3xl flex flex-col items-center justify-center">
                                    {hours}<br />ঘন্টা
                                </p>
                                <p className="w-[150px] md:w-[200px] lg:w-[250px] h-[80px] md:h-[100px] lg:h-[120px] px-3 py-3 text-center font-bold bg-white rounded text-lg md:text-2xl lg:text-3xl flex flex-col items-center justify-center">
                                    {minutes}<br />মিনিট
                                </p>
                                <p className="w-[150px] md:w-[200px] lg:w-[250px] h-[80px] md:h-[100px] lg:h-[120px] px-3 py-3 text-center font-bold bg-white rounded text-lg md:text-2xl lg:text-3xl flex flex-col items-center justify-center">
                                    {seconds}<br />সেকেন্ড
                                </p>
                            </div>
                        </div>
                        {productsToShow.length === 0 ? (
                            <div
                                className='text-center text-[#429B39] py-10 my-5 '
                            >
                                <GiTravelDress className="mx-auto w-40 h-40 mb-5 opacity-60" />
                                <h3 className="text-lg font-semibold mb-2 mt-5">শীঘ্রই নতুন পণ্য যুক্ত করা হবে</h3>
                            </div>
                        ) : (
                            <div className="container mx-auto my-8">
                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 md:px-10">
                                    {productsToShow.map((item, index) => {
                                        const isOutOfStock = item.quantity === 0;
                                        return (
                                            <div
                                                key={`${item.item_id}-${index}`}
                                                className={`relative flex flex-col bg-white shadow-md rounded-[10px] overflow-hidden hover:shadow-xl transition-transform duration-200 ${isOutOfStock ? 'cursor-not-allowed opacity-40' : ''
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
                                                    <div className="relative group m-4">
                                                        <img
                                                            src={`${process.env.REACT_APP_API_BASE_URL}/${item?.img_path?.[0]}`}
                                                            alt={item?.title}
                                                            className="transition-transform duration-1000 ease-in-out transform h-[320px] w-full group-hover:scale-105 object-fit cursor-pointer rounded-[10px]"
                                                        />
                                                        <div className="absolute top-2 left-2">
                                                            <div className="relative w-16 h-8 flex items-center justify-center rounded-full bg-[#429B39] text-white font-bold text-sm z-10">
                                                                অফার
                                                            </div>
                                                        </div>
                                                    </div>
                                                </Link>
                                                <div className="md:px-3 px-2 pb-2 flex flex-col flex-grow">
                                                    {/* <div className="text-black hover:text-[#222836] hover:opacity-60 font-medium font-inter text-sm mb-1">
                                                        {item?.title}
                                                    </div> */}
                                                    <div className="text-black hover:text-[#222836] hover:opacity-60 font-medium font-inter text-sm mb-1 whitespace-nowrap overflow-hidden">
                                                        {item?.title}
                                                    </div>
                                                    <div className="truncate text-[#222836] opacity-60 font-medium font-inter lg:text-lg md:text-base text-md mb-1">
                                                        {item?.catalogue}
                                                    </div>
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
                                                                        existingItems.push({ ...item, quantity: 1,selectedColor: colorArray[0],    selectedSize: sizeArray[0]  });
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
                                {hasMore && (
                                    <div ref={loadMoreRef} className="h-16 mt-10 flex justify-center items-center">
                                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-[#429B39]"></div>
                                    </div>
                                )}
                            </div>
                        )}

                        <QuickAddDrawer
                            isOpen={drawerOpen}
                            onClose={() => setDrawerOpen(false)}
                        />
                    </div>
                </div>
            </div>
            <FooterSection />
        </div>
    )
}

export default HotOffer;
// import { useEffect, useRef, useState } from 'react';
// import { likeData } from 'data/youMayLikeData';
// import QuickAddDrawer from 'components/quickAddDrawer';
// import { Link } from 'react-router-dom';
// import { HiShoppingCart } from 'react-icons/hi';
// import { PiDotsSixBold } from "react-icons/pi";

// const Catalouge1 = () => {
//     const scrollRef = useRef(null);
//     const [drawerOpen, setDrawerOpen] = useState(false);
//     const [cloneData, setCloneData] = useState([]);
//     const isScrolling = useRef(false);
//     const scrollRequest = useRef(null);

//     useEffect(() => {
//         setCloneData([...likeData, ...likeData, ...likeData]);
//     }, []);

//     useEffect(() => {
//         const scrollContainer = scrollRef.current;
//         if (!scrollContainer || cloneData.length === 0) return;

//         const containerWidth = scrollContainer.clientWidth;
//         const itemWidth = 250 + 16;
//         const middlePosition = Math.floor(cloneData.length / 3) * itemWidth;
//         scrollContainer.scrollLeft = middlePosition;

//         const handleScroll = () => {
//             if (isScrolling.current) return;

//             isScrolling.current = true;

//             if (scrollRequest.current) {
//                 cancelAnimationFrame(scrollRequest.current);
//             }

//             scrollRequest.current = requestAnimationFrame(() => {
//                 const { scrollLeft, scrollWidth, clientWidth } = scrollContainer;
//                 const itemWidth = 250 + 16;
//                 const threshold = clientWidth;

//                 if (scrollLeft >= scrollWidth - clientWidth - threshold) {
//                     const jumpPosition = scrollWidth / 3 - clientWidth;
//                     scrollContainer.scrollLeft = jumpPosition;
//                 }
//                 else if (scrollLeft <= threshold) {
//                     const jumpPosition = (scrollWidth / 3) * 2 - clientWidth;
//                     scrollContainer.scrollLeft = jumpPosition;
//                 }

//                 isScrolling.current = false;
//             });
//         };

//         scrollContainer.addEventListener('scroll', handleScroll, { passive: true });

//         return () => {
//             scrollContainer.removeEventListener('scroll', handleScroll);
//             if (scrollRequest.current) {
//                 cancelAnimationFrame(scrollRequest.current);
//             }
//         };
//     }, [cloneData]);

//     return (
//         <div className="container mx-auto my-8">
//             <div className='flex justify-end mb-4 '>
//                 <div className='bg-[#429B39] md:py-3 py-2 text-white rounded-md flex mr-4' >
//                     <div className='flex items-center md:px-5 px-2 md:text-3xl text-lg'>
//                         <PiDotsSixBold />
//                     </div>
//                     <p className='pr-5 md:text-xl text-md'>🎁Co-Ords set</p>
//                 </div>
//             </div>
//             <div className="relative">
//                 <div
//                     ref={scrollRef}
//                     className="flex overflow-x-auto space-x-4 px-4 md:px-10 hide-scrollbar"
//                     style={{
//                         scrollBehavior: 'smooth',
//                         scrollbarWidth: 'none',
//                         msOverflowStyle: 'none',
//                     }}
//                 >
        //             <style jsx>{`
        //     .hide-scrollbar::-webkit-scrollbar {
        //       display: none;
        //     }
        //   `}</style>

//                     {cloneData.map((item, index) => {
//                         const isOutOfStock = item.stock === 0;
//                         return (
//                               <div
//                                 key={`${item.id}-${index}`}
//                                 className={`relative flex-shrink-0 lg:w-[380px] md:w-[280px] w-[200px] bg-white shadow-md rounded-[10px] overflow-hidden hover:shadow-xl transition-transform duration-200 ${isOutOfStock ? 'cursor-not-allowed opacity-40' : ''
//                                     }`}
//                             >
//                                 {isOutOfStock && (
//                                    <div className="absolute inset-0 flex items-center justify-center z-20">
//                                         <div className="bg-red-600 text-white text-2xl font-bold px-3 py-2 rounded-lg shadow-lg">
//                                             Stock Out
//                                         </div>
//                                     </div>
//                                 )}

//                                 <Link to="/details">
//                                     <div className="relative group m-4">
//                                         <img
//                                             src={item?.imgpath}
//                                             alt={item?.name}
//                                             className="transition-transform duration-1000 ease-in-out transform h-[320px] w-[345px] object-cover group-hover:scale-105 object-top cursor-pointer rounded-[10px]"
//                                         />
//                                         <div className="absolute top-2 left-2">
//                                             <div className="relative w-16 h-8 flex items-center justify-center rounded-full bg-[#429B39] text-white font-bold text-sm z-10">
//                                                 SALE
//                                             </div>
//                                         </div>
//                                     </div>
//                                 </Link>

//                                 <div className="px-3 pb-2">
//                                     <div className="truncate text-[#222836] opacity-60 font-medium font-inter lg:text-lg md:text-base text-md mb-1">
//                                         {item?.title}
//                                     </div>
//                                     <div className="flex py-1">
//                                         <div className=" text-gray-400  lg:text-lg md:text-base text-md  pr-2">
//                                             <del>{item?.price} TK</del>
//                                         </div>
//                                         <div className="font-semibold text-[#429B39]  lg:text-lg md:text-base text-md  mb-2">
//                                             {item?.price} TK
//                                         </div>
//                                     </div>

//                                     {!isOutOfStock && (
//                                         <div className="my-1">
//                                             <button
//                                                 type="button"
//                                                 onClick={(e) => {
//                                                     e.stopPropagation();
//                                                     setDrawerOpen(true);
//                                                 }}
//                                               className="group w-full text-white mb-3 bg-[#429B39] hover:bg-[#213580] rounded-lg px-4 md:py-3 py-1 md:font-bold font-semibold flex justify-center items-center"
//                                             >
//                                                     <span className="group-hover:hidden md:text-base text-sm">SELECT OPTIONS</span>
//                                                 <HiShoppingCart className="hidden group-hover:block w-5 h-5" />
//                                             </button>
//                                         </div>

//                                     )}
//                                 </div>
//                             </div>
//                         );
//                     })}
//                 </div>
//             </div>

//             <QuickAddDrawer
//                 isOpen={drawerOpen}
//                 onClose={() => setDrawerOpen(false)}
//             />
//         </div>
//     );
// };

// export default Catalouge1;

// components/AllCatalogues.js
import useGroupedCatalogueData from 'hook/useGroupedCatalogueData';
import CatalogueWiseData from './catelougeWiseData';

const Catalouge1 = () => {
  const { groupedData, loading, error } = useGroupedCatalogueData();

  if (loading) return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#429B39]"></div>
    </div>
  );

  if (error) return (
    <div className="text-center py-10 text-red-500">
      Error loading catalogues: {error}
    </div>
  );

  return (
    <div>
      {Object.entries(groupedData).map(([catalogueName, products]) => (
        <CatalogueWiseData 
          key={catalogueName}
          catalogueName={catalogueName}
          products={products}
        />
      ))}
    </div>
  );
};

export default Catalouge1;
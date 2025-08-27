import { useRef, } from 'react';
import { Link } from 'react-router-dom';

import useCatalogueData from 'hook/useCatalogueData';
import { FaShoppingCart } from 'react-icons/fa';
import { GiTravelDress } from 'react-icons/gi';

const Catalogue = () => {
  const scrollRef = useRef(null);

  const { catalogues, loadingCatalogue } = useCatalogueData();
  // const duplicatedItems = [...items, ...items];

  // useEffect(() => {
  //   const container = scrollRef.current;
  //   if (!container) return;

  //   const handleScroll = () => {
  //     const { scrollLeft, scrollWidth, clientWidth } = container;
  //     const scrollRight = scrollWidth - clientWidth - scrollLeft;

  //     if (scrollRight < clientWidth * 0.25) {
  //       container.scrollLeft = clientWidth * 0.5;
  //     } 
  //     else if (scrollLeft < clientWidth * 0.25) {
  //       container.scrollLeft = scrollWidth - clientWidth * 1.5;
  //     }
  //   };

  //   container.addEventListener('scroll', handleScroll);
  //   return () => container.removeEventListener('scroll', handleScroll);
  // }, []);

  if (loadingCatalogue) return (
    <div className="flex justify-center items-center h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#429B39]"></div>
    </div>
  );

     if (!loadingCatalogue && catalogues.length === 0) {
          return (
              <div
                  className='text-center text-[#429B39] py-10 my-5'
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
              >
                  <GiTravelDress className="mx-auto w-40 h-40 mb-5 opacity-60 " />
                  <h3 className="text-lg font-semibold mb-2 mt-5">কোনো ক্যাটাগরি  নেই</h3>
              </div>
          );
      }

  return (
    <div className="container mx-auto">
      <div className="flex items-center border-b border-gray-200 w-full px-4 md:mt-0 mt-3">
        <div className="flex items-center space-x-2 relative pb-2">
          <FaShoppingCart className="text-xl text-black" />
          <span className="text-lg font-semibold text-black">ক্যাটাগরি</span>

          {/* Active underline */}
          <div className="absolute -bottom-0.5 left-0 w-full h-[2px] bg-green-600 rounded-full"></div>
        </div>
      </div>

      <div className="relative mx-4">
        <div
          ref={scrollRef}
          className="flex overflow-x-auto snap-x snap-mandatory  hide-scrollbar "
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',

          }}
        >
          <style>{`
            .hide-scrollbar::-webkit-scrollbar { display: none; }
          `}</style>

          {catalogues.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex-shrink-0 xl:w-[250px] md:w-[160px] w-[120px] snap-center "
            >
              <div className="rounded-[10px] overflow-hidden">
                <Link to={`/category/${item.title.toLowerCase()}`}>
                  <div className="md:mx-4 my-4 mx-1 bg-white shadow-sm hover:shadow-xl transition-transform rounded-[10px]">
                    <img
                      src={`${process.env.REACT_APP_API_BASE_URL}/${item.image_path}`}
                      alt={item.title}
                      className="lg:w-[220px] w-[150px] lg:h-[180px] md:w-[180px] md:h-[130px] h-[100px] object-fit rounded-[10px] duration-200 scale-80 hover:scale-[0.95]"
                    />
                  </div>
                </Link>
                <div className=" pb-2">
                  <h3 className="text-center text-[#222836] font-medium lg:text-base md:text-sm text-xs">
                    {item.title}
                  </h3>
                  <p className="font-bold text-center text-gray-600  lg:text-base md:text-sm text-xs">{item.total_products} Products</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Catalogue;


// import {  useState } from 'react';
// import { Link } from 'react-router-dom';
// import img1 from "../../images/1.png";
// import img2 from "../../images/2.png";
// import img3 from "../../images/3.png";
// import img4 from "../../images/4.png";
// import img5 from "../../images/5.png";
// import img6 from "../../images/6.png";

// const Catalogue = () => {
//   const [items] = useState([
//     { id: 1, title: "আবায়া", count: 14, img: img1 },
//     { id: 2, title: "অ্যাক্সেসরিজ", count: 1, img: img2 },
//     { id: 3, title: "PARTY DRESS", count: 4, img: img3 },
//     { id: 4, title: "CO-ORDS SET", count: 7, img: img4 },
//     { id: 5, title: "ওড়না", count: 13, img: img5 },
//     { id: 6, title: "ওয়ান পিস", count: 4, img: img6 },
//   ]);

//   return (
//     <div className="container mx-auto lg:my-[80px] md:my-[60px] my-[40px] px-4">
//       <div className="grid lg:grid-cols-6 md:grid-cols-4 grid-cols-4 gap-4">
//         {items.map((item) => (
//           <div
//             key={item.id}
//             className="flex flex-col items-center"
//           >
//             <div className="w-full rounded-[10px] overflow-hidden">
//               <Link to="/category">
//                 <div className="bg-white shadow-sm hover:shadow-xl transition-shadow duration-300">
//                   <img
//                     src={item.img}
//                     alt={item.title}
//                     className="w-full h-auto object-cover rounded-[10px] transition-transform duration-300 hover:scale-105"
//                   />
//                 </div>
//               </Link>
//               <div className="py-2">
//                 <h3 className="text-center text-[#222836] font-medium lg:text-base md:text-sm text-xs">
//                   {item.title}
//                 </h3>
//                 <p className="font-bold text-center text-gray-600 lg:text-base md:text-sm text-xs">
//                   {item.count} Products
//                 </p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Catalogue;
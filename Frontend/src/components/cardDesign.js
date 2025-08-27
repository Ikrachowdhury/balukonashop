import { Link } from 'react-router-dom'
import QuickAddDrawer from './quickAddDrawer'
import { useState } from 'react';
import { HiShoppingCart } from 'react-icons/hi';
import { GiTravelDress } from 'react-icons/gi';
import { TbCurrencyTaka } from 'react-icons/tb';

const CardDesign = ({ likeData, loading, error }) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  if (loading) return (
    <div className="flex justify-center items-center text-[#429B39] p-4">
      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
    </div>
  );
  // if (error) return <div className="bg-[#111926] p-4 text-white">Error: {error}</div>;
  if (!loading && likeData.length === 0) {
    return (
      <div
        className='text-center text-[#1b3518] py-10 my-5'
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
    <div className='container mx-auto mb-8 px-4 sm:px-6 md:px-10'>
      <div>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {likeData?.length ? (
            likeData.map((item, index) => {
              const isOutOfStock = item.stock === 0;
              return (
                <div
                  key={index}
                  className={`relative flex flex-col bg-white  rounded-[10px] overflow-hidden shadow-md hover:shadow-xl transition-transform duration-200 ${isOutOfStock ? 'cursor-not-allowed opacity-40' : ''}`}
                >
                  {isOutOfStock && (
                    <div className="absolute inset-0 flex items-center justify-center z-20">
                      <div className="bg-red-600 text-white text-sm sm:text-xl font-bold px-3 py-2 rounded-lg shadow-lg">
                        Stock Out
                      </div>
                    </div>
                  )}

                  <a href={`/details/${item.catalogue}/${item.item_id}`}>
                    <div className="relative group">
                      <img
                        src={`${process.env.REACT_APP_API_BASE_URL}/${item?.img_path?.[0]}`}
                        alt={item?.name}
                        className="transition-transform duration-1000 ease-in-out transform  lg:h-[320px] h-[170px] w-full  group-hover:scale-105 object-fit cursor-pointer rounded-t-[10px]"
                      />
                    </div>
                  </a>

                  <div className="md:px-3 px-2 pb-2 pt-3 flex flex-col flex-grow">
                    {/* <div className="text-black hover:text-[#222836] hover:opacity-60 font-medium font-inter text-sm mb-1">
                      {item?.title}
                    </div> */}
                    <div className="text-black hover:text-[#222836] hover:opacity-60 font-medium font-inter text-sm mb-1 whitespace-nowrap overflow-hidden">
                      {item?.title}
                    </div>

                    {/* <div className="flex items-center mb-2">
                      <div className="text-gray-400 text-xs sm:text-sm md:text-base pr-2">
                        <del>{item?.discount} TK</del>
                      </div>
                      <div className="font-semibold text-[#429B39] text-xs sm:text-sm md:text-base">
                        {item?.flashPrice} TK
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
                      <div className=' mt-auto'>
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
                          className="group w-full text-white mb-1 bg-[#429B39] hover:bg-[#213580] rounded-lg px-4 py-2 font-semibold flex justify-center items-center text-xs sm:text-sm"
                        >
                          <span className="group-hover:hidden">এড টু কার্ট</span>
                          <HiShoppingCart className="hidden group-hover:block w-5 h-5" />
                        </button>
                      </div>
                    )}
                    <QuickAddDrawer isOpen={drawerOpen} onClose={() => setDrawerOpen(false)} />
                  </div>
                </div>
              );
            })
          ) : (
            <div className='text-center text-[#429B39] py-10 my-5 col-span-full'>
              <GiTravelDress className="mx-auto w-32 h-32 sm:w-40 sm:h-40 mb-5 opacity-60" />
              <h3 className="text-base sm:text-lg font-semibold mb-2 mt-5">কোনো পণ্য পাওয়া যায়নি</h3>
            </div>
          )}
        </div>
      </div>
    </div>

  )
}

export default CardDesign
import useCatalogueData from 'hook/useCatalogueData';
import React, { useEffect, useRef, useState } from 'react'
import { BsFilterRight } from 'react-icons/bs';
import noUiSlider from 'nouislider';
import 'nouislider/dist/nouislider.css';
import useProductsByCatalogue from 'hook/useProductsByCatalogue';
import { useNavigate } from 'react-router-dom';

const FilterBy = ({ onFilterChange, defaultCatalogueName }) => {
  const navigate = useNavigate();
  const [isCanvasOpen, setIsCanvasOpen] = useState(false);
  const openOffCanvas = () => setIsCanvasOpen(true);
  const closeOffCanvas = () => setIsCanvasOpen(false);
  const { catalogues } = useCatalogueData();
  // const sliderRef = useRef(null);
  // const sliderInstance = useRef(null);
  // const [values, setValues] = useState(['250', '750']);
  const [selectedCatalogueItems, setSelectedCatalogueItems] = useState([]);
  const selectedCatalogueName = selectedCatalogueItems[0]?.title || null;
  const { products, loading, error } = useProductsByCatalogue(selectedCatalogueName);

  useEffect(() => {
    if (!defaultCatalogueName || catalogues.length === 0) return;

    if (defaultCatalogueName.toLowerCase() === 'all') {
      setSelectedCatalogueItems([{ catalogue_id: 0, title: 'all' }]);
    } else {
      const matched = catalogues.find(
        (item) => item.title.toLowerCase() === defaultCatalogueName.toLowerCase()
      );
      if (matched) {
        setSelectedCatalogueItems([matched]);
      }
    }
  }, [defaultCatalogueName, catalogues]);

  useEffect(() => {
    onFilterChange({ products, loading, error });
  }, [products, loading, error, onFilterChange]);

  const handleCatalogueChange = (item) => {
    if (item.catalogue_id === 0) {
      setSelectedCatalogueItems([{ catalogue_id: 0, title: 'all' }]);
      navigate('/category/all');
    } else {
      setSelectedCatalogueItems([item]);
      navigate(`/category/${item.title.toLowerCase()}`);
    }
  };

  // useEffect(() => {
  //   if (!sliderRef.current || sliderInstance.current) return;

  // sliderInstance.current = noUiSlider.create(sliderRef.current, {
  //   start: [250, 10000],
  //   connect: true,
  //   range: {
  //     min: 250,
  //     max: 10000,
  //   },
  //   step: 10,
  //   format: {
  //     to: (value) => Math.round(value),
  //     from: (value) => Number(value),
  //   },
  // });

  // sliderInstance.current.on('update', (values) => {
  //   setValues(values);
  // });

  //   return () => {
  //     if (sliderInstance.current) {
  //       sliderInstance.current.destroy();
  //       sliderInstance.current = null;
  //     }
  //   };
  // }, []);

  return (
    <div>
      <div
        className="flex text-xl text-gray-800 cursor-pointer items-center"
        onClick={openOffCanvas}
      >
        <div className="flex items-center mx-2">
          <BsFilterRight />
        </div>
        <p className="font-medium mx-1 md:text-base text-sm">
          Catalogue / {selectedCatalogueItems[0]?.title || 'All'}
        </p>
      </div>

      {isCanvasOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-40"
          onClick={closeOffCanvas}
        ></div>
      )}

      <div
        className={`fixed top-0 left-0 h-screen w-72 bg-white shadow-lg z-50 transform transition-transform duration-300 ${isCanvasOpen ? "translate-x-0" : "-translate-x-full"
          }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-300 bg-[#429B39] text-white">
          <h2 className="text-lg font-bold  uppercase">ফিল্টার</h2>
          <button onClick={closeOffCanvas} className=" text-2xl hover:text-red-500">
            ✖
          </button>
        </div>

        <div className="overflow-y-auto h-[calc(100vh-64px)] p-4">
          {/* <div className="mb-6">

            <h3 className="text-md font-semibold mb-2 border-b-2 border-black w-fit">দাম</h3>
            <div className="w-full max-w-md mx-auto">
              <label className="sr-only mb-5">Price range</label>

              <div
                ref={sliderRef}
                className="px-4"
                css={{
                  "&.noUi-target": {
                    height: "4px",
                    backgroundColor: "#e5e7eb",
                    borderRadius: "0",
                    border: "none",
                  },
                  "& .noUi-base": {
                    height: "100%",
                  },
                  "& .noUi-connects": {
                    height: "100%",
                  },
                  "& .noUi-connect": {
                    backgroundColor: "#429B39",
                  },
                  "& .noUi-handle": {
                    width: "4px !important",
                    height: "10px !important",
                    top: "50% !important",
                    transform: "translateY(-50%) !important",
                    backgroundColor: "#429B39",
                    border: "none !important",
                    borderRadius: "1px !important",
                    boxShadow: "none !important",
                    cursor: "pointer !important",
                  },
                  "& .noUi-handle:before, & .noUi-handle:after": {
                    display: "none !important",
                  },
                  "& .noUi-touch-area": {
                    width: "100%",
                    height: "100%",
                  },
                }}
              />

            </div>
            <div className='flex items-center justify-between my-4'>
              <p className="text-sm text-gray-700">
                Price: <span className="font-bold">TK {values[0]} — TK {values[1]}</span>
              </p>
              <button className="px-2 py-1 border rounded-md text-white text-sm bg-[#429B39]">
                FILTER
              </button>
            </div>
          </div> */}

          <div>
            <h3 className="text-md font-semibold mb-2 border-b-2 border-black w-fit">ক্যাটালগ</h3>
            <div className="relative mt-4">
              <div className="space-y-2">
                {[{ catalogue_id: 0, title: "All" }, ...catalogues].map((item) => {

                  const isChecked =
                    (item.catalogue_id === 0 && selectedCatalogueItems.length === 0) ||
                    selectedCatalogueItems.some((selected) => selected.catalogue_id === item.catalogue_id);

                  return (
                    <div key={item.catalogue_id} className="flex items-center">
                      <input
                        type="radio"
                        name="catalogue-items"
                        id={`item-${item.catalogue_id}`}
                        checked={isChecked}
                        onChange={() => handleCatalogueChange(item)}
                        className={`h-4 w-4 rounded-full border-gray-300 text-[#429B39] focus:ring-[#429B39] cursor-pointer md:text-base text-sm`}
                      />
                      <label
                        htmlFor={`item-${item.catalogue_id}`}
                        className="ml-2 cursor-pointer"
                      >
                        {item.title}
                      </label>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FilterBy;
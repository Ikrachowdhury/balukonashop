import FooterSection from "assets/Footer";
import Navbar from "assets/Navbar";
// import CustomerReview from "components/customerReview";
// import Catelouge from "components/dashboardComponents/catelouge";
// import YouMayLike from "components/YouMayLike";
import { useEffect, useState } from "react";
// import { FaCircleMinus } from "react-icons/fa6";
// import { IoIosAddCircle } from "react-icons/io";
import { TbCurrencyTaka } from "react-icons/tb";
import LeftArrow from "svgs/leftArrow";
import RightArrow from "svgs/rightArrow";
import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp, FaShoppingCart } from 'react-icons/fa';
import { AiFillTikTok } from "react-icons/ai";
import { FaHeadphones } from "react-icons/fa6";
// import { FaStar } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import useProductDetailsData from "hook/useProductDetailsData";
import QuickAddDrawer from "components/quickAddDrawer";
import useFooterData from "hook/useFooterData";
import { Helmet } from "react-helmet";
import useProductsByCatalogue from "hook/useProductsByCatalogue";
import CardDesign from "components/cardDesign";

const ProductDetails = () => {
    const { category, id } = useParams();
    console.log("Category:", category);
    console.log("ID:", id);
    const { products, loading, error } = useProductsByCatalogue(category);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [startIndex, setStartIndex] = useState(0);
    const visibleThumbnails = 3;
    const [totalRating, setTotalRating] = useState(4);
    const filledStars = Math.floor(totalRating);
    const percentageFill = (totalRating - filledStars) * 100;
    const remainingStars = 5 - filledStars - (percentageFill > 0 ? 1 : 0);
    const [sizes, setSizes] = useState([]);
    const [selectedSize, setSelectedSize] = useState("");
    const [colors, setColors] = useState([]);
    const [selectedColor, setSelectedColor] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [drawerOpen, setDrawerOpen] = useState(false);
    // const sizes = ["LG", "XL", "XXL", "হিজাব"];
    // const colors = ["Brown", "Black-Golden", "Black-Misty", "Light Green", "Purple"];
    const tabs = ["DESCRIPTION",];
    const { footerData, loadingFooter } = useFooterData();
    // const tabs = ["DESCRIPTION", "ADDITIONAL INFORMATION", "REVIEWS", "SHIPPING & DELIVERY"];
    const [activeTab, setActiveTab] = useState(tabs[0]);
    // const [rating, setRating] = useState(0);
    // const [hoverRating, setHoverRating] = useState(null);
    const { detailsData, loadingDetails, errorFooter } = useProductDetailsData(id);
    const navigate = useNavigate();


    //     const whatsappMessage = `
    // *${detailsData.title}*

    // Price: ${detailsData.price}৳

    // ${window.location.href}

    // Thank You!
    // `;
    useEffect(() => {
        if (detailsData?.size) {
            const sizeArray = detailsData.size.split(",").map(s => s.trim());
            setSizes(sizeArray);
            setSelectedSize(sizeArray[0]);
        }
        if (detailsData?.color) {
            const colorArray = detailsData.color.split(",").map(s => s.trim());
            setColors(colorArray);
            setSelectedColor(colorArray[0]);
        }
    }, [detailsData]);


    const handleThumbnailClick = (index) => {
        setSelectedIndex(index);
    };

    const handleNext = () => {
        if (startIndex + visibleThumbnails < media.length) {
            setStartIndex(startIndex + 1);
        }
    };

    const handlePrev = () => {
        if (startIndex > 0) {
            setStartIndex(startIndex - 1);
        }
    };

    const getTabContent = () => {
        switch (activeTab) {
            case "DESCRIPTION":
                return (
                    <div className="max-w-5xl mx-auto text-sm leading-6 text-gray-700 mt-4 whitespace-pre-line">
                        {product.description}
                        {/* <p>🍂 <strong>Elegant Print Abaya</strong> 🍂 🌸 প্রিমিয়াম চেরি আবায়া সেলাই করা।</p>
                        <ul className="mt-2 space-y-1">
                            <li>📌 <strong>আবায়া কাপড়</strong></li>
                            <li className="ml-4">• কাপড়: চেরি</li>
                            <li className="ml-4">• প্রিন্ট: ডিজিটাল</li>
                            <li>👗 <strong>সাইজ</strong>: L, XL, XXL</li>
                            <li className="ml-4">• আবায়া: লং ৫০-৫২-৫৪</li>
                        </ul> */}
                    </div>
                );
            // case "ADDITIONAL INFORMATION":
            //     return <div className="max-w-5xl mx-auto ">
            //         <div className="flex justify-between mt-5 mx-auto ">
            //             <p className="font-medium">Size</p>
            //             <div className="flex flex-wrap gap-2 "> {sizes.map(size => (
            //                 <p key={size}>{size}</p>
            //             ))}</div></div>
            //         <hr className="my-4" />
            //         <div className="flex justify-between mx-auto ">
            //             <p className="font-medium">Colors</p>
            //             <div className="flex flex-wrap gap-2 text-gray-500"> {colors.map(color => (
            //                 <p key={color}>{color}</p>
            //             ))}</div></div>
            //     </div>
            // case "REVIEWS":
            //     return <div className="max-w-5xl mx-auto mt-8 grid md:grid-cols-2 gap-6">
            //         <div>
            //             <h3 className="text-lg font-semibold mb-2">REVIEWS</h3>
            //             <p className="text-gray-600">There are no reviews yet.</p>
            //         </div>

            //         <div>
            //             <h3 className="text-sm font-semibold mb-5">
            //                 BE THE FIRST TO REVIEW 🍂 ELEGANT PRINT ABAYA BLACK-GOLDEN 🍂
            //             </h3>
            //             <p className="text-sm text-gray-500 mb-4 font-medium">
            //                 Your email address will not be published. Required fields are marked <span className="text-red-500">*</span>
            //             </p>

            //             <div className="mb-4 flex">
            //                 <label className="block  ">
            //                     Your rating <span className="text-red-500">*</span>:
            //                 </label>
            //                 <div className="flex items-center  mx-3">
            //                     {[...Array(5)].map((_, i) => {
            //                         const value = i + 1;
            //                         return (
            //                             <button
            //                                 key={value}
            //                                 type="button"
            //                                 onClick={() => setRating(value)}
            //                                 onMouseEnter={() => setHoverRating(value)}
            //                                 onMouseLeave={() => setHoverRating(null)}
            //                                 className="focus:outline-none"
            //                             >
            //                                 <FaStar
            //                                     className={` ${value <= (hoverRating || rating) ? "text-yellow-400" : "text-gray-300"
            //                                         }`}
            //                                 />
            //                             </button>
            //                         );
            //                     })}
            //                 </div>
            //             </div>

            //             <div className="mb-4">
            //                 <label className="block mb-1">
            //                     Your review <span className="text-red-500">*</span>
            //                 </label>
            //                 <textarea
            //                     rows="5"
            //                     className="w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 "
            //                     placeholder="Write your review..."
            //                 ></textarea>
            //             </div>

            //             <div className="mb-4">
            //                 <label className="block text-sm font-medium">
            //                     Name <span className="text-red-500">*</span>
            //                 </label>
            //                 <input
            //                     type="text"
            //                     className="w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-green-500"
            //                     placeholder="Your name"
            //                 />
            //             </div>

            //             <div className="mb-4">
            //                 <label className="block text-sm font-medium">
            //                     Email <span className="text-red-500">*</span>
            //                 </label>
            //                 <input
            //                     type="email"
            //                     className="w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-green-500"
            //                     placeholder="Your email"
            //                 />
            //             </div>

            //             <div className="mb-4 flex items-center">
            //                 <input type="checkbox" className="mr-2" id="saveInfo" />
            //                 <label htmlFor="saveInfo" className="text-sm text-gray-700">
            //                     Save my name, email in this browser for the next time I comment.
            //                 </label>
            //             </div>

            //             <button className="bg-[#429B39] text-white px-6 py-2 rounded font-semibold mt-4">
            //                 SUBMIT
            //             </button>
            //         </div>
            //     </div>
            // case "SHIPPING & DELIVERY":
            //     return <p className="mt-4 text-gray-600">Shipping and delivery information will be shown here.</p>;
            default:
                return null;
        }
    };

    if (loadingDetails || loadingFooter) return (
        <div className="flex justify-center items-center text-[#429B39] p-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
        </div>
    );

    // if (errorFooter) return <div>Error: {errorFooter}</div>;
    // if (!detailsData) return <div>Product not found</div>;
    // const product = detailsData;
    const product = detailsData;
    const media = [
        ...(product.img_path ? product.img_path.map(img => ({ type: 'image', path: img })) : []),
        ...(product.video_path ? product.video_path.map(vid => ({ type: 'video', path: vid })) : []),
    ];
    const whatsappMessage = `
*${detailsData.title}*

Price: ${detailsData.flashPrice}৳

${window.location.href}

Thank You!
`;
    return (
        <>
            <Helmet>
                <meta property="og:title" content={detailsData.title} />
                <meta property="og:description" content={`Buy ${detailsData.title} for ${detailsData.flashPrice}৳`} />
                <meta property="og:image" content={`${process.env.REACT_APP_API_BASE_URL}/${detailsData.img_path?.[0]}`} />
                <meta property="og:url" content={window.location.href} />
                <meta property="og:type" content="product" />
            </Helmet>

            <div>
                <Navbar />
                {/* <div className="container mx-auto mt-5 text-3xl font-bold px-5">
                {images[selectedIndex].title}
            </div> */}
                <div className="container mx-auto flex flex-col md:flex-row p-4 gap-4 mt-5">

                    {/* Left Panel */}
                    <div className="w-full  md:w-1/2 flex flex-col items-center">
                        {media.length > 0 && (
                            <>
                                {media[selectedIndex].type === 'video' ? (
                                    <video
                                        controls
                                        controlsList="nodownload noremoteplayback"
                                        className="w-auto h-[600px] object-cover rounded-xl mb-4"
                                        src={`${process.env.REACT_APP_API_BASE_URL}/${media[selectedIndex].path}`}
                                        autoPlay
                                    />
                                ) : (
                                    <img
                                        src={`${process.env.REACT_APP_API_BASE_URL}/${media[selectedIndex].path}`}
                                        alt="Selected"
                                        className="w-auto h-[600px] object-cover rounded-xl mb-4"
                                    />
                                )}

                                {/* <img
                                src={`${process.env.REACT_APP_API_BASE_URL}/${product.img_path[selectedIndex]}`}
                                alt="Selected"
                                className="w-auto h-[600px] object-cover rounded-xl mb-4"
                            /> */}
                                {media.length > 1 && (
                                    <div className="flex items-center justify-center gap-2 w-full overflow-hidden">
                                        <button
                                            onClick={handlePrev}
                                            className="p-2 bg-gray-200 rounded-full disabled:opacity-50"
                                            disabled={startIndex === 0}
                                        >
                                            <LeftArrow />
                                        </button>
                                        <div className="flex gap-2 overflow-x-auto">
                                            {/* {product.img_path.slice(startIndex, startIndex + visibleThumbnails).map((img, idx) => (
                                        <img
                                            key={startIndex + idx}
                                            src={`${process.env.REACT_APP_API_BASE_URL}/${img}`}
                                            alt={`Thumb {idx}`}
                                            className={`w-20 h-20 object-cover object-top rounded-md cursor-pointer border-2 {
                                            selectedIndex === startIndex + idx
                                                ? "border-blue-500"
                                                : "border-transparent"
                                            }`}
                                            onClick={() => handleThumbnailClick(startIndex + idx)}
                                        />
                                    ))} */}
                                            {media.slice(startIndex, startIndex + visibleThumbnails).map((file, idx) => {
                                                const fullIndex = startIndex + idx;
                                                console.log("fullIndex", fullIndex)
                                                // const isVideo = file.endsWith(".mp4");

                                                return file.type === 'video' ? (
                                                    <video
                                                        key={fullIndex}
                                                        muted
                                                        autoPlay
                                                        loop
                                                        playsInline
                                                        className={`w-20 h-20 object-cover object-top rounded-md cursor-pointer border-2 ${selectedIndex === fullIndex ? "border-blue-500" : "border-transparent"}`}
                                                        onClick={() => handleThumbnailClick(fullIndex)}
                                                    >
                                                        <source src={`${process.env.REACT_APP_API_BASE_URL}/${file.path}`} type="video/mp4" />
                                                    </video>

                                                ) : (
                                                    <img
                                                        key={fullIndex}
                                                        src={`${process.env.REACT_APP_API_BASE_URL}/${file.path}`}
                                                        alt={`Thumb ${idx}`}
                                                        className={`w-20 h-20 object-cover object-top rounded-md cursor-pointer border-2 ${selectedIndex === fullIndex ? "border-blue-500" : "border-transparent"
                                                            }`}
                                                        onClick={() => handleThumbnailClick(fullIndex)}
                                                    />
                                                );
                                            })}

                                        </div>
                                        <button
                                            onClick={handleNext}
                                            className="p-2 bg-gray-200 rounded-full disabled:opacity-50"
                                            disabled={startIndex + visibleThumbnails >= media.length}

                                        >
                                            <RightArrow />
                                        </button>
                                    </div>
                                )}

                            </>
                        )}
                    </div>

                    {/* Right Panel */}
                    <div className="w-full md:w-1/2 p-4 ">
                        <h2 className="lg:text-3xl md:text-lg text-md font-bold mb-2">{product.title}</h2>
                                <div className="flex my-[12px]">
                            <div className="relative inline-flex items-center mb-5">
                                <span className="flex items-center text-lg ">
                                    <p >{product.discount}</p>
                                    <TbCurrencyTaka className="text-xl font-semibold" />
                                </span>
                                <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-black"></div>
                            </div>
                            <div className="flex text-[#429B39] items-center">
                                <p className="text-lg  font-bold mb-5 ml-2">{product.flashPrice} </p>
                                <TbCurrencyTaka className="text-xl  font-semibold mb-5" />
                            </div>
                        </div>
                        <p className=" text-gray-500 mb-[40px] md:text-base text-sm whitespace-pre-line">{product.extraDescription}</p>



                        {/* <div className="flex items-center">
                        {[...Array(filledStars)].map((_, index) => (
                            <FaStar key={index} className="text-yellow-500 mr-2" style={{ fontSize: 25 }} />
                        ))}

                        {percentageFill > 0 && (
                            <div style={{ position: 'relative', width: 25, height: 25 }}>
                                <FaStar className="text-gray-300 absolute" style={{ fontSize: 25 }} />
                                <FaStar
                                    className="text-yellow-500 absolute"
                                    style={{
                                        fontSize: 25,
                                        width: `${percentageFill}%`,
                                        overflow: 'hidden',
                                        clipPath: 'inset(0 0 0 0)'
                                    }}
                                />
                            </div>
                        )}

                        {[...Array(remainingStars)].map((_, index) => (
                            <FaStar key={index} className="text-gray-300" style={{ fontSize: 25 }} />
                        ))}
                    </div> */}

                


                        {/* Size Selection */}
                        <div className="mb-5">
                            <p className="font-semibold">Size : {selectedSize}</p>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {sizes.map(size => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`border px-3 py-1 md:text-base text-sm rounded  font-medium ${selectedSize === size
                                            ? "border-black text-white bg-[#68B526]"
                                            : "bg-white text-gray-400"
                                            }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Color Selection */}
                        <div className="mb-5">
                            <p className="font-semibold">Color : {selectedColor}</p>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {colors.map(color => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`border px-3 py-1 md:text-base text-sm rounded font-medium ${selectedColor === color
                                            ? "border-black text-white bg-[#68B526]"
                                            : "bg-white text-gray-400"
                                            }`}
                                    >
                                        {color}
                                    </button>
                                ))}
                            </div>

                            {/* Quantity & Action Buttons */}


                            <div className="flex gap-2 mt-[40px] mb-3">
                                <div className="flex items-center ">
                                    <button
                                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                        className="border px-3 md:py-3 py-1 text-gray-500 font-semibold"
                                    >
                                        -
                                    </button>
                                    <span className="border px-3 md:py-3 py-1 text-gray-500 font-semibold">{quantity}</span>
                                    <button
                                        onClick={() => setQuantity(q => q + 1)}
                                        className="border px-3 md:py-3 py-1 text-gray-500 font-semibold"
                                    >
                                        +
                                    </button>
                                </div>
                                <button type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setDrawerOpen(true);
                                        const existingItems = JSON.parse(localStorage.getItem("quickAddItems")) || [];
                                        const key = product.item_id || product.title;
                                        const existingIndex = existingItems.findIndex(p => (p.item_id || p.title) === key);

                                        if (existingIndex !== -1) {
                                            existingItems[existingIndex].quantity = (existingItems[existingIndex].quantity || 1) + quantity;
                                            existingItems[existingIndex].selectedSize = selectedSize;
                                        existingItems[existingIndex].selectedColor = selectedColor;
                                        } else {
                                            existingItems.push({ ...product, quantity: quantity,selectedSize: selectedSize,
                                            selectedColor: selectedColor });
                                        }

                                        localStorage.setItem("quickAddItems", JSON.stringify(existingItems));
                                    }} className="flex-1 bg-[#429B39] text-white font-semibold md:py-3 py-1 rounded lg:text-base md:text-md text-xs">এড টু কার্ট</button>
                                <button type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setDrawerOpen(true);
                                        const existingItems = JSON.parse(localStorage.getItem("quickAddItems")) || [];
                                        const key = product.item_id || product.title;
                                        const existingIndex = existingItems.findIndex(p => (p.item_id || p.title) === key);

                                        if (existingIndex !== -1) {
                                            existingItems[existingIndex].quantity = (existingItems[existingIndex].quantity || 1) + quantity;
                                                existingItems[existingIndex].selectedSize = selectedSize;
                                        existingItems[existingIndex].selectedColor = selectedColor;
                                        } else {
                                            existingItems.push({ ...product, quantity: quantity,selectedSize: selectedSize,
                                            selectedColor: selectedColor });
                                        }

                                        localStorage.setItem("quickAddItems", JSON.stringify(existingItems));
                                        navigate("/orderDetails");
                                    }} className="flex-1 bg-[#429B39] text-white font-semibold md:py-3 py-1 rounded lg:text-base md:text-md text-xs">অর্ডার করুন</button>
                            </div>
                            {/* <a
                            href={`https://wa.me/${footerData.whatsapp_number}`}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            <button className="w-full bg-[#429B39] text-white font-semibold rounded lg:text-md px-5 md:py-3 py-2 me-2 mb-2 lg:text-base md:text-md text-xs">
                                WHATSAPP এ অর্ডার করুন
                            </button>
                        </a> */}


                            <a
                                href={`https://wa.me/8801977139007?text=${encodeURIComponent(whatsappMessage)}`}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <button className="w-full bg-[#429B39] text-white font-semibold rounded lg:text-md px-5 md:py-3 py-2 me-2 mb-2 lg:text-base md:text-md text-xs">
                                    WHATSAPP এ অর্ডার করুন
                                </button>
                            </a>


                            {/* Phone Order */}
                            <div className="flex p-4 border rounded mb-4 shadow my-5">
                                <div className="flex items-center mr-5">
                                    <FaHeadphones className="text-3xl " />
                                </div>
                                <div>
                                    <p className="font-bold mb-3">অর্ডার করুন ফোনে</p>
                                    <p className="md:text-sm text-xs mt-1">প্রোডাক্ট অর্ডার করতে সমস্যা হলে আমাদের সাথে যোগাযোগ করুন।</p>
                                    <a href={`tel:01977139007`} target='_blank' rel='noopener noreferrer'>
                                        {/* <FaPhone className='hover:text-blue-600 text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl' /> */}
                                        <p className="text-[#429B39] mt-1 md:text-sm text-xs">01977139007</p>
                                    </a>
                                </div>
                            </div>
                            {/* Social Icons */}
                            <div className="md:flex gap-3 items-center ">
                                <p className="text-gray-400 lg:text-base md:text-sm text-xs md:mb-0 mb-3">আমাদের সাথে যুক্ত থাকুনঃ</p>
                                <div className='flex gap-4'>
                                    <a href="https://www.facebook.com/share/1AoiGtts1W/" target='_blank' rel='noopener noreferrer'>
                                        <FaFacebook size={24} className='hover:text-blue-600 ' />
                                    </a>
                                    <a href="https://www.tiktok.com/@balukonashop?_t=ZS-8yf1wPtxtmK&_r=1" target='_blank' rel='noopener noreferrer'>
                                        <AiFillTikTok size={24} className='hover:text-cyan-300' />
                                    </a>
                                    {/* <a href="/" target='_blank' rel='noopener noreferrer'>
                                    <FaWhatsapp size={24} className='hover:text-green-600 ' />
                                </a> */}
                                    <a
                                        href={`https://wa.me/8801977139007`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        <FaWhatsapp size={24} className='hover:text-green-600 ' />
                                    </a>
                                    <a href="https://www.instagram.com/balukonashop?igsh=azA3MG4zd3RxaDZw" target='_blank' rel='noopener noreferrer'>
                                        <FaInstagram size={24} className='hover:text-[#fbad50]' />
                                    </a>
                                    <a href="https://youtube.com/@balukonashop007?si=SMJ6GB4Tg2MknB7B" target='_blank' rel='noopener noreferrer' >
                                        <FaYoutube size={24} className='hover:text-red-600 ' />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <CustomerReview /> */}
                {/* <Catelouge /> */}
                {/* <YouMayLike /> */}
                <div className=" mx-auto px-4 py-6">
                    {/* Tabs */}
                    <div className="flex space-x-6 border-b border-gray-200 justify-center">
                        {tabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`pb-2 px-4   font-semibold uppercase tracking-wide transition-all ${activeTab === tab
                                    ? "border-b-2 border-[#429B39] text-black "
                                    : "text-gray-500 hover:text-black"
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Content */}
                    <div className="container mx-auto">{getTabContent()}</div>
                    <QuickAddDrawer
                        isOpen={drawerOpen}
                        onClose={() => setDrawerOpen(false)}
                    />
                </div>
                <div className="flex items-center border-b border-gray-200 w-full px-4 md:mt-0 mt-3 mb-5 container mx-auto">
                    <div className="flex items-center space-x-2 relative pb-2">
                        <FaShoppingCart className="text-xl text-black" />
                        <span className="text-lg font-semibold text-black">সংশ্লিষ্ট প্রোডাক্ট</span>

                        {/* Active underline */}
                        <div className="absolute -bottom-0.5 left-0 w-full h-[2px] bg-green-600 rounded-full"></div>
                    </div>
                </div>
                <div className="pt-4">
                    <CardDesign likeData={products} loading={loading} error={error} />
                </div>
                <FooterSection />
            </div>
        </>
    );
}

export default ProductDetails;
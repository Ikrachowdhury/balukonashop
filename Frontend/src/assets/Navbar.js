// import { Link } from "react-router-dom";
// import Cart from "svgs/cart";
// import Header from "./Header";
// import { IoSearch } from "react-icons/io5";
// import logo from "../../src/images/logo.png"
// import DrawerMenu from "components/dashboardComponents/drawerMenu";

// const Navbar = () => {
//   return (
//     <div>
//       <Header />
//       <nav className="bg-white shadow-md">
//         <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between items-center lg:py-4 py-2">
//             {/* Mobile: Order will be [Cart][Hot Offer][Logo] */}
//             <div className="flex lg:hidden items-center justify-between w-full">
//               {/* Cart on left (mobile) */}

//               <div className="flex items-center">
//                 <span className="text-lg font-bold text-green-600 whitespace-nowrap">
//                   <Link to="/" className="flex items-center">
//                     <img
//                       src={logo}
//                       alt="BalukonaShop Logo"
//                       className="h-8 w-auto"
//                     />
//                   </Link>
//                 </span>
//               </div>
//               {/* Hot Offer in center (mobile) */}
//               <div className="flex items-center mx-2">
//                 <Link to="/hotOffer" className="bg-[#FF0000] text-white p-2 rounded text-sm whitespace-nowrap">
//                   হট অফার
//                 </Link>
//               </div>
//               <div className="flex items-center">
//                 <Link to='/cart'
//                   className="relative border border-[#fff] md:hover:border md:hover:border-gray-200 rounded-md transition-colors md:hover:bg-black outline-1 outline-gray-500 p-1 hover:text-white">
//                   <Cart />
//                   <span className="sr-only">Cart</span>
//                 </Link>
//               </div>
//               {/* Logo on right (mobile) */}

//             </div>

//             {/* Desktop: Original layout */}
//             <div className="hidden lg:flex items-center">
//               <div className="flex items-center mx-5">
//                 <span className="ml-2 text-lg font-bold text-green-600">
//                   <Link to="/" className="flex items-center">
//                     <img
//                       src={logo}
//                       alt="BalukonaShop Logo"
//                       className="h-8 w-auto"
//                     />
//                   </Link>
//                 </span>
//               </div>
//               <div>
//                 <Link to="/hotOffer" className="bg-[#FF0000] text-white p-2 rounded w-full">
//                   হট অফার
//                 </Link>
//               </div>
//             </div>

//             <div className="hidden lg:flex items-center flex-grow max-w-md">
//               <input
//                 type="text"
//                 placeholder="Search for products"
//                 className="flex-grow border border-gray-300 rounded-l-md py-2 px-4 focus:outline-none focus:ring-2 focus:ring-green-500"
//               />
//               <button className="bg-red-500 text-white py-3 px-4 rounded-r-md hover:bg-red-600 transition">
//                 <IoSearch />
//               </button>
//             </div>

//             <div className="hidden lg:flex items-center gap-4 mx-5">
//               <Link to='/cart'
//                 className="relative border border-[#fff] md:hover:border md:hover:border-gray-200 rounded-md transition-colors md:hover:bg-black outline-1 outline-gray-500 p-1 hover:text-white">
//                 <Cart />
//                 <span className="sr-only">Cart</span>
//               </Link>
//             </div>
//           </div>
//         </div>

//         {/* Mobile search bar (unchanged) */}
//         <div className="md:hidden px-5 pb-3 shadow">
//           <div className="w-full">
//             <div className="flex w-full overflow-hidden rounded-md">
//               <div className="flex-1">
//                 <input
//                   className="block w-full p-3 pl-4 outline-none bg-gray-200 text-sm"
//                   placeholder="Search for products"
//                   autoComplete="off"
//                 />
//               </div>
//               <button className="bg-red-500 text-white py-3 px-4 rounded-r-md hover:bg-red-600 transition">
//                 <IoSearch />
//               </button>
//             </div>
//           </div>
//         </div>
//       </nav>
//     </div>
//   );
// }

// export default Navbar;


import { Link } from "react-router-dom";
import Cart from "svgs/cart";
import Header from "./Header";
import { IoSearch } from "react-icons/io5";
import { FiMenu } from "react-icons/fi";
import logo from "../../src/images/logo.png"
import DrawerMenu from "components/dashboardComponents/drawerMenu";
import { useState } from "react";
import { FaFire } from "react-icons/fa";

const Navbar = () => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <div>
      <Header />
      <nav className="bg-white shadow-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center lg:py-4 py-2">
            {/* Mobile layout - shows below lg breakpoint */}
            <div className="flex md:hidden items-center justify-between w-full">
              {/* Sidebar icon on left (mobile only) */}

              <div className="flex items-center">
                <button
                  onClick={toggleDrawer}
                  className="p-2 text-gray-700 hover:text-gray-900 focus:outline-none"
                >
                  <FiMenu className="h-6 w-6" />
                </button>

                {/* Logo in center */}
                <div className="flex items-center ">
                  <span className="text-lg font-bold text-green-600 whitespace-nowrap">
                    <Link to="/" className="flex ">
                      <img
                        src={logo}
                        alt="BalukonaShop Logo"
                        className="h-8 w-auto"
                      />
                    </Link>
                  </span>
                </div>
              </div>
              {/* Offer and Cart on right (mobile only) */}
              <div className="flex items-center space-x-1">
                <Link to="/hotOffer" className="bg-[#FF0000] text-white p-1.5 rounded text-xs">
                  হট অফার
                </Link>
                {/* <Link to='/hotOffer' className="bg-[#FF0000] text-white p-2 rounded">
                  <FaFire />
                </Link> */}
                <Link to='/cart'
                  className="relative border border-[#fff]  rounded-md transition-colors outline-1 outline-gray-500 p-1 ">
                  <Cart />
                  <span className="sr-only">Cart</span>
                </Link>
              </div>
            </div>

            {/* Desktop layout - shows above lg breakpoint */}
            <div className="hidden lg:flex items-center w-full">
              <div className="flex items-center mr-5">
                <span className="text-lg font-bold text-green-600">
                  <Link to="/" className="flex items-center">
                    <img
                      src={logo}
                      alt="BalukonaShop Logo"
                      className="h-8 w-auto"
                    />
                  </Link>
                </span>
              </div>
              <div className="mr-5">
                <Link to="/hotOffer" className="bg-[#FF0000] text-white p-2 rounded">
                  হট অফার
                </Link>
              </div>
            </div>

            <div className="hidden lg:flex items-center flex-grow">
              <input
                type="text"
                placeholder="Search for products"
                className="flex-grow border border-gray-300 rounded-l-md py-2 px-4 "
              />
              <button className="bg-red-500 text-white py-3 px-4 rounded-r-md hover:bg-red-600 transition">
                <IoSearch />
              </button>
            </div>

            <div className="hidden md:flex items-center gap-4 ml-5">
              <Link to='/cart'
                className="relative border border-[#fff] md:hover:border md:hover:border-gray-200 rounded-md transition-colors md:hover:bg-black outline-1 outline-gray-500 p-1 hover:text-white">
                <Cart />
                <span className="sr-only">Cart</span>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Drawer Menu (only for mobile) */}
      <div className="md:hidden">
        <DrawerMenu isOpen={isDrawerOpen} onClose={toggleDrawer} />
      </div>
    </div>
  );
}

export default Navbar;
// import { Route, Routes, useLocation } from "react-router-dom";
// import Sidebar from "./components/common/Sidebar";
// import OverviewPage from "./pages/OverviewPage";
// import ProductsPage from "./pages/ProductsPage";
// import UsersPage from "./pages/UsersPage";
// import SalesPage from "./pages/SalesPage";
// import OrdersPage from "./pages/OrdersPage";
// import SubCateloguePage from "./pages/SubCateloguePage";
// import PendingOrdersPage from "./pages/PendingOrdersPage";
// import DeliveredOrdersPage from "./pages/DeliveredOrdersPage";
// import ProcessingOrdersPage from "./pages/ProcessingPage";
// import PickupOrdersPage from "./pages/PickupOrdersPage";
// import RejectOrdersPage from "./pages/RejectOrdersPage";
// import PartialOrdersPage from "./pages/PartialOrdersPage";
// import HoldOrdersPage from "./pages/HoldOrdersPage";
// import { Toaster } from "react-hot-toast";
// import FlashSale from "./pages/FlashSale";
// import LoginPage from "./pages/LoginPage";

// function App() {
// 	const location = useLocation();
// 	const isLoginPage = location.pathname === '/login';

// 	return (
// 		<>
// 			<Toaster
// 				position="top-center"
// 				gutter={12}
// 				toastOptions={{
// 					style: {
// 						background: '#1F2937',
// 						color: '#F3F4F6',
// 						border: '1px solid #374151',
// 						padding: '12px 16px',
// 					},
// 					success: {
// 						iconTheme: {
// 							primary: '#10B981',
// 							secondary: '#D1FAE5',
// 						},
// 					},
// 					error: {
// 						iconTheme: {
// 							primary: '#EF4444',
// 							secondary: '#FEE2E2',
// 						},
// 					},
// 				}}
// 			/>

// 			{isLoginPage ? (
// 				<Routes>
// 					<Route path='/login' element={<LoginPage />} />
// 				</Routes>
// 			) : (
// 				<div className='flex h-screen bg-gray-900 text-gray-100 overflow-hidden'>
					
// 					<div className='fixed inset-0 z-0'>
// 						<div className='absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 opacity-80' />
// 						<div className='absolute inset-0 backdrop-blur-sm' />
// 					</div>
// 					<Sidebar />
// 					<Routes>
// 						<Route path='/' element={<OverviewPage />} />
// 						<Route path='/products' element={<ProductsPage />} />
// 						<Route path='/subproducts' element={<SubCateloguePage />} />
// 						<Route path='/users' element={<UsersPage />} />
// 						<Route path='/sales' element={<SalesPage />} />
// 						<Route path='/newOrders' element={<OrdersPage />} />
// 						<Route path='/pendingOrders' element={<PendingOrdersPage />} />
// 						<Route path='/processingOrders' element={<ProcessingOrdersPage />} />
// 						<Route path='/pickupOrders' element={<PickupOrdersPage />} />
// 						<Route path='/deliveredOrders' element={<DeliveredOrdersPage />} />
// 						<Route path='/rejectOrders' element={<RejectOrdersPage />} />
// 						<Route path='/partialOrders' element={<PartialOrdersPage />} />
// 						<Route path='/holdOrders' element={<HoldOrdersPage />} />
// 						<Route path='/flashSale' element={<FlashSale />} />
// 					</Routes>
// 				</div>
// 			)}
// 		</>
// 	);
// }

// export default App;

import { Route, Routes, useLocation, Navigate } from "react-router-dom";
import Sidebar from "./components/common/Sidebar";
import OverviewPage from "./pages/OverviewPage";
import UsersPage from "./pages/UsersPage";
import SalesPage from "./pages/SalesPage";
import OrdersPage from "./pages/OrdersPage";
import PendingOrdersPage from "./pages/PendingOrdersPage";
import DeliveredOrdersPage from "./pages/DeliveredOrdersPage";
import ProcessingOrdersPage from "./pages/ProcessingPage";
import PickupOrdersPage from "./pages/PickupOrdersPage";
import RejectOrdersPage from "./pages/RejectOrdersPage";
import PartialOrdersPage from "./pages/PartialOrdersPage";
import HoldOrdersPage from "./pages/HoldOrdersPage";
import { Toaster } from "react-hot-toast";
import FlashSale from "./pages/FlashSale";
import LoginPage from "./pages/LoginPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import CataloguesPage from "./pages/CataloguesPage";
import ProductPage from "./pages/ProductPage";
import BannersPage from "./pages/Banners";

// ✅ PrivateRoute wrapper
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
};

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === "/login";
  const isChangePassword = location.pathname === "/change-password";

  return (
    <>
      <Toaster
        position="top-center"
        gutter={12}
        toastOptions={{
          style: {
            background: "#1F2937",
            color: "#F3F4F6",
            border: "1px solid #374151",
            padding: "12px 16px",
          },
          success: {
            iconTheme: {
              primary: "#10B981",
              secondary: "#D1FAE5",
            },
          },
          error: {
            iconTheme: {
              primary: "#EF4444",
              secondary: "#FEE2E2",
            },
          },
        }}
      />

      {isLoginPage || isChangePassword? (
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/change-password" element={<ChangePasswordPage />} />
        </Routes>
      ) : (
        <PrivateRoute>
          <div className="flex h-screen bg-gray-900 text-gray-100 overflow-hidden">
            {/* BG for non-login pages */}
            <div className="fixed inset-0 z-0">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 opacity-80" />
              <div className="absolute inset-0 backdrop-blur-sm" />
            </div>

            <Sidebar />

            <Routes>
              <Route path="/" element={<OverviewPage />} />
              <Route path="/catalogues" element={<CataloguesPage />} />
              <Route path="/products" element={<ProductPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/sales" element={<SalesPage />} />
              <Route path="/newOrders" element={<OrdersPage />} />
              <Route path="/pendingOrders" element={<PendingOrdersPage />} />
              <Route path="/processingOrders" element={<ProcessingOrdersPage />} />
              <Route path="/pickupOrders" element={<PickupOrdersPage />} />
              <Route path="/deliveredOrders" element={<DeliveredOrdersPage />} />
              <Route path="/rejectOrders" element={<RejectOrdersPage />} />
              <Route path="/partialOrders" element={<PartialOrdersPage />} />
              <Route path="/holdOrders" element={<HoldOrdersPage />} />
              <Route path="/flashSale" element={<FlashSale />} />
              <Route path="/banners" element={<BannersPage />} />
            </Routes>
          </div>
        </PrivateRoute>
      )}
    </>
  );
}

export default App;

import './App.css'

import { Routes, Route, BrowserRouter } from "react-router-dom"
import Dashboard from './pages/dashboard'
import AllCategory from 'pages/allCatelouge'
// import SubCategory from 'pages/subCategory'
import AddCartDetails from 'pages/addCartDetails'
import ProductDemo from 'components/dashboardComponents/ProductDemo'
import ProductDetails from 'pages/productDetails'
import OrderDetails from 'pages/orderDetails'
import HotOffer from 'pages/hotOffer'

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" exact element={<Dashboard />}></Route>
          <Route path="/home" exact element={<Dashboard />}></Route>
          {/* <Route path="/category" exact element={<AllCategory />}></Route> */}
          <Route path="/category/:catalogueName" exact element={<AllCategory />} />
          {/* <Route path="/subcategory" exact element={<SubCategory />}></Route> */}
          <Route path="/cart" exact element={<AddCartDetails />}></Route>
          <Route path="/details/:category/:id" exact element={<ProductDetails />}></Route>
          <Route path="/orderDetails" exact element={<OrderDetails />}></Route>
          <Route path="/hotOffer" exact element={<HotOffer />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

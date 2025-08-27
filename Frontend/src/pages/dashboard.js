import FooterSection from "assets/Footer";
import Navbar from "../assets/Navbar";
import Banner from "../components/dashboardComponents/Banner";
import Catelouge from "../components/dashboardComponents/catelouge";
import ProductDemo from "../components/dashboardComponents/ProductDemo";
import FlashSale from "components/dashboardComponents/flashSale";
import Catalouge1 from "components/dashboardComponents/catalouge1";

const Dashboard = () => {
    return (
      <div className="bg-gray-100">
        <Navbar/>
        <Banner />
        <Catelouge />
        <FlashSale />
        <ProductDemo />
        <Catalouge1 />
        {/* <YouMayLike /> */}
        <FooterSection/>
      </div>
    );
}


export default Dashboard;

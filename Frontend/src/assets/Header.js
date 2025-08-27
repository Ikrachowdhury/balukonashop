import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
const Header = () => {
  // const [footerData, setFooterData] = useState(null);
  // const [loading, setLoading] = useState(true);
  // const [error, setError] = useState(null);

  // useEffect(() => {
  //   const fetchFooterData = async () => {
  //     try {
  //       const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/footer`);
  //       console.log(response);
  //       if (!response.ok) {
  //         throw new Error('Failed to fetch footer data');
  //       }
  //       const data = await response.json();
  //       setFooterData(data);
  //     } catch (err) {
  //       setError(err.message);
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchFooterData();
  // }, []);
  // if (loading) return (
  //   <div className="flex justify-center items-center bg-[#429B39] p-4">
  //     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
  //   </div>
  // );
  // if (error) return <div className="bg-[#429B39] p-4 text-white">Error: {error}</div>;
  // if (!footerData) return <div className="bg-[#429B39] p-4 text-white">No data available</div>;

  return (
    <div className=" flex justify-center items-center bg-[#429B39] py-4 text-center">
      <Marquee speed={50} pauseOnHover={true}>
        
      <p className="md:text-base text-sm text-white px-5 text-center"> আমাদের যে কোন পণ্য অর্ডার করতে কল বা WhatsApp করুনঃ 01977139007 | হটলাইনঃ 01642991465</p>
      </Marquee>
    </div>
    //   <p className="md:text-base text-sm text-white px-5 text-center"> আমাদের যে কোন পণ্য অর্ডার করতে কল বা WhatsApp করুনঃ {footerData.mobile} | হটলাইনঃ {footerData.hot_number}</p>
    // </div>
  );
}


export default Header;

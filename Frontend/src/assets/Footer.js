import { FaFacebook, FaInstagram, FaYoutube, FaWhatsapp } from 'react-icons/fa';
import { AiFillTikTok } from "react-icons/ai";
import useFooterData from 'hook/useFooterData';
import { Link } from 'react-router-dom';
import useCatalogueData from 'hook/useCatalogueData';
import { BsCartXFill } from 'react-icons/bs';

const FooterSection = () => {
    const { catalogues, loadingCatalogue, errorCatalogue } = useCatalogueData();
  // const { footerData, loadingFooter, errorFooter } = useFooterData();
  // if (loadingFooter) return (
  //   <div className="flex justify-center items-center bg-[#429B39] p-4">
  //     <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
  //   </div>
  // );
  // if (errorFooter) return <div className="bg-[#429B39] p-4 text-white">Error: {errorFooter}</div>;
  // if (!footerData) return <div className="bg-[#429B39] p-4 text-white">No footer data available</div>;

  return (
    <div>
      <div className='bg-[#429B39]'>
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4  md:mx-10 mx-4 md:p-12 p-4">
          <div className='text-white py-5'>
            <h3 className='mb-4 font-semibold lg:text-xl md:text-lg text-sm'>ক্যাটাগরিজ</h3>
            <div>
            </div>
            {/* <ul>
              <li className='mb-2 md:text-base text-xs'>থ্রি - পিছ</li>
              <li className='mb-2 md:text-base text-xs'>টু - পিছ</li>
              <li className='mb-2 md:text-base text-xs'>পাঞ্জাবি</li>
              <li className='mb-2 md:text-base text-xs'>টি - শার্ট</li>
              <li className='mb-2 md:text-base text-xs'>জিন্স প্যান্ট</li>
            </ul> */}
              {catalogues.length > 0 ? (
              catalogues.map((item, idx) => (
                <Link key={idx} to={`/category/${item.title.toLowerCase()}`}>
                  <div className="flex items-center space-x-3 text-white hover:text-black cursor-pointer">
                    <p className="mb-2 md:text-base text-xs">{item.title}</p>
                  </div>
                </Link>
              ))
            ) : (
              <div className="flex flex-col justify-start text-gray-400 py-3">
                {/* You can use an icon here, for example from react-icons */}
                <BsCartXFill className="w-16 h-16 mb-4 opacity-50" />
                <p className="text-lg font-medium">কোনো ক্যাটালগ নেই</p>
              </div>
            )}
          </div>
         
          <div className='text-white py-5'>
            <h3 className='mb-4 font-semibold lg:text-xl md:text-lg text-sm'>যোগাযোগ করুন</h3>
            <p className='mb-2  md:text-base text-xs'>নিউ সুপার মার্কেট, উত্তর ডি- ব্লক, মুদি মার্কেট (২য় তলা)
              <br />দোকান নং=৪১, দ্বিতীয় তলা <br /> ঢাকা নিউমার্কেট ঢাকা ১২০৫</p>
            <p className='mb-2 md:text-base text-xs'>ফোন: 01977139007</p>
            <p className='mb-2 md:text-base text-xs'>হেল্পলাইন: 01642991465</p>
            {/* <p className='mb-2 lg:text-xl md:text-lg text-xs' dangerouslySetInnerHTML={{ __html: footerData.address.replace(/\r\n/g, '<br />') }}></p>
            <p className='mb-2 lg:text-xl md:text-lg text-xs'>ফোন: {footerData.mobile}</p>
            <p className='mb-2 lg:text-xl md:text-lg text-xs'>হেল্পলাইন: {footerData.hot_number}</p> */}
          </div>

          <div className='text-white items-center py-5'>
            <h3 className='mb-4 font-semibold lg:text-xl md:text-lg text-sm'>সামাজিক গণমাধ্যম</h3>
            <div className='flex gap-4'>
              {/* <a href={footerData.facebook_link} target='_blank' rel='noopener noreferrer'>
                <FaFacebook className='hover:text-blue-600 text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl' />
              </a>
              <a href={footerData.tiktok_link} target='_blank' rel='noopener noreferrer'>
                <AiFillTikTok className='hover:text-cyan-300 text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl' />
              </a>
              <a
                href={`https://wa.me/${footerData.whatsapp_number}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="hover:text-green-600 text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl" />
              </a>

              <a href={footerData.insta_link} target='_blank' rel='noopener noreferrer'>
                <FaInstagram className='hover:text-[#fbad50] text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl' />
              </a> */}

              <a href="https://www.facebook.com/share/1AoiGtts1W/" target='_blank' rel='noopener noreferrer'>
                <FaFacebook className='hover:text-blue-600 text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl' />
              </a>
              <a href="https://www.tiktok.com/@balukonashop?_t=ZS-8yf1wPtxtmK&_r=1" target='_blank' rel='noopener noreferrer'>
                <AiFillTikTok className='hover:text-cyan-300 text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl' />
              </a>
              <a
                href={`https://wa.me/8801977139007`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaWhatsapp className="hover:text-green-600 text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl" />
              </a>

              <a href="https://www.instagram.com/balukonashop?igsh=azA3MG4zd3RxaDZw" target='_blank' rel='noopener noreferrer'>
                <FaInstagram className='hover:text-[#fbad50] text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl' />
              </a>
              <a href="https://youtube.com/@balukonashop007?si=SMJ6GB4Tg2MknB7B" target='_blank' rel='noopener noreferrer'>
                <FaYoutube className='hover:text-red-600 text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl' />
              </a>
              {/* <a href={footerData.youtube_link} target='_blank' rel='noopener noreferrer' >
                <FaYoutube className='hover:text-red-600 text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl' />
              </a> */}
            </div>
          </div>
           <div className='text-white items-center py-5'>
            <h3 className='mb-4 font-semibold lg:text-xl md:text-lg text-sm'>আমাদের পলিসি</h3>
            <p className='mb-2 md:text-base text-xs hover:text-black'>রিটার্ন পলিস</p>
            <p className='mb-2 md:text-base text-xs hover:text-black'>রিফান্ড পলিসি</p>
            <p className='mb-2 md:text-base text-xs hover:text-black'>ক্যান্সলেশন পলিসি</p>
            <p className='mb-2 md:text-base text-xs hover:text-black'>প্রাইভেসি পলিসি</p>
            <p className='mb-2 md:text-base text-xs hover:text-black'>আমাদের সম্পর্কে</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FooterSection;
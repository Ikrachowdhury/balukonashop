import flash from "images/flash.png";
import { useEffect, useState } from "react";
import 'flowbite';
import useFlashSaleData from "hook/useFlashSaleData";
import { Link } from "react-router-dom";

const FlashSale = () => {
    const { flashSaleData, loading, errorFooter } = useFlashSaleData();
    const [timeLeft, setTimeLeft] = useState(0);

    const [isVisible, setIsVisible] = useState(true); 
    useEffect(() => {
        if (flashSaleData) {
            if (flashSaleData.available === false) {
                setIsVisible(false);
                return;
            }
            setIsVisible(true);
            setTimeLeft(Math.floor(flashSaleData.remaining_seconds));
        }
    }, [flashSaleData]);

    useEffect(() => {
        if (timeLeft <= 0) {
            setIsVisible(false); 
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);


    const formatTime = (totalSeconds) => {
        totalSeconds = Math.max(0, Math.floor(totalSeconds));
        const days = Math.floor(totalSeconds / 86400);
        const hours = Math.floor((totalSeconds % 86400) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return { days, hours, minutes, seconds };
    };

    const { days, hours, minutes, seconds } = formatTime(timeLeft || 0);

    // if (loading) return (
    //     <div className="flex justify-center items-center text-[#429B39] p-4">
    //         <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#429B39]"></div>
    //     </div>
    // );

    // ✅ Error state
    if (errorFooter) return <div className="bg-[#111926] p-4 text-white">Error: {errorFooter}</div>;

    // ✅ If not visible, show nothing
    if (!isVisible) return null;


    // ✅ Countdown UI
    return (
        <div className="container mx-auto md:my-[40px] mt-3">
            <div className="flex items-center px-4 gap-2 sm:gap-4 overflow-x-auto hide-scrollbar">
                <div className="flex-shrink-0">
                    <Link to="/hotOffer">
                    <img
                        alt="flash sale"
                        className="mx-auto md:w-[100px] w-[70px] md:h-[50px] h-[40px]"
                        src={flash}
                    /></Link>
                </div>

                <div className="flex items-center gap-2 sm:gap-4">
                    <p className="w-[65px] sm:w-[80px] py-1.5 px-2 sm:px-5 text-xs sm:text-sm text-center font-bold bg-white rounded">
                        {days}<br />দিন
                    </p>
                    <p className="w-[65px] sm:w-[80px] py-1.5 px-2 sm:px-5 text-xs sm:text-sm text-center font-bold bg-white rounded">
                        {hours}<br />ঘন্টা
                    </p>
                    <p className="w-[65px] sm:w-[80px] py-1.5 px-2 sm:px-5 text-xs sm:text-sm text-center font-bold bg-white rounded">
                        {minutes}<br />মিনিট
                    </p>
                    <p className="w-[65px] sm:w-[80px] py-1.5 px-2 sm:px-5 text-xs sm:text-sm text-center font-bold bg-white rounded">
                        {seconds}<br />সেকেন্ড
                    </p>
                </div>
            </div>
        </div>
    );
};

export default FlashSale;

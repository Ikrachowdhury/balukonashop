import { BarChart2, Menu, ShoppingBag, Users, Truck, Loader2, CopyMinus, XOctagon, Zap, MonitorPlay, PackageCheck, Clock4, Pause, Package } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";

const SIDEBAR_ITEMS = [
  { name: "ওভারভিউ", icon: BarChart2, color: "#6366f1", href: "/" },
  { name: "ক্যাটালগ", icon: ShoppingBag, color: "#8b5cf6", href: "/catalogues" },
  { name: "প্রোডাক্ট লিস্ট", icon: Package, color: "#06b6d4", href: "/products" },
  { name: "পেন্ডিং অর্ডার", icon: Clock4, color: "#f59e0b", href: "/pendingOrders" },
  { name: "প্রসেসিং অর্ডার", icon: Loader2, color: "#3b82f6", href: "/processingOrders" },
  { name: "হোল্ড অর্ডার", icon: Pause, color: "#64748b", href: "/holdOrders" },
  { name: "পিকাপ অর্ডার", icon: Truck, color: "#f97316", href: "/pickupOrders" },
  { name: "ডেলিভার্ড অর্ডার", icon: PackageCheck, color: "#10b981", href: "/deliveredOrders" },
  { name: "পারসিয়াল অর্ডার", icon: CopyMinus, color: "#84cc16", href: "/partialOrders" },
  { name: "রিজেক্ট অর্ডার", icon: XOctagon, color: "#ef4444", href: "/rejectOrders" },
  { name: "কাস্টমার", icon: Users, color: "#ec4899", href: "/users" },
  { name: "ফ্ল্যাশ সেল", icon: Zap, color: "#eab308", href: "/flashSale" },
  { name: "ব্যানার", icon: MonitorPlay, color: "#4338ca", href: "/banners" },
];

const Sidebar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <motion.div
      className={`relative z-10 transition-all duration-300 ease-in-out flex-shrink-0 ${
        isSidebarOpen ? "w-64" : "w-20"
      }`}
      animate={{ width: isSidebarOpen ? 256 : 80 }}
    >
      <div className='h-full bg-gray-800 bg-opacity-50 backdrop-blur-md p-4 flex flex-col border-r border-gray-700'>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className='p-2 rounded-full hover:bg-gray-700 transition-colors max-w-fit mb-4 sticky top-0 bg-gray-800 bg-opacity-50 z-10'
        >
          <Menu size={24} />
        </motion.button>

        <nav className='flex-grow overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent'>
          <div className='pb-1'>
            {SIDEBAR_ITEMS.map((item) => (
              <Link key={item.href} to={item.href}>
                <motion.div className='flex items-center px-4 py-2 text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors mb-2'>
                  <item.icon size={20} style={{ color: item.color, minWidth: "20px" }} />
                  <AnimatePresence>
                    {isSidebarOpen && (
                      <motion.span
                        className='ml-4 whitespace-nowrap'
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        transition={{ duration: 0.2, delay: 0.3 }}
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.div>
              </Link>
            ))}
          </div>
        </nav>
      </div>
    </motion.div>
  );
};

export default Sidebar;
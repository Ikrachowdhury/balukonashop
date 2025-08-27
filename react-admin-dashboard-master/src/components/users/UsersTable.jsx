import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Trash2 } from "lucide-react";
import ConfirmDialog from "../common/ConfirmDialog";
import useCustomerData from "../hook/useCustomerData";
import toast from "react-hot-toast";
import { FaUserAlt } from "react-icons/fa";

const UsersTable = () => {
  // const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const { customers, loadingCustomers, errorCustomers, deleteUser, } = useCustomerData();
  const [loadDeleting, setLoadDeleting] = useState(false);

  useEffect(() => {
    setFilteredUsers(customers);
  }, [customers]);
  // Search users
  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSearchTerm(term);
    const filtered = customers.filter(
      (user) =>
        user.name.toLowerCase().includes(term) ||
        user.address.toLowerCase().includes(term) ||
        user.phone.toLowerCase().includes(term)
    );
    setFilteredUsers(filtered);
  };

  // Click trash icon
  const handleDeleteClick = (customer_id) => {
    setSelectedUserId(customer_id);
    setShowConfirm(true);
  };

  // Confirm delete
  const handleConfirmDelete = async () => {
    setLoadDeleting(true);
    const result = await deleteUser(selectedUserId);

    if (result.success) {
      toast.success("কাস্টমার সফলভাবে মুছে ফেলা হয়েছে");
    } else {
      toast.error("মুছে ফেলতে সমস্যা হয়েছে");
    }

    setShowConfirm(false);
    setSelectedUserId(null);
    setLoadDeleting(false);
  };

  if (loadingCustomers || loadDeleting) {
    return (
      <div className="flex justify-center items-center text-white p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
      </div>
    );
  }

  if (errorCustomers) {
    console.log("errorCustomers", errorCustomers);
    return <p className="text-red-500 text-center">"সমস্যা হয়েছে"</p>;
  }

  return (
    <motion.div
      className="bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg rounded-xl p-6 border border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {filteredUsers.length > 0 ? (
        <>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-100">কাস্টমার লিস্ট</h2>
        <div className="relative">
          <input
            type="text"
            placeholder="সার্চ করুন"
            className="bg-gray-700 text-white placeholder-gray-400 rounded-lg pl-10 pr-4 py-2"
            value={searchTerm}
            onChange={handleSearch}
          />
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-700 table-fixed">
          <thead>
            <tr>
              <th className="px-6 py-3 text-gray-400 text-center">নাম</th>
              <th className="px-6 py-3 text-gray-400 text-center">ঠিকানা</th>
              <th className="px-6 py-3 text-gray-400 text-center">মোবাইল</th>
              <th className="px-6 py-3 text-gray-400 text-center">মোট অর্ডার</th>
              <th className="px-6 py-3 text-gray-400 text-center">একশন</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {filteredUsers.map((user) => (
              <motion.tr
                key={user.user_id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <td className="px-6 py-4 text-gray-100 text-center w-[20%]">{user.name}</td>
                <td className="px-6 py-4 text-gray-300 text-center w-[30%]">{user.address}</td>
                <td className="px-6 py-4 text-gray-300 text-center w-[15%]">{user.phone}</td>
                <td className="px-6 py-4 text-gray-300 text-center w-[15%]">{user.total_order}</td>
                <td className="px-6 py-4 text-center w-[20%]">
                  <button onClick={() => handleDeleteClick(user.customer_id)}  className="text-red-400 hover:text-red-300">
                    <Trash2 size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      </>
      ) : (
        !loadingCustomers  && (
          <div className="text-center py-10 text-gray-400">
            <FaUserAlt className="mx-auto w-16 h-16 mb-4 opacity-60" />
            <h3 className="text-lg font-semibold">কোনো কাস্টমার পাওয়া যায়নি</h3>
          </div>
        )
      )}
      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={handleConfirmDelete}
        title="কনফার্মেশন"
        message="আপনি এই কাস্টমারের তথ্য মুছে দিতে চান?"

      />
    </motion.div>
  );
};

export default UsersTable;

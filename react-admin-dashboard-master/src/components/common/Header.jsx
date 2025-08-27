import useLogout from "../hook/useLogout";

const Header = ({ title }) => {
	const { logout } = useLogout();
	return (
		<header className='bg-gray-800 bg-opacity-50 backdrop-blur-md shadow-lg border-b border-gray-700'>
  <div className='max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center'>
    <h1 className='text-xl font-semibold text-gray-100'>{title}</h1>
    <button
      onClick={logout}
      className="text-red-500 hover:text-red-700 px-4 py-2 rounded hover:bg-gray-700 transition-colors duration-200"
    >
      Logout
    </button>
  </div>
</header>
	);
};
export default Header;

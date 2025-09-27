import { FaMagnifyingGlass, FaHouse, FaCalendarDays, FaMessage, FaBell, FaUser, FaGear } from "react-icons/fa6";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md px-4 py-3 flex items-center justify-between sticky top-0 z-50">
      {/* Left: Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="/logo.png"
          alt="Logo"
          className="w-10 h-10 rounded-md shadow"
        />
        <h1 className="text-xl font-bold text-gray-700">Oh Idea!</h1>
      </div>

      {/* Center: Search Bar */}
      <div className="hidden md:flex items-center bg-gray-100 px-3 py-2 rounded-lg w-1/3">
        <FaMagnifyingGlass className="text-gray-500 mr-2" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none flex-1"
        />
      </div>

      {/* Right: Icons */}
      <div className="flex items-center space-x-5 text-gray-600 text-lg">
        <FaHouse className="cursor-pointer hover:text-blue-500" />
        <FaCalendarDays className="cursor-pointer hover:text-blue-500" />
        <FaMessage className="cursor-pointer hover:text-blue-500" />
        <FaBell className="cursor-pointer hover:text-blue-500" />
        <FaUser className="cursor-pointer hover:text-blue-500" />
        <FaGear className="cursor-pointer hover:text-blue-500" />
      </div>
    </nav>
  );
}

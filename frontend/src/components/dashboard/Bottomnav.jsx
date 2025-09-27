import { FaHome, FaUserFriends, FaPlusCircle, FaBell, FaUser } from "react-icons/fa";

export default function BottomNav({ className = "" }) {
  return (
    <div
      className={`fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around items-center h-14 shadow-md ${className}`}
    >
      <button className="flex flex-col items-center text-gray-600 hover:text-blue-600">
        <FaHome className="text-xl" />
        <span className="text-[11px]">Home</span>
      </button>

      <button className="flex flex-col items-center text-gray-600 hover:text-blue-600">
        <FaUserFriends className="text-xl" />
        <span className="text-[11px]">Network</span>
      </button>

      <button className="flex flex-col items-center text-blue-600">
        <FaPlusCircle className="text-2xl" />
        <span className="text-[11px]">Post</span>
      </button>

      <button className="flex flex-col items-center text-gray-600 hover:text-blue-600">
        <FaBell className="text-xl" />
        <span className="text-[11px]">Alerts</span>
      </button>

      <button className="flex flex-col items-center text-gray-600 hover:text-blue-600">
        <FaUser className="text-xl" />
        <span className="text-[11px]">Profile</span>
      </button>
    </div>
  );
}

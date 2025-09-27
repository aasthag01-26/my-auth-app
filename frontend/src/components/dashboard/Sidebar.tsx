import { FaUser, FaUsers, FaHandshake, FaBriefcase, FaCalendarAlt } from "react-icons/fa";

export default function Sidebar() {
  return (
    <aside className="bg-white p-4 rounded-xl shadow-md space-y-6">
      {/* Profile Card */}
      <div className="flex flex-col items-center text-center">
        <img
          src="https://i.pravatar.cc/150"
          alt="profile"
          className="w-20 h-20 rounded-full border-4 border-blue-100 mb-3"
        />
        <h3 className="text-lg font-semibold">Aastha Sharma</h3>
        <p className="text-sm text-gray-500">Founder @ StartupX</p>
        <button className="mt-3 px-4 py-1 bg-blue-500 text-white rounded-lg text-sm hover:bg-blue-600">
          View Profile
        </button>
      </div>

      {/* Quick Actions */}
      <div>
        <h4 className="text-gray-700 font-semibold mb-3">Quick Links</h4>
        <ul className="space-y-2 text-sm">
          <li className="flex items-center gap-2 text-gray-600 hover:text-blue-600 cursor-pointer">
            <FaUser /> My Connections
          </li>
          <li className="flex items-center gap-2 text-gray-600 hover:text-blue-600 cursor-pointer">
            <FaUsers /> Groups
          </li>
          <li className="flex items-center gap-2 text-gray-600 hover:text-blue-600 cursor-pointer">
            <FaHandshake /> Collaborations
          </li>
          <li className="flex items-center gap-2 text-gray-600 hover:text-blue-600 cursor-pointer">
            <FaBriefcase /> My Jobs
          </li>
          <li className="flex items-center gap-2 text-gray-600 hover:text-blue-600 cursor-pointer">
            <FaCalendarAlt /> My Events
          </li>
        </ul>
      </div>

      {/* Footer Small Note */}
      <div className="text-xs text-gray-400 text-center border-t pt-3">
        © 2025 Oh Idea!  
      </div>
    </aside>
  );
}

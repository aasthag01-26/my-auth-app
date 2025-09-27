import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Feed from "./Feed";
import Rightbar from "./Rightbar";
import BottomNav from "./BottomNav";

export default function DashboardLayout() {
  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <div className="hidden lg:block w-1/4 xl:w-1/5 overflow-y-auto p-4">
          <Sidebar />
        </div>

        {/* Feed (Scrollable center) */}
        <div className="flex-1 overflow-y-auto p-4">
          <Feed />
        </div>

        {/* Right Sidebar */}
        <div className="hidden lg:block w-1/4 xl:w-1/5 overflow-y-auto p-4">
          <Rightbar />
        </div>
      </div>

      {/* Bottom Nav (mobile only) */}
      <div className="lg:hidden">
        <BottomNav />
      </div>
    </div>
  );
}

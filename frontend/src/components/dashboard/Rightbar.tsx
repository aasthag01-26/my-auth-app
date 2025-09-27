import { FaUserPlus, FaFire } from "react-icons/fa";

export default function Rightbar() {
  const suggestions = [
    { id: 1, name: "Ankit Sharma", role: "UI/UX Designer", avatar: "https://i.pravatar.cc/150?img=31" },
    { id: 2, name: "Neha Gupta", role: "Marketing Specialist", avatar: "https://i.pravatar.cc/150?img=47" },
    { id: 3, name: "Aman Khan", role: "Full Stack Developer", avatar: "https://i.pravatar.cc/150?img=12" },
  ];

  const trending = [
    { id: 1, title: "AI Startup Pitch", likes: "1.2k" },
    { id: 2, title: "Green Energy Hackathon", likes: "940" },
    { id: 3, title: "Remote Work Collaboration Tools", likes: "730" },
  ];

  return (
    <aside className="space-y-6">
      {/* Suggested Connections */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h3 className="font-semibold text-lg mb-4">Suggested Connections</h3>
        <div className="space-y-3">
          {suggestions.map((user) => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                <div>
                  <h4 className="font-medium">{user.name}</h4>
                  <p className="text-xs text-gray-500">{user.role}</p>
                </div>
              </div>
              <button className="bg-blue-500 text-white text-sm px-3 py-1 rounded-lg flex items-center gap-1 hover:bg-blue-600">
                <FaUserPlus /> Connect
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Trending Ideas */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
          <FaFire className="text-red-500" /> Trending Ideas
        </h3>
        <ul className="space-y-3">
          {trending.map((idea) => (
            <li key={idea.id} className="flex justify-between text-sm">
              <span>{idea.title}</span>
              <span className="text-gray-500">{idea.likes} likes</span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

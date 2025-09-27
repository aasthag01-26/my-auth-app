export default function PostBox() {
  return (
    <div className="bg-white p-4 rounded-xl shadow mb-4">
      <div className="flex items-center space-x-3">
        <img
          src="https://i.pravatar.cc/40"
          alt="user"
          className="w-10 h-10 rounded-full"
        />
        <input
          type="text"
          placeholder="What's on your mind?"
          className="flex-1 px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>
      <div className="flex justify-between mt-3 text-sm text-gray-600">
        <button className="hover:text-purple-600">📷 Photo</button>
        <button className="hover:text-purple-600">🎥 Video</button>
        <button className="hover:text-purple-600">😊 Feeling</button>
      </div>
    </div>
  );
}

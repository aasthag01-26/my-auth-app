export default function Post({ user, text }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow mb-4">
      <div className="flex items-center space-x-3 mb-3">
        <img
          src="https://i.pravatar.cc/40"
          alt={user}
          className="w-10 h-10 rounded-full"
        />
        <h3 className="font-semibold">{user}</h3>
      </div>
      <p className="mb-3">{text}</p>
      <div className="flex justify-between text-sm text-gray-600">
        <button className="hover:text-purple-600">👍 Like</button>
        <button className="hover:text-purple-600">💬 Comment</button>
        <button className="hover:text-purple-600">↪️ Share</button>
      </div>
    </div>
  );
}

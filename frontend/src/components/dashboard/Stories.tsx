export default function Stories() {
  const stories = [
    { id: 1, name: "Aastha", img: "https://i.pravatar.cc/80?img=1" },
    { id: 2, name: "Rahul", img: "https://i.pravatar.cc/80?img=2" },
    { id: 3, name: "Neha", img: "https://i.pravatar.cc/80?img=3" },
  ];

  return (
    <div className="flex space-x-4 p-3 bg-white rounded-xl shadow mb-4">
      {stories.map((story) => (
        <div key={story.id} className="flex flex-col items-center">
          <img
            src={story.img}
            alt={story.name}
            className="w-14 h-14 rounded-full border-2 border-purple-500"
          />
          <p className="text-xs mt-1">{story.name}</p>
        </div>
      ))}
    </div>
  );
}

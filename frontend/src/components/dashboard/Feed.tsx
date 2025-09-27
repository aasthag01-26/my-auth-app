import Stories from "./Stories";
import PostBox from "./PostBox";
import Post from "./Post";

export default function Feed() {
  const posts = [
    { id: 1, user: "Aastha", text: "Hello! This is my first post 🚀" },
    { id: 2, user: "Rahul", text: "Loving this platform ❤️" },
  ];

  return (
    <div className="flex-1 p-4 overflow-y-auto">
      <Stories />
      <PostBox />
      {posts.map((p) => (
        <Post key={p.id} user={p.user} text={p.text} />
      ))}
    </div>
  );
}

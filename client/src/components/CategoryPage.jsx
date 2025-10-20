import { useEffect, useState } from "react";
import { useParams, Link } from "react-router";

export default function CategoryPage() {
  const { categoryName } = useParams();
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    async function fetchCategoryPosts() {
      try {
        const response = await fetch(`https://week07plantblog.onrender.com/posts/category/${categoryName}`);
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        console.error("Failed to fetch category posts:", err);
      }
    }

    fetchCategoryPosts();
  }, [categoryName]);

  return (
    <div>
      <h1>Posts in "{categoryName}"</h1>
      {posts.length === 0 ? (
        <p>No posts found in this category.</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <Link to={`/posts/${post.id}`}>{post.title}</Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

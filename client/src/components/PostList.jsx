import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function PostList(){
    const [posts, setPosts] = useState([]);

    useEffect(()=> {
        async function fetchPosts() {
            try{
                const response = await fetch ("https://week07plantblog.onrender.com/posts");
                const data = await response.json();
                setPosts(data);
            } catch (err) {
                console.error("No plants can be fetched at the moment", err);
            }
        }
        fetchPosts();
    },[]);

    return (
        <div>
      <h1>🌿 Apotheca 🌿 </h1>

      {posts.length === 0 ? (
        <p>Growing plants...</p>
      ) : (
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {posts.map((post) => (
            <li key={post.id}>
              <h2>
                <Link to={`/posts/${post.id}`}>{post.title}</Link>
              </h2>
              {post.image_url && (
                <img
                  src={post.image_url}
                  alt={post.title}
                  style={{ width: "200px", height: "auto" }}
                />
              )}
              <p>{post.category_name}</p>
              {post.body_part && (
                <p>
                  Good for:
                  {" "}
                  {post.body_part
                    .split(",")
                    .map((part, i) => (
                      <span key={i} style={{ marginRight: "5px" }}>
                        {part.trim()}
                      </span>
                    ))}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

    

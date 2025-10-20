import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [categories, setCategories] = useState([]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

 
  useEffect(() => {
    async function fetchPosts() {
      try {
        const response = await fetch("https://week07plantblog.onrender.com/posts");
        const data = await response.json();
        setPosts(data);
      } catch (err) {
        console.error("Failed to fetch posts:", err);
      }
    }
    fetchPosts();
  }, []);

  
  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await fetch("https://week07plantblog.onrender.com/categories");
        const data = await response.json();
        setCategories(data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    }
    fetchCategories();
  }, []);

  
  useEffect(() => {
    if (posts.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === posts.length - 1 ? 0 : prevIndex + 1
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [posts]);

  const currentPost = posts[currentIndex];

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
  
      <nav style={{ marginBottom: "20px", display: "flex", justifyContent: "center", gap: "20px" }}>
        <Link to="/">Home</Link>
        <Link to="/posts">Apotheca</Link>

       
        <div
          style={{ position: "relative" }}
          onMouseEnter={() => setDropdownOpen(true)}
          onMouseLeave={() => setDropdownOpen(false)}
        >
         <span style={{ cursor: "pointer" }}>Categories </span>
          {dropdownOpen && (
           <div
            style={{
              position: "absolute",
              top: "100%",
               left: 0,
               backgroundColor: "#fff",
                border: "1px solid #ccc",
                borderRadius: "5px",
                padding: "10px",
                zIndex: 1000,
                textAlign: "left",
              }}
            >
              {categories.map((cat) => (
                <div key={cat.id} style={{ marginBottom: "5px" }}>
                  <Link
                    to={`/posts/category/${cat.name}`}
                    style={{ textDecoration: "none" }}
                  >
                    {cat.name}
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </nav>

      <h1>🌿Antiqua Apothecary🌿</h1>
      {currentPost && currentPost.image_url && (
        <div>
          <Link to={`/posts/${currentPost.id}`}>
            <img
              src={currentPost.image_url}
              alt={currentPost.title}
              style={{
                width: "400px",
                height: "auto",
                borderRadius: "10px",
                boxShadow: "0 0 10px rgba(0,0,0,0.3)",
                transition: "opacity 0.5s ease-in-out",
              }}
            />
          </Link>
          <h2>{currentPost.title}</h2>
        </div>
      )}
    </div>
  );
}

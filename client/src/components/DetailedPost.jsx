import { useEffect, useState } from "react";
import { useParams } from "react-router";
import CommentForm from "./CommentForm";

export default function DetailedPost() {
  const { id } = useParams(); 
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);

  async function fetchComments() {
    try {
      const response = await fetch(`https://week07plantblog.onrender.com/comments/${id}`);
      const data = await response.json();
      setComments(data);
    } catch (err) {
      console.error("Failed to fetch comments:", err);
    }
  }

  useEffect(() => {
    async function fetchPost() {
      try {
        const response = await fetch(`https://week07plantblog.onrender.com/posts/${id}`);
        const data = await response.json();
        setPost(data);
      } catch (err) {
        console.error("Failed to fetch plant:", err);
      }
    }

    fetchPost();
    fetchComments();
  }, [id]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetchComments();
    }, 5000);
    return () => clearInterval(interval);
  }, [id]);

  const handleNewComment = (comment) => {
    setComments([comment, ...comments]);
  };

  if (!post) return <p>Loading plant info...</p>;

  return (
    <div>
      <h1>{post.title}</h1>
      {post.image_url && (
        <img src={post.image_url} alt={post.title} style={{ width: "300px" }} />
      )}
      <p>Category: {post.category_name}</p>
      {post.body_part && (
        <p>
          Affects:{" "}
          {post.body_part.split(",").map((part, i) => (
            <span key={i} style={{ marginRight: "5px" }}>
              {part.trim()}
            </span>
          ))}
        </p>
      )}
      <p>{post.content}</p>

      <h2>Comments</h2>
      <CommentForm postId={id} onNewComment={handleNewComment} />
      <ul style={{ listStyle: "none", padding: 0 }}>
        {comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment) => (
            <li key={comment.id}>
              <strong>{comment.author}</strong>: {comment.content}
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

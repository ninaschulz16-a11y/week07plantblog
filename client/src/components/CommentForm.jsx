import { useState } from "react";


export default function CommentForm({ postId, onNewComment }){

    const [author, setAuthor] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!author || !content) return;

        setLoading(true);

        try {
            const response = await fetch(`https://week07plantblog.onrender.com/comments`, {
                method: "POST",
                headers: { "Content-Type": "application/json"},
                body: JSON.stringify({post_id: postId, author, content }),
            });
            const newComment = await response.json();
            onNewComment(newComment);
            setAuthor("");
            setContent("");
        }catch (err) {
            console.error("Comment not posted")
        } finally {
            setLoading(false);
        }
    };
       return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Your name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
        style={{ display: "block", marginBottom: "10px", width: "300px" }}
      />
      <textarea
        placeholder="Your comment"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        rows={3}
        style={{ display: "block", marginBottom: "10px", width: "300px" }}
      />
      <button type="submit" disabled={loading}>
        {loading ? "Posting..." : "Post Comment"}
      </button>
    </form>
  );
}
       
    
    

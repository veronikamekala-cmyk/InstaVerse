import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
    const [posts, setPosts] = useState([]);

    const fetchPosts = () => {
        axios
            .get("http://localhost:8000/api/posts")
            .then((res) => setPosts(res.data))
            .catch((err) => console.log(err));
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    return (
        <div style={page}>

            {/* SIDEBAR */}
            <div style={sidebar}>
                <div style={logo}>✨ BlogSphere</div>

                <Link style={sideLink} to="/">🏠 Feed</Link>
                <Link style={sideLink} to="/create">✍️ Create</Link>
                <Link style={sideLink} to="/profile">👤 Profile</Link>
                <Link style={sideLink} to="/login">🔐 Login</Link>
            </div>

            {/* FEED */}
            <div style={feed}>

                <h1 style={header}>🔥 Trending Feed</h1>

                {/* ⭐ STORIES ADDED HERE */}
                <div style={storiesWrap}>
                    <div style={story}>
                        <div style={storyRing}>
                            <div style={storyAvatar}>+</div>
                        </div>
                        <span style={storyText}>Your</span>
                    </div>

                    {posts.slice(0, 6).map((post, i) => (
                        <div key={i} style={story}>
                            <div style={storyRing}>
                                <div style={storyAvatar}>
                                    {post.author?.charAt(0)?.toUpperCase() || "U"}
                                </div>
                            </div>
                            <span style={storyText}>
                                {post.author?.split(" ")[0] || "User"}
                            </span>
                        </div>
                    ))}
                </div>

                {/* POSTS */}
                {posts.map((post) => (
                    <div key={post.id} style={card}>

                        {/* USER */}
                        <div style={userRow}>
                            <div style={avatar}>
                                {post.author?.charAt(0)?.toUpperCase() || "U"}
                            </div>

                            <div>
                                <b>{post.author}</b>
                                <p style={{ fontSize: "12px", opacity: 0.6 }}>
                                    2h ago
                                </p>
                            </div>
                        </div>

                        {/* CONTENT */}
                        <h2 style={title}>{post.title}</h2>
                        <p style={content}>{post.content}</p>

                        {/* IMAGE */}
                        {post.image && (
                            <img
                                src={`http://localhost:8000${post.image}`}
                                style={image}
                            />
                        )}

                        {/* ACTIONS */}
                        <div style={actions}>
                            <button style={likeBtn}>❤️ {post.likes || 0}</button>

                            <Link to={`/post/${post.id}`} style={commentBtn}>
                                💬 Comment
                            </Link>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}

export default Home;

/* ================= PREMIUM UI ================= */

const page = {
    display: "flex",
    minHeight: "100vh",
    background: "radial-gradient(circle at top,#0f172a,#020617)",
    color: "white",
    fontFamily: "system-ui"
};

const sidebar = {
    width: "250px",
    padding: "20px",
    height: "100vh",
    position: "sticky",
    top: 0,
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(20px)",
    borderRight: "1px solid rgba(255,255,255,0.1)"
};

const logo = {
    fontSize: "20px",
    fontWeight: "800",
    marginBottom: "25px",
    background: "linear-gradient(90deg,#6366f1,#a855f7,#ec4899)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent"
};

const sideLink = {
    display: "block",
    padding: "12px",
    marginBottom: "10px",
    color: "white",
    textDecoration: "none",
    borderRadius: "12px",
    background: "rgba(255,255,255,0.06)"
};

const feed = {
    flex: 1,
    padding: "30px",
    maxWidth: "700px",
    margin: "auto"
};

const header = {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "20px"
};

const card = {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "18px",
    padding: "18px",
    marginBottom: "18px",
    backdropFilter: "blur(15px)",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)"
};

const userRow = {
    display: "flex",
    alignItems: "center",
    gap: "10px"
};

const avatar = {
    width: "42px",
    height: "42px",
    borderRadius: "50%",
    background: "linear-gradient(45deg,#6366f1,#ec4899)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold"
};

const title = {
    marginTop: "12px",
    fontSize: "18px"
};

const content = {
    opacity: 0.85,
    lineHeight: "1.5"
};

const image = {
    width: "100%",
    marginTop: "12px",
    borderRadius: "14px",
    border: "1px solid rgba(255,255,255,0.1)"
};

const actions = {
    display: "flex",
    gap: "10px",
    marginTop: "12px"
};

const likeBtn = {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid rgba(255,255,255,0.1)",
    padding: "7px 12px",
    borderRadius: "10px",
    color: "white",
    cursor: "pointer"
};

const commentBtn = {
    textDecoration: "none",
    background: "linear-gradient(90deg,#4f46e5,#7c3aed)",
    color: "white",
    padding: "7px 12px",
    borderRadius: "10px",
    fontWeight: "500"
};

/* ⭐ STORIES STYLES */
const storiesWrap = {
    display: "flex",
    gap: "15px",
    overflowX: "auto",
    padding: "15px 5px",
    marginBottom: "20px"
};

const story = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    minWidth: "70px"
};

const storyRing = {
    width: "62px",
    height: "62px",
    borderRadius: "50%",
    padding: "2px",
    background: "linear-gradient(45deg,#ff00cc,#6366f1,#00f5ff)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
};

const storyAvatar = {
    width: "100%",
    height: "100%",
    borderRadius: "50%",
    background: "#0b1220",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold"
};

const storyText = {
    fontSize: "12px",
    marginTop: "6px",
    opacity: 0.7
};
import { useState } from "react";
import axios from "axios";

function CreatePost() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [image, setImage] = useState(null);

    const createPost = async () => {
        const formData = new FormData();
        formData.append("title", title);
        formData.append("content", content);
        formData.append("author", localStorage.getItem("email") || "User");
        if (image) formData.append("image", image);

        const token = localStorage.getItem("token");

        await axios.post("http://localhost:8000/api/posts", formData, {
            headers: {
                Authorization: token,
                "Content-Type": "multipart/form-data",
            },
        });

        alert("✨ Post Created Successfully!");
        setTitle("");
        setContent("");
        setImage(null);
    };

    return (
        <div style={page}>

            <div style={card}>
                <h2 style={titleStyle}>📸 Create New Post</h2>

                <input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    style={input}
                />

                <textarea
                    placeholder="Write something amazing..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    style={textarea}
                />

                {/* IMAGE UPLOAD */}
                <input
                    type="file"
                    onChange={(e) => setImage(e.target.files[0])}
                    style={file}
                />

                <button onClick={createPost} style={btn}>
                    🚀 Publish Post
                </button>
            </div>

        </div>
    );
}

export default CreatePost;

/* ================= STYLE ================= */

const page = {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg,#0f172a,#111827,#0b1220)",
    fontFamily: "system-ui"
};

const card = {
    maxWidth: "500px",
    margin: "40px auto",
    background: "white",
    borderRadius: "20px",
    padding: "20px",
    border: "1px solid #fbcfe8",
    boxShadow: "0 10px 30px rgba(236,72,153,0.15)"
};

const titleStyle = {
    marginBottom: "15px"
};

const input = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "10px",
    border: "none",
    outline: "none"
};

const textarea = {
    width: "100%",
    padding: "10px",
    height: "100px",
    marginBottom: "10px",
    borderRadius: "10px",
    border: "none",
    outline: "none"
};

const file = {
    marginBottom: "10px"
};

const btn = {
    width: "100%",
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(90deg,#6366f1,#a855f7)",
    color: "white",
    fontWeight: "600",
    cursor: "pointer"
};
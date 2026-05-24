import { useEffect, useState } from "react";
import axios from "axios";

function PostDetails() {

    const postId = window.location.pathname.split("/")[2];

    const [comments, setComments] = useState([]);
    const [text, setText] = useState("");

    const user = localStorage.getItem("email");

    const fetchComments = () => {

        axios
            .get(`http://localhost:8000/api/comments/${postId}`)
            .then(res => setComments(res.data));
    };

    useEffect(() => {
        fetchComments();
    }, []);

    const addComment = async () => {

        await axios.post(
            `http://localhost:8000/api/comments/${postId}`,
            {
                user,
                text
            }
        );

        setText("");
        fetchComments();
    };

    return (
        <div style={{ padding: "20px" }}>

            <h1>💬 Comments</h1>

            {/* INPUT BOX */}
            <div style={boxStyle}>

                <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Write a comment..."
                    style={inputStyle}
                />

                <button onClick={addComment} style={btnStyle}>
                    Post
                </button>

            </div>

            {/* COMMENTS LIST */}
            {comments.map((c) => (
                <div key={c.id} style={cardStyle}>

                    <b>👤 {c.user}</b>
                    <p>{c.text}</p>

                </div>
            ))}

        </div>
    );
}

/* STYLES */

const boxStyle = {
    display: "flex",
    gap: "10px",
    marginBottom: "20px"
};

const inputStyle = {
    flex: 1,
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
};

const btnStyle = {
    padding: "10px 15px",
    border: "none",
    background: "#4f46e5",
    color: "white",
    borderRadius: "8px",
    cursor: "pointer"
};

const cardStyle = {
    background: "#fff",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
};

export default PostDetails;
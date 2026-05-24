import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Reels() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8000/api/posts")
            .then(res => setPosts(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div style={container}>

            {posts.map((post) => (
                <div key={post.id} style={reel}>

                    {/* IMAGE / VIDEO AREA */}
                    <img
                        src={`http://localhost:8000${post.image}`}
                        style={media}
                    />

                    {/* OVERLAY */}
                    <div style={overlay}>

                        <div style={bottom}>
                            <h2 style={{ margin: 0 }}>{post.title}</h2>
                            <p style={{ opacity: 0.8 }}>{post.content}</p>

                            <div style={actions}>
                                <button style={btn}>❤️ {post.likes || 0}</button>

                                <Link to={`/post/${post.id}`} style={btn}>
                                    💬
                                </Link>
                            </div>
                        </div>

                    </div>

                </div>
            ))}
        </div>
    );
}

export default Reels;
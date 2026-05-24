import { useEffect, useState } from "react";
import axios from "axios";

function Profile() {
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        axios.get("http://localhost:8000/api/posts")
            .then(res => setPosts(res.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <div style={page}>

            {/* HEADER */}
            <div style={headerCard}>

                <div style={avatar}>U</div>

                <div style={{ flex: 1 }}>
                    <h2 style={{ margin: 0 }}>Your Profile</h2>
                    <p style={{ opacity: 0.7, marginTop: 4 }}>@user123</p>

                    <div style={stats}>
                        <div><b>{posts.length}</b><br />Posts</div>
                        <div><b>120</b><br />Followers</div>
                        <div><b>80</b><br />Following</div>
                    </div>
                </div>

            </div>

            {/* GRID */}
            <div style={grid}>
                {posts.map((p) => (
                    <div key={p.id} style={gridItem}>
                        {p.image ? (
                            <img
                                src={`http://localhost:8000${p.image}`}
                                alt="post"
                                style={img}
                            />
                        ) : (
                            <div style={noImg}>
                                {p.title}
                            </div>
                        )}
                    </div>
                ))}
            </div>

        </div>
    );
}

export default Profile;

/* ================= PREMIUM INSTAGRAM STYLE ================= */

const page = {
    minHeight: "100vh",
    padding: "25px",
    background: "radial-gradient(circle at top,#0f172a,#020617)",
    color: "white",
    fontFamily: "system-ui"
};

const headerCard = {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "20px",
    borderRadius: "18px",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.1)",
    backdropFilter: "blur(15px)",
    marginBottom: "20px"
};

const avatar = {
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    background: "linear-gradient(45deg,#6366f1,#ec4899)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: "bold"
};

const stats = {
    display: "flex",
    gap: "25px",
    marginTop: "10px",
    fontSize: "14px"
};

const grid = {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "10px"
};

const gridItem = {
    width: "100%",
    aspectRatio: "1/1",
    borderRadius: "12px",
    overflow: "hidden",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)"
};

const img = {
    width: "100%",
    height: "100%",
    objectFit: "cover"
};

const noImg = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    height: "100%",
    fontSize: "14px",
    opacity: 0.7
};
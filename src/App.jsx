import { useState } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CreatePost from "./pages/CreatePost";
import Profile from "./pages/Profile";

function App() {
  const [active, setActive] = useState("home");

  return (
    <BrowserRouter>
      <div style={app}>

        {/* SIDEBAR */}
        <div style={sidebar}>

          <div style={logo}>✨ InstaVerse</div>

          <Link onClick={() => setActive("home")} style={link(active === "home")} to="/">🏠 Home</Link>
          <Link onClick={() => setActive("create")} style={link(active === "create")} to="/create">➕ Create</Link>
          <Link onClick={() => setActive("profile")} style={link(active === "profile")} to="/profile">👤 Profile</Link>
          <Link onClick={() => setActive("login")} style={link(active === "login")} to="/login">🔐 Login</Link>

        </div>

        {/* MAIN AREA */}
        <div style={main}>

          {/* TOP BAR */}
          <div style={topbar}>
            <input placeholder="Search posts..." style={search} />
            <div style={user}>@user</div>
          </div>

          {/* PAGE CONTENT */}
          <div style={content}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/create" element={<CreatePost />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </div>

        </div>

      </div>
    </BrowserRouter>
  );
}

export default App;

/* ================= 💖 ELEGANT LIGHT PINK UI ================= */

const app = {
  display: "flex",
  minHeight: "100vh",
  background: "linear-gradient(135deg,#fff1f2,#ffe4e6,#fdf2f8)",
  color: "#111827",
  fontFamily: "system-ui"
};

/* SIDEBAR */
const sidebar = {
  width: "240px",
  padding: "20px",
  background: "rgba(255,255,255,0.8)",
  backdropFilter: "blur(20px)",
  borderRight: "1px solid #fbcfe8"
};

const logo = {
  fontSize: "20px",
  fontWeight: "900",
  marginBottom: "25px",
  background: "linear-gradient(90deg,#ec4899,#f472b6,#fb7185)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent"
};

const link = (active) => ({
  display: "block",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "12px",
  textDecoration: "none",
  fontWeight: "500",
  color: active ? "white" : "#be185d",
  background: active
    ? "linear-gradient(90deg,#ec4899,#f472b6)"
    : "#fff1f2",
  boxShadow: "0 4px 10px rgba(236,72,153,0.15)"
});

/* MAIN */
const main = {
  flex: 1,
  display: "flex",
  flexDirection: "column"
};

/* TOPBAR */
const topbar = {
  display: "flex",
  justifyContent: "space-between",
  padding: "15px 20px",
  background: "rgba(255,255,255,0.9)",
  backdropFilter: "blur(15px)",
  borderBottom: "1px solid #fbcfe8"
};

const search = {
  width: "60%",
  padding: "10px",
  borderRadius: "12px",
  border: "1px solid #f9a8d4",
  outline: "none"
};

const user = {
  padding: "8px 12px",
  background: "#ffe4e6",
  borderRadius: "12px",
  color: "#be185d",
  fontWeight: "500"
};

const content = {
  padding: "20px"
};
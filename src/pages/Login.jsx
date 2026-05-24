import { useState } from "react";
import axios from "axios";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async () => {

        if (!email || !password) {
            alert("Please fill all fields");
            return;
        }

        try {

            const res = await axios.post(
                "http://localhost:8000/api/auth/login",
                {
                    email,
                    password
                }
            );

            // backend sends { token, email }
            if (res.data.token) {

                localStorage.setItem("token", res.data.token);
                localStorage.setItem("email", res.data.email);

                alert("Login Successful 🚀");

            } else {
                alert(res.data); // "User not found" / "Wrong Password"
            }

        } catch (err) {

            console.log(err);
            alert("Server Error / Login Failed");
        }
    };

    return (
        <div style={{ padding: "20px", maxWidth: "400px", margin: "auto" }}>

            <h1>Login</h1>

            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={inputStyle}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={inputStyle}
            />

            <button onClick={handleLogin} style={btnStyle}>
                Login
            </button>

        </div>
    );
}

/* STYLES */
const inputStyle = {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc"
};

const btnStyle = {
    width: "100%",
    padding: "10px",
    background: "#4f46e5",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
};

export default Login;
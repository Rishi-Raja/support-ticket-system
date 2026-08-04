import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import './Login.css'
function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const login = async () => {
        try {
            const res = await API.post("/auth/login", {
                username,
                password
            });

            localStorage.setItem(
                "token",
                res.data.token
            );
            navigate("/");
        }
        catch (error) {
            alert("Invalid Login");
        }
    }
    return (
        <div className="login-container">
            <h2>Login</h2>
            <input
                placeholder="Username"
                onChange={(e) => setUsername(e.target.value)}
            />
            <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={login}>
                Login
            </button>
        </div>
    )
}
export default Login;
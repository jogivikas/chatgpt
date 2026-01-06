import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MyContext } from "./MyContext";
import "./Login.css";

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);
    const { setUser } = useContext(MyContext);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, password }),
            });
            const data = await res.json();

            if (res.ok) {
                setUser(data);
                localStorage.setItem("user", JSON.stringify(data));
                navigate("/");
            } else {
                setError(data.error || "Something went wrong!"); // Updated error message
            }
        } catch (err) {
            console.error(err);
            setError("Unable to connect to server"); // Updated error message
        }
    };

    return (
        <div className="login-container">
            <div className="login-wrapper">
                <h1 className="login-title">Welcome Back</h1>
                <p className="login-subtitle">Log in to continue your AI journey</p>
                <form onSubmit={handleLogin} className="login-form">
                    <input
                        type="text"
                        placeholder="Username"
                        className="login-input"
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="login-input"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <button type="submit" className="login-button">
                        Log In
                    </button>
                    {error && <span className="error-msg">{error}</span>}
                </form>
                <p className="login-footer">
                    Don't have an account? <Link to="/signup">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;

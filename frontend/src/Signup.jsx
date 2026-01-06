import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css"; // Reusing Login styles for consistency

const Signup = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [error, setError] = useState(false);
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:8080/api/auth/signup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ username, email, password }),
            });

            const data = await res.json();

            if (res.ok) {
                navigate("/login");
            } else {
                setError(data.error || "Something went wrong!");
            }
        } catch (err) {
            console.error(err);
            setError("Unable to connect to server");
        }
    };

    return (
        <div className="login-container">
            <div className="login-wrapper">
                <h1 className="login-title">Create Account</h1>
                <p className="login-subtitle">Join us and start your AI journey</p>
                <form onSubmit={handleSignup} className="login-form">
                    <input
                        type="text"
                        placeholder="Username"
                        className="login-input"
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email (Optional)"
                        className="login-input"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="login-input"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="login-button">
                        Sign Up
                    </button>
                    {error && <span className="error-msg">{error}</span>}
                </form>
                <p className="login-footer">
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;

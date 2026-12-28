
import { useState } from "react";
import { Headset, Lock, Mail, Eye, EyeOff } from "lucide-react";
import api from "../services/api";
import "./Login.css";

function Login({ onLogin }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await api.post("/auth/login", {
                email: email.trim(),
                password,
            });

            const data = response.data;

            if (!data.accessToken) {
                throw new Error("Login response did not contain an access token.");
            }

            localStorage.setItem("accessToken", data.accessToken);

            localStorage.setItem(
                "authUser",
                JSON.stringify({
                    name: data.name,
                    email: data.email,
                    role: data.role,
                })
            );

            onLogin();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.message ||
                "Unable to log in. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">

                <div className="login-logo">
                    <div className="login-logo-icon">
                        <Headset size={28} />
                    </div>
                    <h1>HelpDesk</h1>
                </div>

                <div className="login-heading">
                    <h2>Welcome Back</h2>
                    <p>Sign in to access your HelpDesk workspace.</p>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="login-field">
                        <label htmlFor="email">Email Address</label>

                        <div className="login-input-wrapper">
                            <Mail size={18} />

                            <input
                                id="email"
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                autoComplete="username"
                                required
                            />
                        </div>
                    </div>

                    <div className="login-field">
                        <label htmlFor="password">Password</label>

                        <div className="login-input-wrapper">
                            <Lock size={18} />

                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                autoComplete="current-password"
                                required
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={
                                    showPassword ? "Hide password" : "Show password"
                                }
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="login-error" role="alert">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                </form>

                <p className="login-footer">
                    Secure HelpDesk Ticket Management System
                </p>

            </div>
        </div>
    );
}

export default Login;

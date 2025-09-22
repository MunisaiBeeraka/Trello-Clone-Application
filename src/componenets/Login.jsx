import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import Header from './Header';

function Login() {
    const [error, setError] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        const theme = localStorage.getItem("theme");

        localStorage.clear();

        if (theme !== null) {
            localStorage.setItem("theme", theme);
        }

        const username = e.target.username.value.trim();
        const email = e.target.email.value.trim();
        const password = e.target.password.value.trim();

        const usernameRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/;
        if (!usernameRegex.test(username)) {
            setError("⚠️ Username must contain at least 1 uppercase, 1 lowercase, and 1 digit.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            setError("⚠️ Please enter a valid email address.");
            return;
        }

        const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).+$/;
        if (!passwordRegex.test(password)) {
            setError("⚠️ Password must contain 1 uppercase, 1 lowercase, and 1 special character.");
            return;
        }

        localStorage.setItem("username", username);

        navigate("/dashboard");
    };

    return (
        <>
            <div className='login_main_card'>
                <Header />
                <main className='login_card'>
                    <h2>Welcome back</h2>
                    <p>Login to your Kanban board.</p>

                    <form onSubmit={handleSubmit}>
                        <label htmlFor='username'>Username</label>
                        <input type="text" id='username' placeholder='Enter your username' title='Enter username.......' required />

                        <label htmlFor='email'>Email</label>
                        <input type="email" id='email' placeholder='Demo01@gmail.in' title='Enter your email.......' required />

                        <label htmlFor='password'>Password</label>
                        <div className="input_wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                id="password"
                                title='Enter your password.......'
                                placeholder="Demo$01"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                            {password && (
                                <span className="eye-icon"
                                    onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ? "🙈" : "👁️"}
                                </span>
                            )}
                        </div>

                        <p style={{ color: "red", fontSize: "14px", marginBottom: "10px" }}>{error}</p>

                        <button type="submit">Sign in</button>
                        <small>Tip: use Demo01@gmail.in / Demo$01 or any valid values.</small>
                    </form>
                </main>
            </div>
        </>
    );
}

export default Login;

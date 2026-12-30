
import { useState } from "react";
import { login } from "./AuthService";
import "./Auth.css";

function Login({ onSwitch, onLoginSuccess }) {
  const [email, setEmail] = useState(
    localStorage.getItem("savedEmail") || ""
  );

  const [password, setPassword] = useState("");
  const [rememberEmail, setRememberEmail] = useState(
    Boolean(localStorage.getItem("savedEmail"))
  );

  const [showPassword, setShowPassword] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();

    setEmailError("");
    setPasswordError("");
    setServerError("");

    let valid = true;

    if (!email.trim()) {
      setEmailError("Email is required");
      valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setEmailError("Enter a valid email");
      valid = false;
    }

    if (!password) {
      setPasswordError("Password is required");
      valid = false;
    }

    if (!valid) return;

    if (rememberEmail) {
      localStorage.setItem("savedEmail", email.trim());
    } else {
      localStorage.removeItem("savedEmail");
    }

    try {
      setLoading(true);

      const data = await login({
        email: email.trim(),
        password,
      });

      if (!data.token) {
        throw new Error("Authentication token missing from server");
      }

      localStorage.setItem("authToken", data.token);

      onLoginSuccess(data);
    } catch (error) {
      setServerError(
        error.message === "Failed to fetch"
          ? "Cannot connect to server. Check backend."
          : error.message
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="brand">Spotify Lite 🎵</h1>
        <h2>Log in</h2>

        <p className="auth-subtitle">
          Welcome back! Log in to continue.
        </p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            {emailError && (
              <p className="error-message">{emailError}</p>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="show-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>

            {passwordError && (
              <p className="error-message">{passwordError}</p>
            )}
          </div>

          <label className="remember-option">
            <input
              type="checkbox"
              checked={rememberEmail}
              onChange={(e) => setRememberEmail(e.target.checked)}
            />
            Remember my email
          </label>

          {serverError && (
            <p className="error-message">{serverError}</p>
          )}

          <button
            type="submit"
            className="auth-button"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account?
          <button type="button" onClick={onSwitch}>
            Sign up
          </button>
        </p>
      </div>
    </div>
  );
}

export default Login;

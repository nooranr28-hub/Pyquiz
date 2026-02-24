import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import PopupModal from "../components/PopupModal";
import { USERNAME_REGEX, validatePassword, validateUsername } from "../utils/authValidation";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [popup, setPopup] = useState({
    isOpen: false,
    type: "info",
    title: "",
    message: "",
    redirectTo: null,
  });
  const navigate = useNavigate();

  const openPopup = (title, message, type = "info", redirectTo = null) => {
    setPopup({ isOpen: true, title, message, type, redirectTo });
  };

  const closePopup = () => {
    const nextPath = popup.redirectTo;
    setPopup({
      isOpen: false,
      type: "info",
      title: "",
      message: "",
      redirectTo: null,
    });

    if (nextPath) {
      navigate(nextPath);
    }
  };

  const validateForm = () => {
    const nextErrors = {
      username: validateUsername(username.trim()),
      password: validatePassword(password),
    };

    const cleanedErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, value]) => value)
    );

    setErrors(cleanedErrors);
    return Object.keys(cleanedErrors).length === 0;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    const rawUser = localStorage.getItem("user");

    if (!rawUser) {
      openPopup("No Account Found", "Please register before logging in.", "error");
      return;
    }

    let user;
    try {
      user = JSON.parse(rawUser);
    } catch {
      openPopup("Account Data Error", "Saved account data is invalid. Register again.", "error");
      return;
    }

    if (user.username === username.trim() && user.password === password) {
      openPopup("Login Successful", "Welcome back to Python Quiz Hub.", "success", "/home");
      return;
    }

    openPopup("Login Failed", "Invalid username or password.", "error");
  };

  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
    setErrors((prev) => ({ ...prev, username: "" }));
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
    setErrors((prev) => ({ ...prev, password: "" }));
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo-mark">
            <span>Py</span>
          </div>
          <h1>
            <span>PYTHON</span> QUIZ HUB
          </h1>
          <p>Sharpen your Python skills with focused challenges.</p>
        </div>

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="form-field">
            <label htmlFor="username">USERNAME</label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              placeholder="Username"
              value={username}
              onChange={handleUsernameChange}
              required
              pattern={USERNAME_REGEX.source}
              title="Use 3-20 letters, numbers, or underscore."
            />
            {errors.username && <span className="form-error">{errors.username}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="password">PASSWORD</label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
              required
              minLength={6}
              title="Password must be at least 6 characters."
            />
            {errors.password && <span className="form-error">{errors.password}</span>}
          </div>

          <button type="submit">LOGIN</button>

          <p className="auth-meta">
            <button
              type="button"
              className="auth-link-button"
              onClick={() =>
                openPopup(
                  "Reset Password",
                  "Password reset is not available yet. Please contact support.",
                  "info"
                )
              }
            >
              Forgot Password
            </button>
            <span>|</span>
            <Link to="/register">Create Account</Link>
          </p>
        </form>
      </div>

      <PopupModal
        isOpen={popup.isOpen}
        type={popup.type}
        title={popup.title}
        message={popup.message}
        onClose={closePopup}
      />
    </div>
  );
}

export default Login;

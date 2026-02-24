import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PopupModal from "../components/PopupModal";
import {
  EMAIL_REGEX,
  PHONE_REGEX,
  USERNAME_REGEX,
  validateEmail,
  validatePassword,
  validatePhone,
  validateUsername,
} from "../utils/authValidation";

function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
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
      email: validateEmail(email.trim()),
      phone: validatePhone(phone.trim()),
      password: validatePassword(password),
    };

    const cleanedErrors = Object.fromEntries(
      Object.entries(nextErrors).filter(([, value]) => value)
    );

    setErrors(cleanedErrors);
    return Object.keys(cleanedErrors).length === 0;
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const rawUser = localStorage.getItem("user");

    if (rawUser) {
      try {
        const existingUser = JSON.parse(rawUser);
        if (existingUser.username === username.trim() || existingUser.email === email.trim()) {
          openPopup("Account Exists", "Username or email is already registered.", "error");
          return;
        }
      } catch {
        openPopup("Account Data Error", "Existing saved account is invalid.", "error");
        return;
      }
    }

    localStorage.setItem(
      "user",
      JSON.stringify({
        username: username.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        password,
      })
    );

    openPopup("Registration Successful", "Your account has been created.", "success", "/");
  };

  const handleFieldChange = (field, value, setValue) => {
    setValue(value);
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo-mark">
            <span>Py</span>
          </div>
          <h1>
            <span>CREATE</span> ACCOUNT
          </h1>
          <p>Register to save your profile and start all quiz levels.</p>
        </div>

        <form className="auth-form" onSubmit={handleRegister}>
          <div className="form-field">
            <label htmlFor="register-username">USERNAME</label>
            <input
              id="register-username"
              type="text"
              autoComplete="username"
              placeholder="Username"
              value={username}
              onChange={(e) => handleFieldChange("username", e.target.value, setUsername)}
              required
              pattern={USERNAME_REGEX.source}
              title="Use 3-20 letters, numbers, or underscore."
            />
            {errors.username && <span className="form-error">{errors.username}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="register-email">EMAIL</label>
            <input
              id="register-email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => handleFieldChange("email", e.target.value, setEmail)}
              required
              pattern={EMAIL_REGEX.source}
              title="Enter a valid email address."
            />
            {errors.email && <span className="form-error">{errors.email}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="register-phone">PHONE NUMBER</label>
            <input
              id="register-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+1 555 123 4567"
              value={phone}
              onChange={(e) => handleFieldChange("phone", e.target.value, setPhone)}
              required
              pattern={PHONE_REGEX.source}
              title="Enter 10-15 digits. You can include +, spaces, (), -."
            />
            {errors.phone && <span className="form-error">{errors.phone}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="register-password">PASSWORD</label>
            <input
              id="register-password"
              type="password"
              autoComplete="new-password"
              placeholder="Password"
              value={password}
              onChange={(e) => handleFieldChange("password", e.target.value, setPassword)}
              required
              minLength={6}
              title="At least 6 characters with letters and numbers."
            />
            {errors.password && <span className="form-error">{errors.password}</span>}
          </div>

          <button type="submit">REGISTER</button>

          <p className="auth-meta">
            <span>Already have an account?</span>
            <span>|</span>
            <Link to="/">Login</Link>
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

export default Register;

// =============================================
// FILE: src/pages/auth/Register.jsx
// =============================================
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { adminRegister } from "../../services/api"; // ✅ Only one import needed

const Register = () => {
  const navigate = useNavigate(); // ✅ Added navigation hook
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmPassword: "",
    role: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError(""); // Clear error on input change
  };

  const validateForm = () => {
    const { name, email, phoneNumber, password, confirmPassword, role } =
      formData;

    if (
      !name ||
      !email ||
      !phoneNumber ||
      !password ||
      !confirmPassword ||
      !role
    ) {
      setError("All fields are required");
      return false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address");
      return false;
    }

    // Phone number validation (basic)
    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phoneNumber)) {
      setError("Phone number must be 10 digits");
      return false;
    }

    // Password validation
    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return false;
    }

    // Confirm password validation
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      // ✅ Use single API function for all registrations
      // The role field in formData will determine admin or superadmin
      const response = await adminRegister(formData);
      console.log("Registration response:", response.data);

      setSuccess("Registration successful! Redirecting to login...");

      // Reset form and redirect to login
      setTimeout(() => {
        setFormData({
          name: "",
          email: "",
          phoneNumber: "",
          password: "",
          confirmPassword: "",
          role: "",
        });
        navigate("/login"); // ✅ Redirect to login page
      }, 2000);
    } catch (err) {
      console.error("Registration error:", err);
      setError(
        err.response?.data?.error ||
          err.message ||
          "Registration failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        flex
        min-h-screen
        p-4
        bg-gray-100
        items-center justify-center
      "
    >
      <div
        className="
          w-full max-w-md
          p-8
          bg-white
          rounded-lg
          shadow-lg
        "
      >
        {/* Logo */}
        <div
          className="
            mb-8
            text-center
          "
        >
          <h1
            className="
              text-4xl font-bold
            "
          >
            <span
              className="
                text-red-500
              "
            >
              Z
            </span>
            <span
              className="
                text-yellow-500
              "
            >
              enzio
            </span>
          </h1>
        </div>

        <h2
          className="
            mb-6
            text-2xl font-semibold text-gray-800 text-center
          "
        >
          Admin Registration
        </h2>

        {/* Error Message */}
        {error && (
          <div
            className="
              mb-4 p-3
              text-red-600 text-sm
              bg-red-50
              border border-red-200 rounded-md
            "
          >
            {error}
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div
            className="
              mb-4 p-3
              text-green-600 text-sm
              bg-green-50
              border border-green-200 rounded-md
            "
          >
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Name Input */}
          <div
            className="
              mb-4
            "
          >
            <input
              type="text"
              name="name"
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
              required
              className="
                w-full
                px-4 py-3
                border border-gray-300 rounded-md
                focus:outline-none focus:ring-2 focus:ring-red-500
              "
            />
          </div>

          {/* Email Input */}
          <div
            className="
              mb-4
            "
          >
            <input
              type="email"
              name="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={handleChange}
              required
              className="
                w-full
                px-4 py-3
                border border-gray-300 rounded-md
                focus:outline-none focus:ring-2 focus:ring-red-500
              "
            />
          </div>

          {/* Phone Number Input */}
          <div
            className="
              mb-4
            "
          >
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Enter phone number"
              value={formData.phoneNumber}
              onChange={handleChange}
              required
              maxLength="10"
              className="
                w-full
                px-4 py-3
                border border-gray-300 rounded-md
                focus:outline-none focus:ring-2 focus:ring-red-500
              "
            />
          </div>

          {/* Password Input */}
          <div
            className="
              mb-4
              relative
            "
          >
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
              required
              className="
                w-full
                px-4 py-3 pr-12
                border border-gray-300 rounded-md
                focus:outline-none focus:ring-2 focus:ring-red-500
              "
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="
                text-gray-400
                absolute right-3 top-1/2 transform -translate-y-1/2
              "
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Confirm Password Input */}
          <div
            className="
              mb-4
              relative
            "
          >
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
              required
              className="
                w-full
                px-4 py-3 pr-12
                border border-gray-300 rounded-md
                focus:outline-none focus:ring-2 focus:ring-red-500
              "
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="
                text-gray-400
                absolute right-3 top-1/2 transform -translate-y-1/2
              "
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>

          {/* Role Dropdown */}
          <div
            className="
              mb-6
            "
          >
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
              className="
                w-full
                px-4 py-3
                bg-white
                border border-gray-300 rounded-md
                focus:outline-none focus:ring-2 focus:ring-red-500
              "
            >
              <option value="">Select Role</option>
              <option value="superadmin">Super Admin</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              py-3
              text-white font-semibold
              bg-red-500
              rounded-md
              hover:bg-red-600 transition disabled:opacity-50
            "
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        {/* Login Link */}
        <div
          className="
            mt-6
            text-center
          "
        >
          <p
            className="
              text-sm text-gray-600
            "
          >
            Already have an account?{" "}
            <Link
              to="/login"
              className="
                text-red-500 font-medium
                hover:text-red-600
              "
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

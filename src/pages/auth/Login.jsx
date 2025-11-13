// =============================================
// FILE: src/pages/auth/Login.jsx
// =============================================
import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { adminLogin } from "../../services/api";
import { Link } from "lucide-react";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(""); // 👈 added role state
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      console.log({ email, password, role });

      const response = await adminLogin(email, password, role);
      console.log("Login response:", response.data);

      // Extract correct data
      const user = response.data?.data?.user;
      if (!user) throw new Error("User data missing in response");

      const { id: adminId, email: adminEmail, role: returnedRole } = user;

      if (!returnedRole)
        throw new Error("Role information missing from server response");

      // Store in localStorage
      localStorage.setItem("adminId", adminId);
      localStorage.setItem("adminEmail", adminEmail);
      localStorage.setItem("adminRole", returnedRole);

      // Redirect or trigger callback
      onLogin(returnedRole);
    } catch (err) {
      console.error("Login error:", err);
      setError(
        err.response?.data?.error ||
          err.message ||
          "Invalid credentials or role",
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
          Admin Login
        </h2>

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

        <form onSubmit={handleSubmit}>
          {/* Email Input */}
          <div
            className="
              mb-4
            "
          >
            <input
              type="email"
              placeholder="Enter admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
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
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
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

          {/* Role Input (Dropdown or Text Input) */}
          <div
            className="
              mb-4
            "
          >
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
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
              <option value="1">Super Admin</option>
              <option value="2">Manager</option>
              <option value="3">Staff</option>
            </select>
          </div>

          {/* Forgot Password */}
          {/* <div className="text-right mb-6">
            <button
              type="button"
              className="text-sm text-red-500 hover:text-red-600 font-medium"
            >
              Forgot Password...
            </button>
          </div> */}

          {/* Submit */}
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
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Registration Link */}
          <div
            className="
              mt-4
              text-center
            "
          >
            <p
              className="
                text-sm text-gray-600
              "
            >
              Don't have an account?{" "}
              <a
                href="/register"
                className="
                  text-red-500 font-medium
                  hover:text-red-600
                "
              >
                Register here
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

// // =============================================
// // FILE: src/pages/auth/Login.jsx
// // =============================================
// import React, { useState } from 'react';
// import { Eye, EyeOff } from 'lucide-react';
// import { adminLogin } from '../../services/api';

// const Login = ({ onLogin }) => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');

//     try {
//       const response = await adminLogin(email, password);
//       localStorage.setItem('adminId', response.data.adminId);
//       localStorage.setItem('adminEmail', response.data.email);
//       onLogin();
//     } catch (err) {
//       setError(err.response?.data?.error || 'Invalid email or password');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
//       <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
//         <div className="text-center mb-8">
//           <h1 className="text-4xl font-bold">
//             <span className="text-red-500">Z</span>
//             <span className="text-yellow-500">enzio</span>
//           </h1>
//         </div>

//         <h2 className="text-2xl font-semibold text-gray-800 text-center mb-6">
//           Admin Login
//         </h2>

//         {error && (
//           <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 rounded-md text-sm">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="mb-4">
//             <input
//               type="email"
//               placeholder="Enter admin email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
//             />
//           </div>

//           <div className="mb-2 relative">
//             <input
//               type={showPassword ? 'text' : 'password'}
//               placeholder="Enter password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//               className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 pr-12"
//             />
//             <button
//               type="button"
//               onClick={() => setShowPassword(!showPassword)}
//               className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//             >
//               {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//             </button>
//           </div>

//           <div className="text-right mb-6">
//             <button type="button" className="text-sm text-red-500 hover:text-red-600 font-medium">
//               Forgot Password...
//             </button>
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-md transition disabled:opacity-50"
//           >
//             {loading ? 'Logging in...' : 'Login'}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Login;

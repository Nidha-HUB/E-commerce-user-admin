import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../slices/authSlice.js";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  // Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setMessage("");
  };

  // Login submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    // Empty field validation
    if (!formData.email.trim() || !formData.password) {
      setMessage("Please fill all fields");
      return;
    }

    try {
      await dispatch(login(formData)).unwrap();

      // Login success
      navigate("/", { replace: true });
    } catch (err) {
      // Login failed
      setMessage(
        typeof err === "string"
          ? err
          : err?.message || "Invalid email or password"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf6f1] px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-[#332823] mb-2">
          Welcome Back!
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Login to continue shopping
        </p>

        <form onSubmit={handleSubmit}>
          {/* EMAIL */}
          <div className="mb-5">
            <label className="block text-[#49352e] mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border border-[#eee3da] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#b9877d]"
            />
          </div>

          {/* PASSWORD */}
          <div className="mb-5">
            <label className="block text-[#49352e] mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full border border-[#eee3da] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#b9877d]"
            />
          </div>

          {/* ERROR MESSAGE */}
          {message && (
            <p className="text-red-500 text-sm text-center mb-4">
              {message}
            </p>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#b9877d] hover:bg-[#765149] text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        {/* REGISTER LINK */}
        <p className="text-center text-gray-600 mt-6">
          Don't have an account?
          <Link
            to="/register"
            className="text-[#b9877d] font-semibold ml-1 hover:text-[#765149] hover:underline"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;

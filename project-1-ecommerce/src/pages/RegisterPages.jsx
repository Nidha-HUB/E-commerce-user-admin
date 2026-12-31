import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../slices/authSlice.js";

function Register() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !confirmPassword
    ) {
      setMessage("Please fill all fields");
      return;
    }

    if (formData.password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    if (formData.password.length < 6) {
      setMessage("Password must contain at least 6 characters");
      return;
    }

    try {
      await dispatch(register(formData)).unwrap();

      alert("Registration successful!");

      navigate("/login");

    } catch (err) {
      setMessage(err.message || "Registration failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf6f1] px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        <h1 className="text-3xl font-bold text-center text-[#382820] mb-2">
          Create Account
        </h1>

        <p className="text-center text-[#77716e] mb-8">
          Join us and discover something beautiful!
        </p>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <div className="mb-5">

            <label className="block text-[#49362e] mb-2">
              Full Name
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full border border-[#eadfd9] bg-[#e8f0fe] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#c18b80]"
            />

          </div>

          {/* EMAIL */}
          <div className="mb-5">

            <label className="block text-[#49362e] mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full border border-[#eadfd9] bg-[#e8f0fe] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#c18b80]"
            />

          </div>

          {/* PASSWORD */}
          <div className="mb-5">

            <label className="block text-[#49362e] mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create password"
              className="w-full border border-[#eadfd9] bg-[#e8f0fe] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#c18b80]"
            />

          </div>

          {/* CONFIRM PASSWORD */}
          <div className="mb-5">

            <label className="block text-[#49362e] mb-2">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full border border-[#eadfd9] bg-[#e8f0fe] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#c18b80]"
            />

          </div>

          {/* ERROR MESSAGE */}
          {(message || error) && (

            <p className="text-red-500 text-sm mb-4 text-center">
              {message || error}
            </p>

          )}

          {/* REGISTER BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#bd887e] hover:bg-[#aa776d] text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
          >
            {loading ? "Creating Account..." : "Register"}
          </button>

        </form>

        <p className="text-center text-[#655b56] mt-6">

          Already have an account?

          <Link
            to="/login"
            className="text-[#bd887e] font-semibold ml-1 hover:underline"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;

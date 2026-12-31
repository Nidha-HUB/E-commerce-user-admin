import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../slices/adminAuthSlice.js";

function AdminLogin() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, isAuthenticated } = useSelector(
    (state) => state.adminAuth
  );

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // redirect if is already login anenkil
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/admin", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // HANDLE LOGIN
  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(adminLogin(formData));

    if (adminLogin.fulfilled.match(result)) {
      navigate("/admin", { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf6f1] flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">

        <h1 className="text-3xl font-semibold text-center text-[#332823] mb-2">
          Avenza
        </h1>

        <p className="text-center text-[#b9877d] mb-8">
          Admin Login
        </p>

        <form onSubmit={handleSubmit}>

          {/* EMAIL */}
          <div className="mb-5">

            <label className="block text-[#332823] mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter admin email"
              required
              className="w-full border border-[#e4d5c9] rounded-lg p-3 outline-none focus:border-[#b9877d]"
            />

          </div>

          {/* PASSWORD */}
          <div className="mb-5">

            <label className="block text-[#332823] mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              required
              className="w-full border border-[#e4d5c9] rounded-lg p-3 outline-none focus:border-[#b9877d]"
            />

          </div>

          {/* ERROR MESSAGE */}
          {error && (
            <p className="text-red-500 text-sm mb-4">
              {error}
            </p>
          )}

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#b9877d] text-white py-3 rounded-lg hover:bg-[#a8756b] transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default AdminLogin;
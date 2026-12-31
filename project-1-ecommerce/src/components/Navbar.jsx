import { NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../slices/authSlice.js";

function Navbar() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (location.pathname.startsWith("/admin")) {
   return null;
  }

  const { isAuthenticated, user } = useSelector(
    (state) => state.auth
  );

  const navLinkStyle = ({ isActive }) =>
    `transition duration-300 hover:text-[#bd827d] ${
      isActive ? "text-[#bd827d] font-semibold" : "text-[#292421]"
    }`;

  const handleLogout = () => {
    dispatch(logout());
    alert("Logged out successfully!");
    navigate("/");
  };

  return (
    <nav className="bg-[#f7f1e9] px-6 md:px-16 py-6 border-b border-[#e8ddd2]">

      <div className="flex flex-col md:flex-row items-center justify-between gap-5">

        {/* Logo */}

        <NavLink to="/" className="font-serif text-3xl font-bold text-[#bd827d]">
          Avenza~
        </NavLink>

        {/* Navigation Links */}

        <div className="flex flex-wrap justify-center items-center gap-6 text-sm tracking-wide">

          <NavLink to="/" className={navLinkStyle}>
            Home
          </NavLink>

          <NavLink to="/products" className={navLinkStyle}>
            Products
          </NavLink>

          <NavLink to="/About" className={navLinkStyle}>
            About
          </NavLink>

          <NavLink to="/Contact" className={navLinkStyle}>
            Contact
          </NavLink>

        </div>

        {/* Right Side */}

        <div className="flex flex-wrap items-center justify-center gap-4 text-sm">

          <NavLink
            to="/wishlist"
            className="text-[#292421] hover:text-[#bd827d] transition"
          >
            ♡ Wishlist
          </NavLink>

          <NavLink
            to="/cart"
            className="bg-[#bd827d] text-white px-5 py-2 hover:bg-[#98635f] transition"
          >
            Cart 🛍
          </NavLink>

          {isAuthenticated ? (

            <>

              

              <button
                onClick={handleLogout}
                className="border border-[#bd827d] text-[#bd827d] px-5 py-2 hover:bg-[#bd827d] hover:text-white transition"
              >
                Logout
              </button>

            </>

          ) : (

            <>

              <NavLink
                to="/login"
                className="text-[#292421] hover:text-[#bd827d] transition"
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="border border-[#bd827d] text-[#bd827d] px-5 py-2 hover:bg-[#bd827d] hover:text-white transition"
              >
                Register
              </NavLink>

            </>

          )}
          
        </div>

      </div>

    </nav>
  );
}
export default Navbar;
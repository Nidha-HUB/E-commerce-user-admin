import { Routes, Route } from "react-router-dom";

import Home from "../pages/homePages.jsx";
import Products from "../pages/ProductsPages.jsx";
import ProductDetails from "../pages/ProductDetails.jsx";
import Cart from "../pages/cartPages.jsx";
import Wishlist from "../pages/wishlistPages.jsx";
import Contact from "../pages/ContactPages.jsx";
import About from "../pages/AboutPages.jsx";
import Register from "../pages/RegisterPages.jsx";
import Login from "../pages/loginPages.jsx";
import Checkout from "../pages/checkoutPage.jsx";
import OrderSuccess from "../pages/orderPages.jsx";
import Orders from "../pages/ordershowpages.jsx";
import ProtectedRoute from "./protectedRoutes.jsx";
import PublicRoute from "./PublicRoute.jsx";
import NotFound from "../pages/noteFoundPage.jsx";
import AdminLogin from "../pages/AdminLogin";
import AdminProtectedRoute from "./AdminProtectedRoute";
import AdminDashboard from "../pages/AdminDashboard.jsx";
import AdminProducts from "../pages/AdminProductsPage.jsx";
import AdminUsers from "../pages/AdminUsersPage.jsx";
import AdminOrdersPage from "../pages/AdminOrdersPage.jsx";

function PageRoutes() {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}

      <Route path="/" element={<Home />} />

      <Route path="/products" element={<Products />} />

      <Route path="/product/:id" element={<ProductDetails />} />

      <Route path="/Contact" element={<Contact />} />

      <Route path="/About" element={<About />} />

      {/* LOGIN AND REGISTER ROUTES */}

      <Route element={<PublicRoute />}>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
      </Route>

      <Route path="*" element={<NotFound />} />

      {/* PROTECTED ROUTES */}

      <Route element={<ProtectedRoute />}>
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/orders" element={<Orders />} />
      </Route>
    
      <Route path="/admin/login" element={<AdminLogin />} />

{/* PROTECTED ADMIN ROUTES */}
      <Route element={<AdminProtectedRoute />}>
         <Route path="/admin" element={<AdminDashboard />}>
           <Route path="products" element={<AdminProducts />} />
           <Route path="users" element={<AdminUsers />} />
           <Route path="orders" element={<AdminOrdersPage />} />
         </Route>
      </Route>

    </Routes>
  );
}

export default PageRoutes;
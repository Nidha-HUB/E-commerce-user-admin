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

function PageRoutes() {
  return (
    <Routes>

      {/* PUBLIC ROUTES */}

      <Route path="/" element={<Home />} />

      <Route path="/products" element={<Products />} />

      <Route path="/products/:id" element={<ProductDetails />} />

      <Route path="/product/:id" element={<ProductDetails />} />

      <Route path="/wishlist" element={<Wishlist />} />

      <Route path="/Contact" element={<Contact />} />

      <Route path="/About" element={<About />} />

      <Route path="/register" element={<Register />} />

      <Route path="/login" element={<Login />} />


      {/* PROTECTED ROUTES */}

      <Route element={<ProtectedRoute />}>

        <Route path="/cart" element={<Cart />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/order-success" element={<OrderSuccess />} />

        <Route path="/orders" element={<Orders />} />

      </Route>

    </Routes>
  );
}

export default PageRoutes;
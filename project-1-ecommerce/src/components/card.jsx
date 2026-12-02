import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import { addToCart } from "../slices/cartSlice.js";

import {
  addToWishlist,
  removeFromWishlist
} from "../slices/wishlistSlice.js";

function Card({ product }) {

  const dispatch = useDispatch();

  // GET WISHLIST DATA
  const { wishlist } = useSelector(
    (state) => state.wishlist
  );

  // CHECK PRODUCT IN WISHLIST
  const isWishlisted = wishlist.some(
    (item) => item.id === product.id
  );

  // WISHLIST TOGGLE
  const handleWishlist = (e) => {

    e.preventDefault();

    e.stopPropagation();

    if (isWishlisted) {

      dispatch(removeFromWishlist(product.id));

    } else {

      dispatch(addToWishlist(product));

    }

  };

  // ADD TO CART
  const handleAddToCart = (e) => {

    e.preventDefault();

    e.stopPropagation();

    dispatch(addToCart(product));

  };

  return (

    <Link
      to={`/product/${product.id}`}
      className="block"
    >

      <div className="bg-white rounded-2xl shadow-sm p-5 border border-[#eee3da] hover:shadow-xl hover:-translate-y-1 transition duration-300">

        {/* PRODUCT IMAGE */}

        <div className="relative bg-[#faf6f1] rounded-xl p-3">

          <img
            src={product.image}
            alt={product.name}
            className="w-full h-52 object-contain rounded-lg"
          />

          {/* WISHLIST HEART */}

          <button
            onClick={handleWishlist}
            className={`absolute top-3 right-3 w-10 h-10 rounded-full flex items-center justify-center text-2xl shadow-sm transition duration-300 ${
              isWishlisted
                ? "bg-[#b9877d] text-white"
                : "bg-white text-[#b9877d] hover:bg-[#b9877d] hover:text-white"
            }`}
          >
            {isWishlisted ? "♥" : "♡"}
          </button>

        </div>

        {/* PRODUCT DETAILS */}

        <h2 className="text-xl font-serif text-[#332823] mt-5">
          {product.name}
        </h2>

        <p className="text-gray-500 text-sm mt-2 leading-6">
          {product.description}
        </p>

        {/* PRICE */}

        <p className="text-[#b9877d] font-semibold text-xl mt-4">
          ₹{product.price.toLocaleString("en-IN")}
        </p>

        {/* RATING AND STOCK */}

        <div className="flex justify-between mt-4 text-sm">

          <span className="text-[#a97870]">
            ⭐ {product.rating}
          </span>

          <span className="text-green-700">
            Stock: {product.stock}
          </span>

        </div>

        {/* ADD TO CART BUTTON */}

        <button
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className="w-full bg-[#b9877d] text-white py-3 rounded-full mt-5 hover:bg-[#765149] transition duration-300 tracking-wide text-sm disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          {product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
        </button>

      </div>

    </Link>

  );

}

export default Card;
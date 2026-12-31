import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import { addToCart } from "../slices/cartSlice.js";
import { addToWishlist, removeFromWishlist } from "../slices/wishlistSlice.js";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { products } = useSelector((state) => state.products);
  const { wishlist } = useSelector((state) => state.wishlist);

  // GET CART DATA
  const cartItems = useSelector(
    (state) => state.cart.cart
  );

  const product = products.find(
    (item) => String(item.id) === String(id)
  );

  const [quantity, setQuantity] = useState(1);

  const isWishlisted = wishlist.some(
    (item) => item.id === product?.id
  );

  // CHECK PRODUCT IN CART
  const isInCart = cartItems.some(
    (item) => item.id === product?.id
  );

  if (!product) {
    return (
      <div className="min-h-screen bg-[#faf6f1] flex items-center justify-center">
        <h2 className="text-2xl font-serif text-[#765149]">
          Product Not Found!
        </h2>
      </div>
    );
  }

  const stock = Number(product.stock) || 0;
  const isOutOfStock = stock <= 0;

  const increase = () => {
    if (quantity < stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrease = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  // ADD TO CART
  const handleAddToCart = () => {
    if (isOutOfStock || quantity > stock) return;

    dispatch(
      addToCart({
        ...product,
        quantity: quantity,
      })
    );
  };

  // GO TO CART
  const handleGoToCart = () => {
    navigate("/cart");
  };

  // WISHLIST TOGGLE
  const handleWishlist = () => {
    if (isWishlisted) {
      dispatch(removeFromWishlist(product.id));
    } else {
      dispatch(addToWishlist(product));
    }
  };

  return (
    <div className="min-h-screen bg-[#faf6f1] px-5 py-10 md:px-10">

      {/* BACK BUTTON */}

      <Link
        to="/products"
        className="inline-block bg-[#b9877d] text-white px-6 py-3 rounded-full hover:bg-[#765149] transition duration-300 text-sm tracking-wide"
      >
        ← Back to Products
      </Link>

      {/* PRODUCT CONTAINER */}

      <div className="max-w-6xl mx-auto mt-10 bg-white rounded-3xl shadow-sm border border-[#eee3da] p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

        {/* PRODUCT IMAGE */}

        <div className="bg-[#faf6f1] rounded-2xl p-6 flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-80 md:h-[450px] object-contain"
          />
        </div>

        {/* PRODUCT INFORMATION */}

        <div className="flex flex-col justify-center">

          <p className="text-sm uppercase tracking-[3px] text-[#b9877d] mb-4">
            Product Details
          </p>

          <h1 className="text-3xl md:text-4xl font-serif text-[#332823] leading-tight">
            {product.name}
          </h1>

          <p className="text-gray-500 mt-5 leading-7 text-sm md:text-base">
            {product.description}
          </p>

          {/* PRICE */}

          <h2 className="text-3xl font-semibold text-[#b9877d] mt-7">
            ₹{product.price.toLocaleString("en-IN")}
          </h2>

          {/* CATEGORY */}

          <div className="mt-7 border-t border-[#eee3da] pt-5 space-y-4">

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Category</span>
              <span className="text-[#765149] font-medium">
                {product.category}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Rating</span>
              <span className="text-[#a97870]">
                ⭐ {product.rating}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Availability</span>

              <span
                className={`font-medium ${
                  isOutOfStock ? "text-red-600" : "text-green-700"
                }`}
              >
                {isOutOfStock ? "Out of Stock" : `${stock} Available`}
              </span>
            </div>

          </div>

          {/* QUANTITY SELECTION */}

          <div className="mt-7">
            <p className="text-sm text-gray-500 mb-3">
              Select Quantity
            </p>

            <div className="flex items-center gap-4">

              <button
                onClick={decrease}
                disabled={quantity <= 1 || isOutOfStock}
                className="w-10 h-10 rounded-full border border-[#b9877d] text-[#765149] text-xl hover:bg-[#faf6f1] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                −
              </button>

              <span className="text-lg font-semibold text-[#332823]">
                {quantity}
              </span>

              <button
                onClick={increase}
                disabled={quantity >= stock || isOutOfStock}
                className="w-10 h-10 rounded-full border border-[#b9877d] text-[#765149] text-xl hover:bg-[#faf6f1] disabled:opacity-40 disabled:cursor-not-allowed"
              >
                +
              </button>

            </div>

            {!isOutOfStock && quantity === stock && (
              <p className="text-xs text-[#b9877d] mt-2">
                Maximum available stock selected.
              </p>
            )}
          </div>

          {/* WISHLIST BUTTON */}

          <button
            onClick={handleWishlist}
            className="w-full border border-[#b9877d] text-[#b9877d] py-3 rounded-full mt-8 hover:bg-[#b9877d] hover:text-white transition duration-300"
          >
            <span className="text-xl">
              {isWishlisted ? "♥" : "♡"}
            </span>

            <span className="ml-2 text-sm tracking-wide">
              {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
            </span>
          </button>

          {/* CART BUTTON */}

          {isOutOfStock ? (

            <button
              disabled
              className="bg-gray-300 text-white w-full py-3 rounded-full mt-4 cursor-not-allowed"
            >
              Out of Stock
            </button>

          ) : isInCart ? (

            <button
              onClick={handleGoToCart}
              className="bg-[#765149] text-white w-full py-3 rounded-full mt-4 hover:bg-[#b9877d] transition duration-300 tracking-wide text-sm"
            >
              Go to Cart
            </button>

          ) : (

            <button
              onClick={handleAddToCart}
              className="bg-[#b9877d] text-white w-full py-3 rounded-full mt-4 hover:bg-[#765149] transition duration-300 tracking-wide text-sm"
            >
              Add to Cart
            </button>

          )}

        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
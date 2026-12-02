import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
} from "../slices/cartSlice.js";

function Cart() {
  const dispatch = useDispatch();

  const { cart } = useSelector(
    (state) => state.cart
  );

  // TOTAL PRICE
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (

    <div className="min-h-screen bg-[#faf6f1] px-5 py-10 md:px-10">

      <div className="text-center mb-12">

        <p className="text-sm uppercase tracking-[4px] text-[#b9877d] mb-3">
          Your Shopping Bag
        </p>

        <h1 className="text-4xl md:text-5xl font-serif text-[#332823]">
          My Cart <span className="text-[#b9877d]">♡</span>
        </h1>

        <p className="text-gray-500 mt-3 text-sm">
          Your beautiful picks are waiting for you.
        </p>

      </div>

      {cart.length === 0 ? (

        // EMPTY CART

        <div className="text-center mt-16 bg-white max-w-xl mx-auto rounded-3xl p-10 shadow-sm border border-[#eee3da]">

          <div className="text-6xl text-[#b9877d] mb-5">
            ♡
          </div>

          <h2 className="text-2xl font-serif text-[#332823]">
            Your Cart is Empty!
          </h2>

          <p className="text-gray-500 mt-3 text-sm leading-6">
            Looks like you haven't added anything yet.
            Discover something lovely for yourself!
          </p>

          <Link
            to="/products"
            className="inline-block bg-[#b9877d] text-white px-8 py-3 rounded-full mt-7 hover:bg-[#765149] transition duration-300 text-sm tracking-wide"
          >
            Explore Products
          </Link>

        </div>

      ) : (

        <div className="max-w-5xl mx-auto">

          {cart.map((item) => (

            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm border border-[#eee3da] p-6 mb-6 flex flex-col md:flex-row items-center gap-7 hover:shadow-lg transition duration-300"
            >

              {/* PRODUCT IMAGE */}

              <div className="bg-[#faf6f1] rounded-xl p-3">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-32 h-36 object-contain"
                />

              </div>

              {/* PRODUCT DETAILS */}

              <div className="flex-1 w-full">

                <h2 className="text-xl font-serif text-[#332823]">
                  {item.name}
                </h2>

                <p className="text-[#b9877d] font-semibold mt-3">
                  ₹{item.price.toLocaleString("en-IN")}
                </p>

                {/* QUANTITY */}

                <div className="flex items-center gap-4 mt-5">

                  <span className="text-gray-600 text-sm font-medium">
                    Quantity:
                  </span>

                  {/* DECREASE */}

                  <button
                    onClick={() =>
                      dispatch(decreaseQuantity(item.id))
                    }
                    disabled={item.quantity <= 1}
                    className="bg-[#faf6f1] text-[#765149] border border-[#eee3da] w-9 h-9 rounded-full text-xl font-bold hover:bg-[#b9877d] hover:text-white transition disabled:opacity-40"
                  >
                    −
                  </button>

                  {/* QUANTITY NUMBER */}

                  <span className="font-semibold text-[#332823] text-lg">
                    {item.quantity}
                  </span>

                  {/* INCREASE */}

                  <button
                    onClick={() =>
                      dispatch(increaseQuantity(item.id))
                    }
                    className="bg-[#faf6f1] text-[#765149] border border-[#eee3da] w-9 h-9 rounded-full text-xl font-bold hover:bg-[#b9877d] hover:text-white transition"
                  >
                    +
                  </button>

                </div>

                {/* SUBTOTAL */}

                <p className="text-[#b9877d] font-semibold text-lg mt-5">

                  Subtotal: ₹
                  {(item.price * item.quantity).toLocaleString("en-IN")}

                </p>

                {/* REMOVE BUTTON */}

                <button
                  onClick={() =>
                    dispatch(removeFromCart(item.id))
                  }
                  className="text-[#b9877d] border border-[#b9877d] px-6 py-2 rounded-full mt-4 hover:bg-[#b9877d] hover:text-white transition duration-300 text-sm"
                >
                  Remove 🗑️
                </button>

              </div>

            </div>

          ))}

          {/* TOTAL PRICE */}

          <div className="bg-white rounded-2xl shadow-sm border border-[#eee3da] p-7 mt-10">

            <p className="text-sm uppercase tracking-[3px] text-[#b9877d] mb-3">
              Order Summary
            </p>

            <div className="flex justify-between items-center">

              <h2 className="text-xl font-serif text-[#332823]">
                Total Price
              </h2>

              <h2 className="text-2xl font-bold text-[#b9877d]">
                ₹{totalPrice.toLocaleString("en-IN")}
              </h2>

            </div>

            <Link
            to="/checkout"
            className="block text-center w-full bg-[#b9877d] text-white py-4 rounded-full mt-7 hover:bg-[#765149] transition duration-300 tracking-wide text-sm"
            >
             Proceed to Checkout →
            </Link>

          </div>

        </div>

      )}

    </div>

  );

}

export default Cart;
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { clearCart } from "../slices/cartSlice.js";
import { placeOrder } from "../slices/orderSlice.js";
function Checkout() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { cart } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);
  
  // GET USER FROM LOCALSTORAGE
  const savedUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  // GET CURRENT USER ID
  const userId = user?.id || savedUser?.id;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  // TOTAL PRICE

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // INPUT CHANGE

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  // PLACE ORDER

  const handleSubmit = async (e) => {

    e.preventDefault();

    setError("");

    // CHECK USER LOGIN

    if (!userId) {
      setError("Please login before placing an order");
      return;
    }

    // VALIDATION

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.address.trim() ||
      !formData.city.trim() ||
      !formData.pincode.trim()
    ) {
      setError("Please fill all fields");
      return;
    }

    if (cart.length === 0) {
      setError("Your cart is empty");
      return;
    }

    if (!/^\d{10}$/.test(formData.phone.trim())) {
      setError("Enter a valid 10 digit phone number");
      return;
    }

    if (!/^\d{6}$/.test(formData.pincode.trim())) {
      setError("Enter a valid 6 digit pincode");
      return;
    }

    try {

      setLoading(true);

      // ORDER DATA

      const orderData = {

        userId: userId,

        customerName: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        pincode: formData.pincode,

        items: cart.map((item) => ({
          id: item.id,
          name: item.name,
          image: item.image,
          price: item.price,
          quantity: item.quantity,
        })),

        totalPrice: totalPrice,

        status: "Placed",

        createdAt: new Date().toISOString(),

      };

      console.log("ORDER DATA:", orderData);

      // SAVE ORDER USING REDUX

      const savedOrder = await dispatch(
        placeOrder(orderData)
      ).unwrap();

      console.log("SAVED ORDER:", savedOrder);


      dispatch(clearCart());


      localStorage.removeItem("cart");

      navigate("/order-success", {
        state: {
          order: savedOrder
        }
      });

    } catch (err) {

      console.log("Order Error:", err);

      setError(
        typeof err === "string"
          ? err
          : err.message || "Something went wrong. Please try again."
      );

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="min-h-screen bg-[#faf6f1] px-5 py-10 md:px-10">

      {/* PAGE TITLE */}

      <div className="text-center mb-12">

        <p className="text-sm uppercase tracking-[4px] text-[#b9877d] mb-3">
          Almost Yours
        </p>

        <h1 className="text-4xl md:text-5xl font-serif text-[#332823]">
          Checkout <span className="text-[#b9877d]">♡</span>
        </h1>

        <p className="text-gray-500 mt-3 text-sm">
          Complete your details and get your lovely picks.
        </p>

      </div>

      {cart.length === 0 ? (

        <div className="text-center bg-white max-w-xl mx-auto rounded-3xl p-10 shadow-sm">

          <h2 className="text-2xl font-serif text-[#332823]">
            Your Cart is Empty!
          </h2>

          <Link
            to="/products"
            className="inline-block bg-[#b9877d] text-white px-8 py-3 rounded-full mt-7"
          >
            Explore Products
          </Link>

        </div>

      ) : (

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* DELIVERY FORM */}

          <div className="bg-white rounded-2xl shadow-sm border border-[#eee3da] p-7 md:p-9">

            <h2 className="text-2xl font-serif text-[#332823] mb-2">
              Delivery Details
            </h2>

            <p className="text-gray-500 text-sm mb-8">
              Where should we deliver your order?
            </p>

            <form onSubmit={handleSubmit}>

              {/* NAME */}

              <div className="mb-5">

                <label className="block text-gray-700 mb-2 text-sm">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className="w-full border border-[#eee3da] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#b9877d]"
                />

              </div>

              {/* EMAIL */}

              <div className="mb-5">

                <label className="block text-gray-700 mb-2 text-sm">
                  Email Address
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

              {/* PHONE */}

              <div className="mb-5">

                <label className="block text-gray-700 mb-2 text-sm">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className="w-full border border-[#eee3da] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#b9877d]"
                />

              </div>

              {/* ADDRESS */}

              <div className="mb-5">

                <label className="block text-gray-700 mb-2 text-sm">
                  Delivery Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your full address"
                  rows="3"
                  className="w-full border border-[#eee3da] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#b9877d]"
                />

              </div>

              {/* CITY */}

              <div className="mb-5">

                <label className="block text-gray-700 mb-2 text-sm">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  className="w-full border border-[#eee3da] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#b9877d]"
                />

              </div>

              {/* PINCODE */}

              <div className="mb-5">

                <label className="block text-gray-700 mb-2 text-sm">
                  Pincode
                </label>

                <input
                  type="text"
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  placeholder="Enter your pincode"
                  className="w-full border border-[#eee3da] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#b9877d]"
                />

              </div>

              {/* ERROR */}

              {error && (

                <p className="text-red-500 text-sm text-center mb-4">
                  {error}
                </p>

              )}

              {/* PLACE ORDER */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#b9877d] text-white py-4 rounded-full hover:bg-[#765149] transition duration-300 tracking-wide disabled:opacity-50"
              >

                {loading ? "Placing Order..." : "Place Order →"}

              </button>

            </form>

          </div>

          {/* ORDER SUMMARY */}

          <div>

            <div className="bg-white rounded-2xl shadow-sm border border-[#eee3da] p-7">

              <p className="text-sm uppercase tracking-[3px] text-[#b9877d] mb-5">
                Your Order
              </p>

              <h2 className="text-2xl font-serif text-[#332823] mb-7">

                Order Summary
              </h2>

              {cart.map((item) => (

                <div
                  key={item.id}
                  className="flex items-center gap-4 border-b border-[#eee3da] py-5"
                >


                  <div className="bg-[#faf6f1] rounded-xl p-2">

                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-contain"

                    />

                  </div>

                  <div className="flex-1">

                    <h3 className="font-serif text-[#332823]">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-2">
                      Quantity: {item.quantity}
                    </p>

                  </div>

                  <p className="font-semibold text-[#b9877d]">

                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </p>

                </div>

              ))}

              {/* TOTAL */}

              <div className="flex justify-between mt-8">

                <span className="text-gray-600">
                  Subtotal
                </span>

                <span className="font-semibold text-[#332823]">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </span>

              </div>


              <div className="flex justify-between mt-4">

                <span className="text-gray-600">
                  Delivery
                </span>

                <span className="text-green-600 font-semibold">
                  FREE
                </span>

              </div>

              <div className="border-t border-[#eee3da] mt-6 pt-6 flex justify-between items-center">

                <h3 className="text-xl font-serif text-[#332823]">
                  Total
                </h3>

                <h3 className="text-2xl font-bold text-[#b9877d]">
                  ₹{totalPrice.toLocaleString("en-IN")}
                </h3>

              </div>

            </div>

            <p className="text-center text-sm text-gray-500 mt-6">
              ♡ Thank you for shopping with us!
            </p>



          </div>

        </div>

      )}

    </div>

  );

}

export default Checkout;

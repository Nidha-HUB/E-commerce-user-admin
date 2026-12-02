import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders } from "../services/orderServices";
import { useSelector } from "react-redux";

function Orders() {

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { user } = useSelector((state) => state.auth);

  // GET USER FROM LOCALSTORAGE
  const savedUser = JSON.parse(
    localStorage.getItem("loggedInUser") || "null"
  );

  // GET CURRENT USER ID
  const userId = user?.id || savedUser?.id;

  useEffect(() => {

    const fetchOrders = async () => {

      try {

        setLoading(true);
        setError("");

        // FETCH ALL ORDERS
        const data = await getOrders();

        // FILTER CURRENT USER ORDERS
        const userOrders = data.filter(
          (order) => String(order.userId) === String(userId)
        );


        setOrders(userOrders);

      } catch (err) {

        console.log("ORDERS ERROR:", err);
        setError("Unable to load orders");

      } finally {

        setLoading(false);

      }

    };

    fetchOrders();

  }, [userId]);

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf6f1]">
        <p className="text-xl text-[#b9877d]">
          Loading Orders...
        </p>
      </div>
    );
  }

  // ERROR
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf6f1]">
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-[#faf6f1] px-5 py-12 md:px-12">

      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-12">

          <p className="text-sm uppercase tracking-[4px] text-[#b9877d] mb-3">
            Your Shopping Journey
          </p>

          <h1 className="text-4xl md:text-5xl font-serif text-[#332823]">
            My Orders ♡
          </h1>

          <p className="text-gray-500 mt-4">
            Track and manage your lovely purchases.
          </p>

        </div>

        {orders.length === 0 ? (

          <div className="bg-white rounded-3xl p-12 text-center shadow-sm">

            <div className="text-6xl mb-5">
              🛍️
            </div>

            <h2 className="text-2xl font-serif text-[#332823]">
              No Orders Yet!
            </h2>

            <p className="text-gray-500 mt-3">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/products"
              className="inline-block bg-[#b9877d] text-white px-8 py-3 rounded-full mt-7 hover:bg-[#765149] transition"
            >
              Start Shopping →
            </Link>

          </div>

        ) : (

          <div className="space-y-7">

            {orders.map((order) => (

              <div
                key={order.id}
                className="bg-white rounded-3xl shadow-sm border border-[#eee3da] p-6 md:p-8"
              >

                {/* ORDER INFORMATION */}

                <div className="flex flex-wrap justify-between gap-4 border-b border-[#eee3da] pb-5">

                  <div>
                    <p className="text-sm text-gray-500">
                      Order ID
                    </p>

                    <h3 className="font-semibold text-[#332823] mt-1">
                      #{order.id}
                    </h3>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Order Date
                    </p>

                    <p className="text-[#332823] mt-1">
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">
                      Status
                    </p>

                    <span className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm mt-1">
                      {order.status}
                    </span>
                  </div>

                </div>

                {/* ORDER PRODUCTS */}

                {/* CUSTOMER DETAILS */}

 <div className="bg-[#faf6f1] rounded-2xl p-5 mb-5">

  <h3 className="text-lg font-serif text-[#332823] mb-4">
    Customer Details
  </h3>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

    <div>
      <p className="text-sm text-gray-500">Customer Name</p>
      <p className="text-[#332823] font-medium">
        {order.customerName || "Not available"}
      </p>
    </div>

    <div>
      <p className="text-sm text-gray-500">Email</p>
      <p className="text-[#332823] font-medium">
        {order.email || "Not available"}
      </p>
    </div>

    <div>
      <p className="text-sm text-gray-500">Phone</p>
      <p className="text-[#332823] font-medium">
        {order.phone || "Not available"}
      </p>
    </div>

    <div>
      <p className="text-sm text-gray-500">City</p>
      <p className="text-[#332823] font-medium">
        {order.city || "Not available"}
      </p>
    </div>

    <div className="md:col-span-2">
      <p className="text-sm text-gray-500">Delivery Address</p>
      <p className="text-[#332823] font-medium">
        {order.address || "Not available"}
      </p>
    </div>

    <div>
      <p className="text-sm text-gray-500">Pincode</p>
      <p className="text-[#332823] font-medium">
        {order.pincode || "Not available"}
      </p>
    </div>

  </div>

</div>

                <div className="py-6 space-y-5">

                  {(order.items || []).map((item, index) => (

                    <div
                      key={index}
                      className="flex items-center gap-4"
                    >

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-20 h-20 object-contain bg-[#faf6f1] rounded-xl p-2"
                      />

                      <div className="flex-1">

                        <h3 className="font-serif text-[#332823]">
                          {item.name}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                          Quantity: {item.quantity}
                        </p>

                      </div>

                      <p className="font-semibold text-[#b9877d]">
                        ₹{(Number(item.price) * Number(item.quantity)).toLocaleString("en-IN")}
                      </p>

                    </div>

                  ))}

                </div>

                {/* TOTAL PRICE */}

                <div className="border-t border-[#eee3da] pt-5 flex justify-between items-center">

                  <span className="text-gray-600">
                    Total Amount
                  </span>

                  <span className="text-2xl font-bold text-[#b9877d]">
                    ₹{Number(order.totalPrice).toLocaleString("en-IN")}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}

export default Orders;

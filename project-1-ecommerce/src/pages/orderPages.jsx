import { Link, useLocation } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="min-h-screen bg-[#faf6f1] flex flex-col items-center justify-center p-6">

        <h2 className="text-2xl font-serif text-[#332823]">
          No Order Found
        </h2>

        <Link
          to="/products"
          className="mt-6 bg-[#b9877d] text-white px-8 py-3 rounded-full"
        >
          Continue Shopping
        </Link>

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-[#faf6f1] flex items-center justify-center px-5 py-10">

      <div className="max-w-xl w-full bg-white rounded-3xl shadow-lg border border-[#eee3da] p-8 md:p-12 text-center">

        <div className="text-6xl text-green-500 mb-5">
          ✓
        </div>

        <p className="text-sm uppercase tracking-[4px] text-[#b9877d] mb-3">
          Thank You!
        </p>

        <h1 className="text-3xl md:text-4xl font-serif text-[#332823]">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-500 mt-4 text-sm leading-6">
          Your order has been received. Thank you for shopping with us!
        </p>

        <div className="bg-[#faf6f1] rounded-2xl p-6 mt-8 text-left">

          <div className="flex justify-between mb-4">

            <span className="text-gray-600">
              Order ID
            </span>

            <span className="font-semibold text-[#332823]">
              {order.id}
            </span>

          </div>

          <div className="flex justify-between mb-4">

            <span className="text-gray-600">
              Customer
            </span>

            <span className="font-semibold text-[#332823]">
              {order.customerName}
            </span>

          </div>

          <div className="flex justify-between mb-4">

            <span className="text-gray-600">
              Products
            </span>

            <span className="font-semibold text-[#332823]">
              {order.items.length}
            </span>

          </div>

          <div className="flex justify-between mb-4">

            <span className="text-gray-600">
              Status
            </span>

            <span className="text-green-600 font-semibold">
              {order.status}
            </span>

          </div>

          <div className="border-t border-[#eee3da] pt-4 flex justify-between">

            <span className="font-semibold text-[#332823]">
              Total Amount
            </span>

            <span className="text-xl font-bold text-[#b9877d]">
              ₹{order.totalPrice.toLocaleString("en-IN")}
            </span>

          </div>

        </div>

        <Link
          to="/products"
          className="block bg-[#b9877d] text-white py-4 rounded-full mt-8 hover:bg-[#765149] transition"
        >
          Continue Shopping →
        </Link>

      </div>

    </div>

  );

}

export default OrderSuccess;
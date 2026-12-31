import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchOrders } from "../slices/orderSlice.js";

function AdminOrdersPage() {

  const dispatch = useDispatch();

  const { orders, loading, error } = useSelector(
    (state) => state.orders
  );

  const [selectedOrder, setSelectedOrder] = useState(null);

  // FETCH ALL ORDERS
  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  // FORMAT DATE
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    });
  };

  // FORMAT PRICE
  const formatPrice = (price) => {
    return `₹${Number(price).toLocaleString("en-IN")}`;
  };

  return (

    <div className="p-6">

      {/* HEADER */}

      <div className="mb-6">

        <h1 className="text-2xl font-semibold text-[#332823]">
          Orders
        </h1>

        <p className="text-gray-500 mt-1">
          Manage customer orders
        </p>

      </div>


      {/* LOADING */}

      {loading && (
        <p className="text-[#332823]">
          Loading orders...
        </p>
      )}


      {/* ERROR */}

      {error && (
        <p className="text-red-500 mb-4">
          {error}
        </p>
      )}


      {/* ORDERS TABLE */}

      {!loading && (

        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-[#f7f1e9] text-[#332823]">

              <tr>
                <th className="p-4">No.</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Email</th>
                <th className="p-4">Date</th>
                <th className="p-4">Total</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>

            </thead>


            <tbody>

              {orders.map((order, index) => (

                <tr key={order.id} className="border-b">

                  <td className="p-4">
                    {index + 1}
                  </td>

                  <td className="p-4 font-medium">
                    {order.customerName}
                  </td>

                  <td className="p-4">
                    {order.email}
                  </td>

                  <td className="p-4">
                    {formatDate(order.createdAt)}
                  </td>

                  <td className="p-4 font-medium">
                    {formatPrice(order.totalPrice)}
                  </td>

                  <td className="p-4">

                    <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-600">
                      {order.status}
                    </span>

                  </td>

                  <td className="p-4">

                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="bg-[#b9877d] hover:bg-[#a8756b] text-white px-4 py-2 rounded-lg"
                    >
                      View Details
                    </button>

                  </td>

                </tr>

              ))}


              {/* EMPTY STATE */}

              {orders.length === 0 && (

                <tr>

                  <td
                    colSpan="7"
                    className="text-center p-8 text-gray-500"
                  >
                    No orders found.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      )}


      {/* ORDER DETAILS MODAL */}

      {selectedOrder && (

        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">

          <div className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl p-6 md:p-8">

            {/* MODAL HEADER */}

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-xl font-semibold text-[#332823]">
                Order Details
              </h2>

              <button
                onClick={() => setSelectedOrder(null)}
                className="text-gray-500 hover:text-red-500 text-2xl"
              >
              close
              </button>

            </div>


            {/* ORDER INFORMATION */}

            <div className="bg-[#faf6f1] rounded-xl p-4 mb-6">

              <p className="text-sm text-gray-500">
                Order ID
              </p>

              <p className="font-medium text-[#332823] mb-3">
                {selectedOrder.id}
              </p>

              <p className="text-sm text-gray-500">
                Order Date
              </p>

              <p className="font-medium text-[#332823] mb-3">
                {formatDate(selectedOrder.createdAt)}
              </p>

              <p className="text-sm text-gray-500">
                Order Status
              </p>

              <p className="font-medium text-green-600">
                {selectedOrder.status}
              </p>

            </div>


            {/* CUSTOMER DETAILS */}

            <h3 className="font-semibold text-[#332823] mb-3">
              Customer Information
            </h3>

            <div className="space-y-2 text-sm text-gray-600 mb-6">

              <p>
                <strong>Name:</strong> {selectedOrder.customerName}
              </p>

              <p>
                <strong>Email:</strong> {selectedOrder.email}
              </p>

              <p>
                <strong>Phone:</strong> {selectedOrder.phone}
              </p>

              <p>
                <strong>Address:</strong> {selectedOrder.address}
              </p>

              <p>
                <strong>City:</strong> {selectedOrder.city}
              </p>

              <p>
                <strong>Pincode:</strong> {selectedOrder.pincode}
              </p>

            </div>


            {/* ORDERED PRODUCTS */}

            <h3 className="font-semibold text-[#332823] mb-3">
              Ordered Products
            </h3>

            <div className="space-y-3 mb-6">

              {selectedOrder.items?.map((item) => (

                <div
                  key={item.id}
                  className="flex justify-between items-center bg-[#faf6f1] p-4 rounded-xl"
                >

                  <div>

                    <p className="font-medium text-[#332823]">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>

                  </div>

                  <p className="font-medium text-[#332823]">
                    {formatPrice(item.price * item.quantity)}
                  </p>

                </div>

              ))}

            </div>


            {/* TOTAL */}

            <div className="border-t pt-4 flex justify-between items-center">

              <h3 className="font-semibold text-[#332823]">
                Total Amount
              </h3>

              <p className="text-xl font-semibold text-[#b9877d]">
                {formatPrice(selectedOrder.totalPrice)}
              </p>

            </div>


            {/* CLOSE BUTTON */}

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full bg-[#332823] hover:bg-[#493b34] text-white py-3 rounded-lg mt-6"
            >
              Close
            </button>

          </div>

        </div>

      )}

    </div>

  );
}

export default AdminOrdersPage;
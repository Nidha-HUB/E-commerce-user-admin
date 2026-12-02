import api from "./api";

// CREATE NEW ORDER
export const createOrder = async (orderData) => {
  const response = await api.post("/orders", orderData);

  return response.data;
};

// GET ALL ORDERS
export const getOrders = async () => {
  const response = await api.get("/orders");

  return response.data;
};
import api from "./api.js";

// GET ALL USERS
export const getUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

// BLOCK / UNBLOCK USER
export const updateUserStatus = async (id, isBlocked) => {
  const response = await api.patch(`/users/${id}`, {
    isBlocked: isBlocked
  });

  return response.data;
};

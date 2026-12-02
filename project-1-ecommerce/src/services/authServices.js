import api from "./api";

// REGISTER
export const registerUser = async (userData) => {
  const response = await api.post("/users", userData);
  return response.data;
};

// LOGIN
export const loginUser = async (userData) => {
  const response = await api.get("/users", {
    params: {
      email: userData.email,
      password: userData.password
    }
  });

  if (response.data.length === 0) {
    throw new Error("Invalid email or password");
  }

  return response.data[0];
};

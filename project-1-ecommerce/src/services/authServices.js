import api from "./api";

// REGISTER
export const registerUser = async (userData) => {

  // CHECK EXISTING EMAIL
  const response = await api.get("/users", {
    params: {
      email: userData.email.trim()
    }
  });

  // CHECK USER EXISTS
  if (response.data.length > 0) {
    throw new Error("Email already exists");
  }

  // CREATE NEW USER
  const result = await api.post("/users", userData);

  return result.data;
};

// LOGIN
export const loginUser = async (userData) => {
  const response = await api.get("/users", {
    params: {
      email: userData.email.trim()
    }
  });

  const user = response.data[0];

  if (!user) {
    throw new Error("Invalid Email");
  }

  if (user.password !== userData.password) {
    throw new Error("Invalid Password");
  }

  if (user.isBlocked === true) {
    throw new Error("Your account has been blocked by admin");
  }

  return user;
};
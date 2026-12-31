import api from "./api";

// ADMIN LOGIN
export const loginAdmin = async (adminData) => {

  // FIND ADMIN USING EMAIL
  const response = await api.get("/admins", {
    params: {
      email: adminData.email.trim()
    }
  });

  const admin = response.data[0];

  // CHECK ADMIN EXISTS
  if (!admin) {
    throw new Error("Invalid Email");
  }

  // CHECK PASSWORD
  if (admin.password !== adminData.password) {
    throw new Error("Invalid Password");
  }

  return {
    id: admin.id,
    name: admin.name,
    email: admin.email
  };
};
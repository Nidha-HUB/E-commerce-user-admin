import api from "./api.js";

// Import existing product images
const productImages = import.meta.glob(
  "../assets/products/*",
  {
    eager: true,
    query: "?url",
    import: "default"
  }
);

// GET CORRECT IMAGE
const getImageUrl = (image) => {
  if (image?.startsWith("http")) {
    return image;
  }

  const imagePath = `../assets/products/${image}`;

  return productImages[imagePath] || image;
};

// GET ALL PRODUCTS
export const getProducts = async () => {
  const response = await api.get("/products");

  const products = response.data.map((product) => ({
    ...product,

    // from db.json
    imageName: product.image,

    // Actual image path for displaying
    image: getImageUrl(product.image)
  }));

  return products;
};

// ADD PRODUCT
export const addProduct = async (productData) => {
  const response = await api.post("/products", productData);

  return {
    ...response.data,
    imageName: response.data.image,
    image: getImageUrl(response.data.image)
  };
};

// UPDATE PRODUCT
export const editProduct = async (id, productData) => {
  const response = await api.patch(`/products/${id}`, productData);

  return {
    ...response.data,
    imageName: response.data.image,
    image: getImageUrl(response.data.image)
  };
};

// DELETE PRODUCT
export const deleteProduct = async (id) => {
  await api.delete(`/products/${id}`);
  return id;
};
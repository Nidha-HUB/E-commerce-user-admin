import api from "./api.js";

// Import all product images
const productImages = import.meta.glob(
  "../assets/products/*",
  {
    eager: true,
    query: "?url",
    import: "default"
  }
);

// GET ALL PRODUCTS
export const getProducts = async () => {
  try {
    // Get products from JSON Server
    const response = await api.get("/products");

    // Connect JSON image filename with actual image
    const products = response.data.map((product) => {

      const imageName = product.image;

      const imagePath = `../assets/products/${imageName}`;

      const imageUrl = productImages[imagePath];

      return {
        ...product,
        image: imageUrl
      };

    });

    return products;

  } catch (error) {
    console.log("Error fetching products:", error);
    throw error;
  }
};
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchProducts,
  addProductThunk,
  editProductThunk,
  deleteProductThunk
} from "../slices/productSlice.js";

function AdminProducts() {

  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formError, setFormError] = useState("");

  // PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;

  const totalPages = Math.ceil(products.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;

  const currentProducts = products.slice(
    startIndex,
    startIndex + productsPerPage
  );

  // Keep current page valid after deleting products
  useEffect(() => {
    if (currentPage > totalPages && totalPages > 0) {
      setCurrentPage(totalPages);
    }

    if (totalPages === 0) {
      setCurrentPage(1);
    }
  }, [products.length, currentPage, totalPages]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
    rating: ""
  });

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      image: "",
      stock: "",
      rating: ""
    });

    setEditingId(null);
    setFormError("");
    setShowForm(false);
  };

  const handleEdit = (product) => {
    setEditingId(product.id);

    setFormData({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.imageName || product.image,
      stock: product.stock,
      rating: product.rating
    });

    setFormError("");
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setFormError("");

    const productData = {
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      rating: Number(formData.rating)
    };

    try {
      if (editingId !== null) {
        await dispatch(
          editProductThunk({
            id: editingId,
            productData
          })
        ).unwrap();

      } else {
        await dispatch(
          addProductThunk(productData)
        ).unwrap();
      }

      resetForm();

    } catch (error) {
      setFormError(error || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      await dispatch(
        deleteProductThunk(id)
      ).unwrap();

    } catch (error) {
      alert(error || "Failed to delete product");
    }
  };

  return (

    <div className="p-6">

      {/* HEADER */}

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-2xl font-semibold text-[#332823]">
          Products
        </h1>

        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-[#b9877d] hover:bg-[#a8756c] text-white px-5 py-2.5 rounded-lg transition"
        >
          + Add Product
        </button>

      </div>

      {/* ADD / EDIT POPUP */}

      {showForm && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl px-8 py-8 md:px-10 md:py-9">

            {/* POPUP HEADER */}

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-xl font-semibold text-[#332823]">

                {editingId !== null
                  ? "Edit Product"
                  : "Add New Product"}

              </h2>

              <button
                type="button"
                onClick={resetForm}
                className="text-gray-500 hover:text-red-500 text-2xl"
              >
                ×
              </button>

            </div>

            {/* FORM */}

            <form onSubmit={handleSubmit}>

              <div className="flex flex-col gap-5">

                {/* NAME */}

                <input
                  type="text"
                  name="name"
                  placeholder="Product Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="border border-[#e4d5c9] p-3 rounded-lg outline-none focus:border-[#b9877d] w-full"
                />

                {/* CATEGORY */}

                <input
                  type="text"
                  name="category"
                  placeholder="Category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="border border-[#e4d5c9] p-3 rounded-lg outline-none focus:border-[#b9877d]"
                />

                {/* PRICE */}

                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  value={formData.price}
                  onChange={handleChange}
                  min="0"
                  required
                  className="border border-[#e4d5c9] p-3 rounded-lg outline-none focus:border-[#b9877d]"
                />

                {/* STOCK */}

                <input
                  type="number"
                  name="stock"
                  placeholder="Stock"
                  value={formData.stock}
                  onChange={handleChange}
                  min="0"
                  required
                  className="border border-[#e4d5c9] p-3 rounded-lg outline-none focus:border-[#b9877d]"
                />

                {/* RATING */}

                <input
                  type="number"
                  name="rating"
                  placeholder="Rating (0 - 5)"
                  value={formData.rating}
                  onChange={handleChange}
                  min="0"
                  max="5"
                  step="0.1"
                  required
                  className="border border-[#e4d5c9] p-3 rounded-lg outline-none focus:border-[#b9877d]"
                />

                {/* IMAGE URL */}

                <input
                  type="text"
                  name="image"
                  placeholder="Paste Image URL"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  className="border border-[#e4d5c9] p-3 rounded-lg outline-none focus:border-[#b9877d]"
                />

                {/* DESCRIPTION */}

                <textarea
                  name="description"
                  placeholder="Product Description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="border border-[#e4d5c9] p-3 rounded-lg outline-none focus:border-[#b9877d] resize-none"
                />

              </div>

              {/* IMAGE PREVIEW */}

              {formData.image && (

                <div className="mt-4">

                  <p className="text-[#332823] mb-2">
                    Image Preview
                  </p>

                  <img
                    src={formData.image}
                    alt="Product Preview"
                    className="w-24 h-24 object-cover rounded-lg border"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                    onLoad={(e) => {
                      e.target.style.display = "block";
                    }}
                  />

                </div>

              )}

              {/* FORM ERROR */}

              {formError && (

                <p className="text-red-500 mt-3">
                  {formError}
                </p>

              )}

              {/* BUTTONS */}

              <div className="flex gap-3 mt-6">

                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#b9877d] hover:bg-[#a8756c] text-white py-3 rounded-lg disabled:opacity-50 transition"
                >

                  {loading
                    ? "Saving..."
                    : editingId !== null
                      ? "Update Product"
                      : "Add Product"}

                </button>

                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 border border-[#b9877d] text-[#332823] py-3 rounded-lg hover:bg-[#faf6f1] transition"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

      {/* LOADING */}

      {loading && products.length === 0 && (

        <p className="text-[#332823]">
          Loading products...
        </p>

      )}

      {/* API ERROR */}

      {error && (

        <p className="text-red-500 mb-4">
          {error}
        </p>

      )}

      {/* PRODUCTS TABLE */}

      <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

        <table className="w-full text-left">

          <thead className="bg-[#f7f1e9] text-[#332823]">

            <tr>
              <th className="p-4">Image</th>
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Stock</th>
              <th className="p-4">Rating</th>
              <th className="p-4">Actions</th>
            </tr>

          </thead>

          <tbody>

            {currentProducts.map((product) => (

              <tr key={product.id} className="border-b">

                {/* IMAGE */}

                <td className="p-4">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-14 h-14 object-cover rounded-lg"
                  />

                </td>

                {/* NAME */}

                <td className="p-4">
                  {product.name}
                </td>

                {/* CATEGORY */}

                <td className="p-4">
                  {product.category}
                </td>

                {/* PRICE */}

                <td className="p-4">
                  ₹{product.price}
                </td>

                {/* STOCK */}

                <td className="p-4">
                  {product.stock}
                </td>

                {/* RATING */}

                <td className="p-4">
                  {product.rating}
                </td>

                {/* ACTIONS */}

                <td className="p-4">

                  <div className="flex gap-3">

                    <button
                      onClick={() => handleEdit(product)}
                      className="text-blue-600"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="text-red-500"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))}

            {/* EMPTY STATE */}

            {!loading && products.length === 0 && (

              <tr>

                <td
                  colSpan="7"
                  className="text-center p-6 text-gray-500"
                >
                  No products found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

        {/* PAGINATION */}

        {products.length > productsPerPage && (

          <div className="flex justify-between items-center p-5 border-t border-[#e4d5c9]">
            
              <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-lg border border-[#e4d5c9] text-[#332823] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#f7f1e9]"
              >
                Previous
              </button>

            <p className="text-sm text-gray-500">
              Page {currentPage} of {totalPages}
            </p>

            

              <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-lg bg-[#b9877d] text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#a8756c]"
              >
                Next
              </button>


          </div>

        )}

      </div>

    </div>

  );

}

export default AdminProducts;
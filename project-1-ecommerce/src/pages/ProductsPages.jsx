import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../slices/productSlice.js";
import Card from "../components/card.jsx";
import { setCartMessage } from "../slices/authSlice.js";

function Products() {

  const dispatch = useDispatch();

  const { products, loading, error } = useSelector(
    (state) => state.products
  );


  // SEARCH STATE
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // CATEGORY STATE
  const [category, setCategory] = useState("All");

  // SORT STATE
  const [sort, setSort] = useState("");

  // PAGINATION STATE
  const [currentPage, setCurrentPage] = useState(1);

  // PRODUCTS PER PAGE
  const productsPerPage = 6;

  // FETCH PRODUCTS
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // DEBOUNCING
  useEffect(() => {

    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => {
      clearTimeout(timer);
    };

  }, [search]);

  // SEARCH + CATEGORY FILTER
  const filteredProducts = products.filter((product) => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;

  });

  // PRICE SORTING
  const sortedProducts = [...filteredProducts].sort((a, b) => {

    if (sort === "low") {
      return a.price - b.price;
    }

    if (sort === "high") {
      return b.price - a.price;
    }

    return 0;

  });

  // TOTAL PAGES
  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  // START INDEX
  const startIndex = (currentPage - 1) * productsPerPage;

  // CURRENT PAGE PRODUCTS
  const currentProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  // RESET PAGE WHEN SEARCH / CATEGORY / SORT CHANGES
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, category, sort]);

  // PREVIOUS PAGE
  const handlePrevious = () => {

    if (currentPage > 1) {

      setCurrentPage(currentPage - 1);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    }

  };

  // NEXT PAGE
  const handleNext = () => {

    if (currentPage < totalPages) {

      setCurrentPage(currentPage + 1);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    }

  };

  // LOADING
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#f8f3ed]">
        <h2 className="text-xl font-serif text-[#8b6258]">
          Loading Products...
        </h2>
      </div>
    );
  }

  // ERROR
  if (error) {
    return (
      <div className="text-center mt-20 bg-[#f8f3ed] min-h-screen pt-10">

        <p className="text-red-500 text-lg">
          {error}
        </p>

        <button
          onClick={() => dispatch(fetchProducts())}
          className="mt-4 bg-[#a97870] text-white px-6 py-3 rounded-full hover:bg-[#765149] transition duration-300"
        >
          Try Again
        </button>

      </div>
    );
  }

  return (

    <div className="min-h-screen bg-[#f8f3ed] px-5 md:px-10 py-12">

      {/* PAGE TITLE */}

      <div className="text-center mb-12">

        <p className="text-[#b9877d] uppercase tracking-[4px] text-sm mb-3">
          Avenza~ Collection
        </p>

        <h1 className="text-4xl md:text-5xl font-serif text-[#332823]">
          Our Products
        </h1>

        <p className="text-gray-500 mt-4 text-sm">
          Discover something beautiful, just for you.
        </p>

        <div className="w-20 h-[2px] bg-[#c69a87] mx-auto mt-6"></div>

      </div>

      {/* SEARCH + FILTERS */}

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 items-center">

        {/* SEARCH */}

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border border-[#e4d5c9] bg-white text-[#493832] p-3.5 rounded-full outline-none focus:border-[#b9877d] focus:ring-2 focus:ring-[#b9877d]/20 transition"
        />

        {/* CATEGORY FILTER */}

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full text-center border border-[#e4d5c9] bg-white text-[#493832] p-3.5 rounded-full outline-none focus:border-[#b9877d] focus:ring-2 focus:ring-[#b9877d]/20 cursor-pointer"
        >
          <option value="All">All Categories</option>
          <option value="Skincare">Skincare</option>
          <option value="Haircare">Haircare</option>
          <option value="Makeup">Makeup</option>
          <option value="Jewellery">Jewellery</option>
          <option value="Watches">Watches</option>
        </select>

        {/* PRICE SORTING */}

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="w-full text-center border border-[#e4d5c9] bg-white text-[#493832] p-3.5 rounded-full outline-none focus:border-[#b9877d] focus:ring-2 focus:ring-[#b9877d]/20 cursor-pointer"
        >
          <option value="">Price Sorting</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>

      </div>
      
      {/* PRODUCTS */}

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

        {currentProducts.length === 0 ? (

          <div className="col-span-full text-center py-20">

            <h2 className="text-3xl font-serif text-[#765149] mb-3">
              No Products Found
            </h2>

            <p className="text-gray-500">
              Try searching with another product name.
            </p>

          </div>

        ) : (

          currentProducts.map((product) => (

            <Card
              key={product.id}
              product={product}
            />

          ))

        )}

      </div>

      {/* PREVIOUS AND NEXT BUTTONS */}

      {totalPages > 1 && (

        <div className="flex justify-center items-center gap-5 mt-16">

          {/* PREVIOUS */}

          <button
            onClick={handlePrevious}
            disabled={currentPage === 1}
            className="bg-[#b9877d] text-white px-6 py-3 rounded-full hover:bg-[#765149] transition duration-300 disabled:bg-[#d8c8bd] disabled:cursor-not-allowed"
          >
            ← Previous
          </button>

          <span className="text-[#765149] font-medium text-sm">
            {currentPage} page of {totalPages}
          </span>

          {/* NEXT */}

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="bg-[#b9877d] text-white px-6 py-3 rounded-full hover:bg-[#765149] transition duration-300 disabled:bg-[#d8c8bd] disabled:cursor-not-allowed"
          >
            Next →
          </button>

        </div>

      )}

    </div>
  );
}
export default Products;
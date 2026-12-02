import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import { removeFromWishlist } from "../slices/wishlistSlice.js";

function Wishlist() {

  const dispatch = useDispatch();

  // Get wishlist products from Redux store
  const { wishlist } = useSelector(
    (state) => state.wishlist
  );

  // Remove product from wishlist
  const handleRemove = (id) => {
    dispatch(removeFromWishlist(id));
  };

  return (

    <div className="min-h-screen bg-[#faf6f1] px-5 py-10 md:px-10">

      {/* PAGE TITLE */}

      <div className="text-center mb-12">

        <p className="text-sm uppercase tracking-[4px] text-[#b9877d] mb-3">
          Your Favorites
        </p>

        <h1 className="text-4xl md:text-5xl font-serif text-[#332823]">
          My Wishlist <span className="text-[#b9877d]">♡</span>
        </h1>

        <p className="text-gray-500 mt-3 text-sm">
          Your little collection of favorites.
        </p>

      </div>

      {wishlist.length === 0 ? (

        // EMPTY WISHLIST

        <div className="text-center mt-20 bg-white max-w-xl mx-auto rounded-3xl p-10 shadow-sm border border-[#eee3da]">

          <div className="text-6xl text-[#b9877d] mb-5">
            ♡
          </div>

          <h2 className="text-2xl font-serif text-[#332823]">
            Your Wishlist is Empty!
          </h2>

          <p className="text-gray-500 mt-3 text-sm leading-6">
            You haven't added any products yet.
            Start exploring and save your favorites here.
          </p>

          <Link
            to="/products"
            className="inline-block bg-[#b9877d] text-white px-7 py-3 rounded-full mt-7 hover:bg-[#765149] transition duration-300 text-sm tracking-wide"
          >
            Explore Products
          </Link>

        </div>

      ) : (

        // WISHLIST PRODUCTS

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 max-w-7xl mx-auto">

          {wishlist.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm p-5 border border-[#eee3da] hover:shadow-xl hover:-translate-y-1 transition duration-300"
            >

              {/* PRODUCT IMAGE */}

              <div className="bg-[#faf6f1] rounded-xl p-3">

                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-52 object-contain rounded-lg"
                />

              </div>

              {/* PRODUCT NAME */}

              <h2 className="text-xl font-serif text-[#332823] mt-5">
                {product.name}
              </h2>

              {/* PRODUCT PRICE */}

              <p className="text-[#b9877d] font-semibold text-xl mt-3">
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              {/* VIEW DETAILS */}

              <Link
                to={`/product/${product.id}`}
                className="block text-center bg-[#b9877d] text-white py-3 rounded-full mt-5 hover:bg-[#765149] transition duration-300 text-sm tracking-wide"
              >
                View Details
              </Link>

              {/* REMOVE FROM WISHLIST */}

              <button
                onClick={() => handleRemove(product.id)}
                className="w-full border border-[#b9877d] text-[#b9877d] py-3 rounded-full mt-3 hover:bg-[#b9877d] hover:text-white transition duration-300 text-sm"
              >
                ♥ Remove from Wishlist
              </button>

            </div>

          ))}

        </div>

      )}

    </div>

  );

}

export default Wishlist;
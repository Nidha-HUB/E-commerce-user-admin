import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  fetchUsers,
  changeUserStatus
} from "../slices/userSlices.js";

function AdminUsers() {

  const dispatch = useDispatch();

  const { users, loading, error } = useSelector(
    (state) => state.users
  );

  const [search, setSearch] = useState("");

  // DEBOUNCED SEARCH
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {

    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => {
      clearTimeout(timer);
    };

  }, [search]);


  // FETCH USERS
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);


  // BLOCK / UNBLOCK
  const handleStatus = (user) => {

    dispatch(
      changeUserStatus({
        id: user.id,
        isBlocked: !user.isBlocked
      })
    );

  };


  // SEARCH USERS
  const filteredUsers = users.filter((user) => {

    return (
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
      user.email.toLowerCase().includes(debouncedSearch.toLowerCase())
    );

  });


  return (

    <div className="p-6">

      {/* HEADER */}

      <div className="mb-6">

        <h1 className="text-2xl font-semibold text-[#332823]">
          Users
        </h1>

        <p className="text-gray-500 mt-1">
          Manage registered users
        </p>

      </div>


      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:max-w-sm border border-[#e4d5c9] bg-white p-3 rounded-lg outline-none focus:border-[#b9877d] mb-6"
      />


      {/* LOADING */}

      {loading && (

        <p className="text-[#332823]">
          Loading users...
        </p>

      )}


      {/* ERROR */}

      {error && (

        <p className="text-red-500 mb-4">
          {error}
        </p>

      )}


      {/* USERS TABLE */}

      {!loading && (

        <div className="bg-white rounded-xl shadow-sm overflow-x-auto">

          <table className="w-full text-left">

            <thead className="bg-[#f7f1e9] text-[#332823]">

              <tr>
                <th className="p-4">No.</th>
                <th className="p-4">Name</th>
                <th className="p-4">Email</th>
                <th className="p-4">Status</th>
                <th className="p-4">Action</th>
              </tr>

            </thead>


            <tbody>

              {filteredUsers.map((user, index) => (

                <tr key={user.id} className="border-b">

                  <td className="p-4">
                    {index + 1}
                  </td>

                  <td className="p-4">
                    {user.name}
                  </td>

                  <td className="p-4">
                    {user.email}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        user.isBlocked
                          ? "bg-red-100 text-red-600"
                          : "bg-green-100 text-green-600"
                      }`}
                    >
                      {user.isBlocked ? "Blocked" : "Active"}
                    </span>

                  </td>

                  <td className="p-4">

                    <button
                      onClick={() => handleStatus(user)}
                      className={`px-4 py-2 rounded-lg text-white ${
                        user.isBlocked
                          ? "bg-red-500 hover:bg-red-600"
                          : "bg-green-600 hover:bg-green-700"
                      }`}
                    >
                      {user.isBlocked ? "Unblock" : "Block"}
                    </button>

                  </td>

                </tr>

              ))}


              {/* EMPTY STATE */}

              {filteredUsers.length === 0 && (

                <tr>

                  <td
                    colSpan="5"
                    className="text-center p-6 text-gray-500"
                  >
                    No users found.
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      )}

    </div>

  );

}

export default AdminUsers;
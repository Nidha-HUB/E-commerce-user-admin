function NotFound() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-[#faf6f1]">
      <h1 className="text-6xl font-bold text-[#b9877d]">
        404
      </h1>

      <h2 className="text-2xl font-semibold mt-4">
        Page Not Found!
      </h2>

      <p className="text-gray-500 mt-2">
        Sorry, the page you are looking for doesn't exist.
      </p>

      <a
        href="/"
        className="mt-6 px-6 py-3 bg-[#b9877d] text-white rounded-lg"
      >
        Go to Home
      </a>
    </div>
  );
}

export default NotFound;
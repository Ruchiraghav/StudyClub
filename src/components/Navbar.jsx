import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-gray-100 py-4 shadow-md">
      <div className="container mx-auto flex justify-center space-x-6">
        <Link
          to="/"
          className="text-indigo-600 font-medium hover:underline transition duration-200"
        >
          Home
        </Link>
        <Link
          to="/register"
          className="text-indigo-600 font-medium hover:underline transition duration-200"
        >
          Register
        </Link>
        <Link
          to="/login"
          className="text-indigo-600 font-medium hover:underline transition duration-200"
        >
          Login
        </Link>
        <Link
          to="/join"
          className="text-indigo-600 font-medium hover:underline transition duration-200"
        >
          Join Club
        </Link>
              <Link
        to="/create-club"
        className="text-indigo-600 font-medium hover:underline transition duration-200"
      >
        Create Club
      </Link>

                <Link
        to="/clubs"
        className="text-indigo-600 font-medium hover:underline transition duration-200"
      >
        Club list
      </Link>
      </div>
    </nav>
  );
};

export default Navbar;


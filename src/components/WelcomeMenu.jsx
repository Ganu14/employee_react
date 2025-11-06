import { Link } from "react-router-dom";

function WelcomeMenu() {
  return (
    <div className="bg-white shadow-md">
      <nav className="flex justify-between items-center px-6 py-4">
        {/* Left: Brand */}
        <h1 className="text-2xl font-bold text-indigo-600">MyBrand</h1>

        {/* Right: Menu Links */}
        <ul className="flex space-x-6">
          <li>
            <Link to={"/login"} className="text-gray-700 hover:text-indigo-600 font-medium">
              Login
            </Link>
          </li>
          <li>

            <Link
              to={"/signup"}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition"
            >
              Sign Up
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default WelcomeMenu;

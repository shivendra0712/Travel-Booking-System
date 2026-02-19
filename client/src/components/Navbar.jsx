import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { logoutUser } from "../store/features/auth/authThunks";

export default function Navbar() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
    setProfileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-rose-500 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-lg">✈️</span>
            </div>
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-rose-600 bg-clip-text text-transparent">
              WanderWings
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {!user ? (
              <>
                <Link to="/" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                  Home
                </Link>
                <Link to="/login" className="px-6 py-2 bg-gradient-to-r from-orange-500 to-rose-500 text-white rounded-lg font-bold hover:shadow-lg hover:scale-105 transition-all duration-300">
                  Sign In
                </Link>
              </>
            ) : (
              <>
                {user?.role === "buyer" && (
                  <>
                    <Link to="/" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                      Home
                    </Link>
                    <Link to="/buyer" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                      Dashboard
                    </Link>
                  </>
                )}

                {user?.role === "supplier" && (
                  <>
                    <Link to="/" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                      Home
                    </Link>
                    <Link to="/supplier" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                      Dashboard
                    </Link>
                    {/* <Link to="/supplier/add-service" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                      Add Service
                    </Link> */}
                  </>
                )}

                {user?.role === "admin" && (
                  <>
                    <Link to="/" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                      Home
                    </Link>

                    <Link to="/admin" className="text-gray-700 hover:text-orange-600 transition-colors font-medium">
                      Admin Panel
                    </Link>
                  </>
                )}

                {/* Profile Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-rose-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {user?.name?.charAt(0) || user?.email?.charAt(0)}
                    </div>
                    <span className="text-sm font-medium text-gray-700">{user?.name || user?.email}</span>
                  </button>

                  {/* Dropdown Menu */}
                  {profileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 py-2">
                      <div className="px-4 py-2 text-sm text-gray-500 border-b border-gray-200">
                        <p className="font-semibold">{user?.name}</p>
                        <p className="text-xs text-gray-400">{user?.email}</p>
                        <p className="text-xs text-orange-600 font-semibold mt-1 capitalize">{user?.role}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium"
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

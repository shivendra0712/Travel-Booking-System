import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMyServices } from "../../store/features/services/serviceThunks";
import { Link } from "react-router-dom";

export default function SupplierDashboard() {
  const dispatch = useDispatch();
  const { myServices = [], loading } = useSelector(state => state.services);

  useEffect(() => {
    dispatch(fetchMyServices());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl font-semibold animate-pulse">
          Loading your services...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* Header */}
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
            Supplier Dashboard
          </h1>
          <p className="text-gray-500">
            Manage your services and bookings
          </p>
        </div>
        <Link
          to="/supplier/add-service"
          className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-6 py-2.5 rounded-lg font-bold hover:shadow-lg transition-all duration-300"
        >
          + Add New Service
        </Link>
      </div>

      {/* Services Grid */}
      {myServices.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
          <p className="text-gray-500 text-lg mb-4">No services yet</p>
          <Link
            to="/supplier/add-service"
            className="inline-block bg-gradient-to-r from-orange-500 to-rose-500 text-white px-6 py-2.5 rounded-lg font-bold hover:shadow-lg transition-all duration-300"
          >
            Create Your First Service
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myServices.map(service => (
            <div
              key={service._id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden border"
            >
              {/* Service Image */}
              {service.image ? (
                <div className="h-40 bg-gray-200 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="h-40 bg-gradient-to-br from-orange-200 to-rose-200 flex items-center justify-center">
                  <span className="text-4xl">✈️</span>
                </div>
              )}

              {/* Service Details */}
              <div className="p-4">
                <h3 className="text-xl font-bold text-gray-800 mb-2">
                  {service.title}
                </h3>

                {service.description && (
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {service.description}
                  </p>
                )}

                <div className="space-y-2 mb-4">
                  {/* Price */}
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 font-medium">Price:</span>
                    <span className="text-xl font-bold text-orange-600">
                      ₹{service.price}
                    </span>
                  </div>

                  {/* Availability */}
                  {service.availability !== undefined && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 font-medium">Availability:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        service.availability
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {service.availability ? "Available" : "Unavailable"}
                      </span>
                    </div>
                  )}

                  {/* Status */}
                  {service.status && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 font-medium">Status:</span>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        service.status === "approved"
                          ? "bg-green-100 text-green-700"
                          : service.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {service.status?.charAt(0).toUpperCase() + service.status?.slice(1)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium transition">
                    Edit
                  </button>
                  <button className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg font-medium transition">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}

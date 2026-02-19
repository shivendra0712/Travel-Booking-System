import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchServices } from "../../store/features/services/serviceThunks";
import { createBooking, fetchMyBookings } from "../../store/features/booking/bookingThunks";
import { Link } from "react-router-dom";

export default function BuyerHome() {

  const dispatch = useDispatch();
  const { services = [], loading: servicesLoading } = useSelector((state) => state.services);
  const { bookings = [], loading: bookingsLoading } = useSelector((state) => state.booking);
  
  const [selectedService, setSelectedService] = useState(null);
  const [bookingForm, setBookingForm] = useState({
    serviceId: "",
    bookingDate: "",
    numberOfDays: 1,
    notes: ""
  });
  const [showBookingModal, setShowBookingModal] = useState(false);

  useEffect(() => {
    dispatch(fetchServices());
    dispatch(fetchMyBookings());
  }, [dispatch]);

  const handleOpenBooking = (service) => {
    setSelectedService(service);
    setBookingForm({
      ...bookingForm,
      serviceId: service._id
    });
    setShowBookingModal(true);
  };

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    if (!bookingForm.bookingDate || !bookingForm.numberOfDays) {
      alert("Please fill all fields");
      return;
    }
    dispatch(createBooking(bookingForm)).then(() => {
      setShowBookingModal(false);
      setBookingForm({
        serviceId: "",
        bookingDate: "",
        numberOfDays: 1,
        notes: ""
      });
      dispatch(fetchMyBookings());
    });
  };

  if (servicesLoading && bookingsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl font-semibold animate-pulse">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-6">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          Welcome to WanderWings
        </h1>
        <p className="text-gray-600 mt-2">
          Discover amazing travel services and book your next adventure
        </p>
      </div>

      {/* My Bookings Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">My Bookings</h2>
          <span className="bg-blue-100 text-blue-700 text-sm font-semibold px-3 py-1 rounded-full">
            {bookings.length}
          </span>
        </div>

        {bookings.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
            <p className="text-gray-500 text-lg mb-4">No bookings yet</p>
            <p className="text-gray-400">Browse services below and make your first booking!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookings.map((booking) => (
              <div
                key={booking._id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow border overflow-hidden"
              >
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-4 py-3">
                  <h3 className="text-white font-bold text-lg">
                    {booking.service?.title || "Service"}
                  </h3>
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Booking Date:</span>
                    <span className="font-semibold text-gray-800">
                      {new Date(booking.bookingDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Days:</span>
                    <span className="font-semibold text-gray-800">
                      {booking.numberOfDays} day(s)
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Status:</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      booking.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : booking.status === "pending"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}>
                      {booking.status?.charAt(0).toUpperCase() + booking.status?.slice(1)}
                    </span>
                  </div>
                  {booking.notes && (
                    <div className="pt-2 border-t">
                      <p className="text-sm text-gray-600">
                        <strong>Notes:</strong> {booking.notes}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Available Services Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-800">Available Services</h2>
          <span className="bg-orange-100 text-orange-700 text-sm font-semibold px-3 py-1 rounded-full">
            {services.length}
          </span>
        </div>

        {services.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
            <p className="text-gray-500 text-lg">No services available at the moment</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div
                key={service._id}
                className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden border"
              >
                {/* Service Image */}
                {service.image ? (
                  <div className="h-48 bg-gray-200 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-48 bg-gradient-to-br from-orange-200 to-rose-200 flex items-center justify-center">
                    <span className="text-5xl">✈️</span>
                  </div>
                )}

                {/* Service Details */}
                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">
                    {service.title}
                  </h3>

                  {service.description && (
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {service.description}
                    </p>
                  )}

                  <div className="space-y-2 mb-4 border-t pt-3">
                    {/* Price */}
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600 font-medium">Price:</span>
                      <span className="text-2xl font-bold text-orange-600">
                        ₹{service.price}
                      </span>
                    </div>

                    {/* Availability */}
                    {service.availability !== undefined && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600 font-medium">Status:</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          service.availability
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}>
                          {service.availability ? "Available" : "Unavailable"}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenBooking(service)}
                      disabled={!service.availability}
                      className={`flex-1 py-2 rounded-lg font-bold transition ${
                        service.availability
                          ? "bg-gradient-to-r from-orange-500 to-rose-500 text-white hover:shadow-lg"
                          : "bg-gray-300 text-gray-600 cursor-not-allowed"
                      }`}
                    >
                      Book Now
                    </button>
                    <Link
                      to={`/service/${service._id}`}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg font-bold transition text-center"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-orange-500 to-rose-500 px-6 py-4">
              <h2 className="text-xl font-bold text-white">
                Book: {selectedService?.title}
              </h2>
              <p className="text-orange-100 text-sm">₹{selectedService?.price} per day</p>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmitBooking} className="p-6 space-y-4">
              
              {/* Booking Date */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Booking Date *
                </label>
                <input
                  type="date"
                  required
                  value={bookingForm.bookingDate}
                  onChange={(e) => setBookingForm({ ...bookingForm, bookingDate: e.target.value })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
              </div>

              {/* Number of Days */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Number of Days *
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  required
                  value={bookingForm.numberOfDays}
                  onChange={(e) => setBookingForm({ ...bookingForm, numberOfDays: parseInt(e.target.value) })}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Special Requests (Optional)
                </label>
                <textarea
                  rows="3"
                  value={bookingForm.notes}
                  onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                  placeholder="Any special requirements..."
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-200 resize-none"
                />
              </div>

              {/* Total Price */}
              <div className="bg-gray-50 p-3 rounded-lg border">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-medium">Total Price:</span>
                  <span className="text-2xl font-bold text-orange-600">
                    ₹{(selectedService?.price * bookingForm.numberOfDays).toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={bookingsLoading}
                  className="flex-1 bg-gradient-to-r from-orange-500 to-rose-500 text-white font-bold py-2.5 rounded-lg hover:shadow-lg transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {bookingsLoading ? "Booking..." : "Confirm Booking"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowBookingModal(false)}
                  className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}

import { configureStore } from "@reduxjs/toolkit";

// Slices
import authReducer from "./features/auth/authSlice";
import serviceReducer from "./features/services/serviceSlice";
import bookingReducer from "./features/booking/bookingSlice";
import adminReducer from "./features/admin/adminSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    services: serviceReducer,
    booking: bookingReducer,
    admin: adminReducer
  }

//   devTools: process.env.NODE_ENV !== "production"
});

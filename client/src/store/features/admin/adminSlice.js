import { createSlice } from "@reduxjs/toolkit";
import {
  fetchBookings,
  fetchSuppliers,
  approveSupplier,
  fetchPendingServices,
  approveService
} from "./adminThunks";

const initialState = {
  bookings: [],
  suppliers: [],
  services: [],
  loading: false,
  error: null
};

const adminSlice = createSlice({
  name: "admin",
  initialState,

  reducers: {},

  extraReducers: (builder) => {

    /* ================= BOOKINGS ================= */

    builder
      .addCase(fetchBookings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBookings.fulfilled, (state, action) => {
        state.loading = false;
        state.bookings = action.payload;
      })
      .addCase(fetchBookings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    /* ================= SUPPLIERS ================= */

    builder
      .addCase(fetchSuppliers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.loading = false;
        state.suppliers = action.payload;
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(approveSupplier.pending, (state) => {
        state.loading = true;
      })
      .addCase(approveSupplier.fulfilled, (state, action) => {
        state.loading = false;
        state.suppliers = state.suppliers.filter(
          (u) => u._id !== action.payload
        );
      })
      .addCase(approveSupplier.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    /* ================= SERVICES ================= */

    builder
      .addCase(fetchPendingServices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPendingServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchPendingServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    builder
      .addCase(approveService.pending, (state) => {
        state.loading = true;
      })
      .addCase(approveService.fulfilled, (state, action) => {
        state.loading = false;
        state.services = state.services.filter(
          (s) => s._id !== action.payload
        );
      })
      .addCase(approveService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  }
});

export default adminSlice.reducer;

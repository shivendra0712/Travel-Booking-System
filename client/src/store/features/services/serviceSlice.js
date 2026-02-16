import { createSlice } from "@reduxjs/toolkit";
import {
  fetchServices,
  createService,
  fetchMyServices
} from "./serviceThunks";

const initialState = {
  services: [],
  myServices: [],
  loading: false,
  error: null
};

const serviceSlice = createSlice({
  name: "services",
  initialState,

  reducers: {},

  extraReducers: (builder) => {

    // FETCH ALL SERVICES
    builder
      .addCase(fetchServices.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchServices.fulfilled, (state, action) => {
        state.loading = false;
        state.services = action.payload;
      })
      .addCase(fetchServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // CREATE SERVICE
    builder
      .addCase(createService.pending, (state) => {
        state.loading = true;
      })
      .addCase(createService.fulfilled, (state, action) => {
        state.loading = false;
        state.myServices.push(action.payload);
      })
      .addCase(createService.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // FETCH MY SERVICES
    builder
      .addCase(fetchMyServices.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchMyServices.fulfilled, (state, action) => {
        state.loading = false;
        state.myServices = action.payload;
      })
      .addCase(fetchMyServices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

  }
});

export default serviceSlice.reducer;

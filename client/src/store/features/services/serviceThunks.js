import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import toast from "react-hot-toast";


// GET ALL APPROVED SERVICES (Buyer)
export const fetchServices = createAsyncThunk(
  "services/fetchAll",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/services");
      return res.data.data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to load services";

      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);


// CREATE SERVICE (Supplier)
export const createService = createAsyncThunk(
  "services/create",
  async (data, thunkAPI) => {
    try {
      const res = await api.post("/services", data);
      toast.success("Service created successfully");
      return res.data.data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Service creation failed";

      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);


// GET MY SERVICES (Supplier)
export const fetchMyServices = createAsyncThunk(
  "services/my",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/services/my");
      return res.data.data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Failed to load your services";

      toast.error(message);
      return thunkAPI.rejectWithValue(message);
    }
  }
);

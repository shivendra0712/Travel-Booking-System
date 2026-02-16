import { createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../../services/api";
import toast from "react-hot-toast";


// GET ALL BOOKINGS
export const fetchBookings = createAsyncThunk(
  "admin/bookings",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/admin/bookings");
      return res.data.data;
    } catch {
      toast.error("Failed to load bookings");
      return thunkAPI.rejectWithValue();
    }
  }
);


// GET ALL SUPPLIERS
export const fetchSuppliers = createAsyncThunk(
  "admin/suppliers",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/admin/suppliers");
      return res.data.data;
    } catch {
      toast.error("Failed to load suppliers");
      return thunkAPI.rejectWithValue();
    }
  }
);


// APPROVE SUPPLIER
export const approveSupplier = createAsyncThunk(
  "admin/approveSupplier",
  async (id, thunkAPI) => {
    try {
      await api.put(`/admin/supplier/${id}`);
      toast.success("Supplier approved");
      return id;
    } catch {
      toast.error("Approval failed");
      return thunkAPI.rejectWithValue();
    }
  }
);


// GET PENDING SERVICES
export const fetchPendingServices = createAsyncThunk(
  "admin/services",
  async (_, thunkAPI) => {
    try {
      const res = await api.get("/admin/services");
      return res.data.data;
    } catch {
      toast.error("Failed to load services");
      return thunkAPI.rejectWithValue();
    }
  }
);


// APPROVE SERVICE
export const approveService = createAsyncThunk(
  "admin/approveService",
  async (id, thunkAPI) => {
    try {
      await api.put(`/admin/service/${id}`);
      toast.success("Service approved");
      return id;
    } catch {
      toast.error("Approval failed");
      return thunkAPI.rejectWithValue();
    }
  }
);

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getErrorMessage } from "../../services/helper/global.helper";
import axiosInstance from "../../lib/axiosInstance";
import { ENDPOINT } from "../../services/helper/endpoint";
import type { FarmerInitialState } from "../../typescript/type/farmer.type";



const initialState: FarmerInitialState = {
  error: null,
  loading: false,
  pendingFarmerList: [],
};

export const registerFarmer = createAsyncThunk(
  "farmer/register",
  async (data: FormData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(
        `${ENDPOINT.farmer.register}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const pendingFarmer = createAsyncThunk(
  "farmer/pending",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`${ENDPOINT.farmer.pending}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const approveFarmer = createAsyncThunk(
  "farmer/approve",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.patch(
        `${ENDPOINT.farmer.approveById}/${id}`,
      );
      return {
        id: id,
        data: response.data,
      };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);


export const rejectFarmer = createAsyncThunk(
    "farmer/reject",
    async(id:string, {rejectWithValue})=>{
        try {
            const response = await axiosInstance.patch(`${ENDPOINT.farmer.rejectById}/${id}`)
            return {
                id: id,
                data: response.data
            }
            
        } catch (error) {
            return rejectWithValue(getErrorMessage(error))
            
        }
    }
)

const farmerSlice = createSlice({
  name: "farmer/slice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerFarmer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerFarmer.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(registerFarmer.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || "Failed to register as farmer";
      })
      .addCase(pendingFarmer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(pendingFarmer.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // console.log(action.payload);
        state.pendingFarmerList = action.payload.data;
      })
      .addCase(pendingFarmer.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed";
      })
      .addCase(approveFarmer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(approveFarmer.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.pendingFarmerList = state.pendingFarmerList.filter(
          (farmer) => farmer._id !== action.payload.id,
        )
      })
      .addCase(approveFarmer.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to approve";
      })
      .addCase(rejectFarmer.pending, (state)=>{
        state.error = null;
        state.loading = true
      })
      .addCase(rejectFarmer.fulfilled, (state, action)=>{
        state.loading = false
        state.error = null
        state.pendingFarmerList = state.pendingFarmerList.filter((farmer)=> farmer._id !== action.payload.id)
      })
      .addCase(rejectFarmer.rejected, (state, action)=>{
        state.loading = false;
        state.error = action.payload as string || "Failed to reject"
      })
  },
});

export default farmerSlice.reducer;

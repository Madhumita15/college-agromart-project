import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/axiosInstance";
import { ENDPOINT } from "../../services/helper/endpoint";
import { getErrorMessage } from "../../services/helper/global.helper";


export type ProductType = {
    name: string;
    description: string;
    price: number;
    categoryId: string;
    inStock: boolean;
    farmerId: string;
    averageRating: number;
    totalReviews: number;
    isDelete: boolean;
    _id: string;
    image: string;
    createdAt: string;
    updatedAt: string
}

export type ProductInitialState ={
    error: string | null;
    loading: boolean;
    productList: ProductType[];
    productById: ProductType | null
}

const initialState: ProductInitialState = {
  error: null,
  loading: false,
  productList: [],
  productById: null,
};

export const getAllProduct = createAsyncThunk(
  "product/get",
  async ({page, limit}, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`${ENDPOINT.product.list}?page=${page}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createProduct = createAsyncThunk(
  "product/create",
  async (data:FormData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`${ENDPOINT.product.create}`, data, {
        headers: {
            "Content-Type": "multipart/form-data"
        }
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const getProductById = createAsyncThunk(
  "product/getById",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `${ENDPOINT.product.list}/${id}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateProduct = createAsyncThunk(
  "product/update",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(
        `${ENDPOINT.product.list}/${id}`,
        data,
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

export const deleteProduct = createAsyncThunk(
  "product/delete",
  async (id: string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(
        `${ENDPOINT.product.list}/${id}`,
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

const productSlice = createSlice({
  name: "product/slice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        console.log(action.payload);
        state.productList = action.payload.data;
      })
      .addCase(getAllProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch category";
      })
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        console.log(action.payload);
        state.productList.push(action.payload.data);
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch category";
      })
      .addCase(getProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        console.log(action.payload);
        state.productById = action.payload.data;
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || "Failed to fetch categoryById";
      })
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        console.log(action.payload);
        state.productList = state.productList.map((product) =>
          product._id === action.payload.id
            ? action.payload.data.data
            : product,
        );
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch category";
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        console.log(action.payload);
        state.productList = state.productList.filter(
          (product) => product._id !== action.payload.id,
        );
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch category";
      });
  },
});

export default productSlice.reducer;

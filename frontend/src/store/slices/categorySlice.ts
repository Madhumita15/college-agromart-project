import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getErrorMessage } from "../../services/helper/global.helper";
import axiosInstance from "../../lib/axiosInstance";
import { ENDPOINT } from "../../services/helper/endpoint";
import type { categoryInitialState, CategoryType } from "../../typescript/type/category.type";



const initialState: categoryInitialState = {
  error: null,
  loading: false,
  categoryList: [],
  categoryById: null,
};

export const createCategory = createAsyncThunk<
  {
    data: CategoryType;
    success: boolean;
    message: string;
  },
  { name: string },
  { rejectValue: string }
>("category/create", async (data, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post(
      `${ENDPOINT.category.create}`,
      data,
    );
    console.log("response from category thunk", response);
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const getAllCategory = createAsyncThunk(
  "category/get",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `${ENDPOINT.category.getCategory}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const updateCategory = createAsyncThunk(
  "category/update",
  async (
    { id, data }: { id: string; data: { name: string } },
    { rejectWithValue },
  ) => {
    try {
      const response = await axiosInstance.put(
        `${ENDPOINT.category.getCategory}/${id}`,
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

export const deleteCategory = createAsyncThunk(
  "category/delete",
  async (id:string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.delete(
        `${ENDPOINT.category.getCategory}/${id}`,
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

export const getCategoryById = createAsyncThunk(
  "category/getById",
  async (id:string, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(
        `${ENDPOINT.category.getCategory}/${id}`,
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const categorySlice = createSlice({
  name: "category/slice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        console.log("response from catgory slice", action.payload);
        state.categoryList.push(action.payload.data);
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to create category";
      })
      .addCase(getAllCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // console.log(action.payload);
        state.categoryList = action.payload.data;
      })
      .addCase(getAllCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch category";
      })
      .addCase(getCategoryById.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // console.log(action.payload);
        state.categoryById = action.payload.data;
      })
      .addCase(getCategoryById.rejected, (state, action) => {
        state.loading = false;
        state.error =
          (action.payload as string) || "Failed to fetch categoryById";
      })
      .addCase(updateCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // console.log(action.payload);
        state.categoryList = state.categoryList.map((category) =>
          category._id === action.payload.id
            ? action.payload.data.data
            : category,
        );
      })
      .addCase(updateCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch category";
      })
      .addCase(deleteCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        console.log(action.payload);
        state.categoryList = state.categoryList.filter(
          (category) => category._id !== action.payload.id,
        );
      })
      .addCase(deleteCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || "Failed to fetch category";
      });
  },
});
export default categorySlice.reducer;

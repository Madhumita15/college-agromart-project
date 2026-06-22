import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../../lib/axiosInstance";
import { toast } from "sonner";
import Cookies from "js-cookie";
import type {
  LoginResponse,
  RegisterResponse,
} from "../../typescript/type/auth.type";
import type { AuthState } from "../../typescript/interface/auth.interface";
import { getErrorMessage } from "../../services/helper/global.helper";
import { ENDPOINT } from "../../services/helper/endpoint";
const role = Cookies.get("role") ?? null;
const token = Cookies.get("token") ?? null;
const user = Cookies.get("user")
  ? JSON.parse(Cookies.get("user") as string)
  : null;

const initialState: AuthState = {
  loading: false,
  registerError: null,
  loginError: null,
  token: token,
  user: user,
  role: role,
  userById: null,
  error: null,
  allUsers: []
};

export const registerUser = createAsyncThunk<
  RegisterResponse,
  FormData,
  { rejectValue: string }
>("auth/register", async (data, { rejectWithValue }) => {
  try {
    console.log(ENDPOINT.auth.register);
    const response = await axiosInstance.post(
      `${ENDPOINT.auth.register}`,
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
});

export const loginUser = createAsyncThunk<
  LoginResponse,
  { email: string; password: string },
  { rejectValue: string }
>("/auth/login", async (data, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post(`${ENDPOINT.auth.login}`, data);
    return response.data;
  } catch (error) {
    return rejectWithValue(getErrorMessage(error));
  }
});

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post(`${ENDPOINT.auth.logout}`);
      return response;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const getAllUser = createAsyncThunk(
  "auth/allUser", 
  async(_, {rejectWithValue})=>{
    try {
      const response = await axiosInstance.get(`${ENDPOINT.auth.allUsers}`)
      return response.data
      
    } catch (error) {
      return rejectWithValue(getErrorMessage(error))
      
    }

  }
)

export const getUserById = createAsyncThunk(
  "auth/getUserById",
  async ({ id }: { id: string | undefined | null }, { rejectWithValue }) => {
    // console.log("id", id)
    try {
      const response = await axiosInstance.get(
        `${ENDPOINT.auth.userById}/${id}`,
      );
      console.log("response", response);
      return response.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.registerError = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })
      .addCase(registerUser.rejected, (state) => {
        state.loading = false;
        state.registerError = "Soemthing went wrong";
      })
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.loginError = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        console.log("login user details", action.payload);
        state.user = action.payload?.data;
        state.token = action.payload?.token;
        state.role = action.payload?.data.role;
        Cookies.set("token", action.payload?.token, {
          expires: 7 * 24 * 60 * 60
        });
        Cookies.set("role", action.payload?.data.role, {
          expires: 7 * 24 * 60 * 60
        });
        Cookies.set("user", JSON.stringify(action.payload?.data), {
          expires: 7 * 24 * 60 * 60
        });
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        console.log("error coming from login user", action?.payload);
        state.loginError = action?.payload as string;
      })
      .addCase(logoutUser.fulfilled, (state, action) => {
        console.log("logout action response", action.payload);
        state.token = null;
        state.role = null;
        state.user = { id: null, role: null, name: null, email: null };
        Cookies.remove("token");
        Cookies.remove("role");
        Cookies.remove("user");
        window.location.href = "/login"
      })
      .addCase(logoutUser.rejected, (state, action) => {
        console.log(action.payload);
        toast.success("Logout Failed");
        state.error = action.payload as string;
      })
      .addCase(getUserById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserById.fulfilled, (state, action) => {
        state.loading = false;
        console.log("successfull message", action.payload);
        state.userById = action.payload.data;
      })
      .addCase(getUserById.rejected, (state, action) => {
        console.log(action.payload);
        state.error = action.payload as string;
      })
      .addCase(getAllUser.pending, (state)=>{
        state.loading = true;
        state.error = null
      })
      .addCase(getAllUser.fulfilled, (state, action)=>{
        state.loading = false;
        state.error = null;
        console.log(action.payload)
        state.allUsers = action.payload.allexistingUsers

      })
      .addCase(getAllUser.rejected, (state, action)=>{
        state.loading = false;
        state.error = action.payload as string || "Failed to get all user"
      })
  },
});

export default authSlice.reducer;

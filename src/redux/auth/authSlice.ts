import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import authService from "@/services/api/auth";
import StorageHelper from "@/utils/storageHelper";
import type { AuthInfo, LoginRequest, RegisterRequest } from "@/types/auth";

interface AuthState {
  user: AuthInfo | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: string | null;
}

// Async thunks
export const loginUser = createAsyncThunk(
  "auth/login",
  async (loginData: LoginRequest, { rejectWithValue }) => {
    try {
      const response = await authService.login(loginData);

      if (response.status === "SUCCESS") {
        // Store tokens and user info
        StorageHelper.setAccessToken(response.data.accessToken);
        StorageHelper.setRefreshToken(response.data.refreshToken);
        StorageHelper.setUserInfo(response.data.user);

        return response.data;
      } else {
        return rejectWithValue(response.message || "Login failed");
      }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Login failed",
      );
    }
  },
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await authService.logout();
      StorageHelper.clearAuthData();
      return null;
    } catch (error: any) {
      // Even if API call fails, clear local storage
      StorageHelper.clearAuthData();
      return null;
    }
  },
);

export const getCurrentUser = createAsyncThunk(
  "auth/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const response = await authService.getCurrentUser();

      if (response.status === "SUCCESS") {
        StorageHelper.setUserInfo(response.data);
        return response.data;
      } else {
        return rejectWithValue(response.message || "Failed to get user info");
      }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message ||
          error.message ||
          "Failed to get user info",
      );
    }
  },
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async (registerData: RegisterRequest, { rejectWithValue }) => {
    try {
      const response = await authService.register(registerData);

      if (response.status === "SUCCESS") {
        return response.data;
      } else {
        return rejectWithValue(response.message || "Registration failed");
      }
    } catch (error: any) {
      return rejectWithValue(
        error.response?.data?.message || error.message || "Registration failed",
      );
    }
  },
);

// Check if user is authenticated from localStorage
const getInitialAuthState = (): Pick<AuthState, "user" | "isAuthenticated"> => {
  const user = StorageHelper.getUserInfo();
  const isAuthenticated = StorageHelper.isAuthenticated();

  return {
    user: user || null,
    isAuthenticated,
  };
};

const initialState: AuthState = {
  ...getInitialAuthState(),
  isLoading: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    clearAuth: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      StorageHelper.clearAuthData();
    },
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error = action.payload as string;
      })

      // Logout cases
      .addCase(logoutUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error = null;
      })

      // Get current user cases
      .addCase(getCurrentUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(getCurrentUser.rejected, (state, action) => {
        state.isLoading = false;
        state.user = null;
        state.isAuthenticated = false;
        state.error = action.payload as string;
      })

      // Register cases
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearError, clearAuth } = authSlice.actions;
export default authSlice.reducer;

import httpRequest, { type ApiResponse } from "@/services/httpRequest";
import type {
  LoginRequest,
  LoginResponse,
  AuthInfo,
  RegisterRequest,
  RegisterResponse,
} from "@/types/auth";

class AuthService {
  private prefix = "/auth/v1"; // Updated to correct API version

  async login(data: LoginRequest): Promise<ApiResponse<LoginResponse>> {
    try {
      console.log("Login request payload:", data);
      console.log("Login URL:", `${this.prefix}/login`);

      const response = await httpRequest.post<LoginResponse>(
        `${this.prefix}/login`,
        data,
      );

      console.log("Login response:", response);
      return response.data;
    } catch (error) {
      console.error("Login error details:", error);
      if (error instanceof Error) {
        console.error("Error message:", error.message);
      }
      throw error;
    }
  }

  async logout(): Promise<ApiResponse<string>> {
    try {
      const response = await httpRequest.post<string>(`${this.prefix}/logout`);
      return response.data;
    } catch (error) {
      console.error("Logout error:", error);
      throw error;
    }
  }

  async refreshToken(
    refreshToken: string,
  ): Promise<ApiResponse<LoginResponse>> {
    try {
      const response = await httpRequest.post<LoginResponse>(
        `${this.prefix}/refresh-token`,
        { refreshToken },
      );
      return response.data;
    } catch (error) {
      console.error("Refresh token error:", error);
      throw error;
    }
  }

  async getCurrentUser(): Promise<ApiResponse<AuthInfo>> {
    try {
      const response = await httpRequest.get<AuthInfo>(`${this.prefix}/me`);
      return response.data;
    } catch (error) {
      console.error("Get current user error:", error);
      throw error;
    }
  }

  async register(
    data: RegisterRequest,
  ): Promise<ApiResponse<RegisterResponse>> {
    try {
      const response = await httpRequest.post<RegisterResponse>(
        `/auth/v1/register-user`,
        data as unknown as Record<string, unknown>,
      );
      return response.data;
    } catch (error) {
      console.error("Register error:", error);
      throw error;
    }
  }
}

const authService = new AuthService();
export default authService;

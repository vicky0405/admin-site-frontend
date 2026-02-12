class StorageHelper {
  /**
   * Set item in localStorage
   */
  static setItem(key: string, value: string): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      console.error("Error setting localStorage item:", error);
    }
  }

  /**
   * Get item from localStorage
   */
  static getItem(key: string): string | null {
    if (typeof window === "undefined") return null;
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.error("Error getting localStorage item:", error);
      return null;
    }
  }

  /**
   * Remove item from localStorage
   */
  static removeItem(key: string): void {
    if (typeof window === "undefined") return;
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error("Error removing localStorage item:", error);
    }
  }

  /**
   * Set access token
   */
  static setAccessToken(token: string): void {
    this.setItem("accessToken", token);
  }

  /**
   * Get access token
   */
  static getAccessToken(): string | null {
    return this.getItem("accessToken");
  }

  /**
   * Set refresh token
   */
  static setRefreshToken(token: string): void {
    this.setItem("refreshToken", token);
  }

  /**
   * Get refresh token
   */
  static getRefreshToken(): string | null {
    return this.getItem("refreshToken");
  }

  /**
   * Set user info
   */
  static setUserInfo(user: Record<string, unknown>): void {
    this.setItem("user", JSON.stringify(user));
  }

  /**
   * Get user info
   */
  static getUserInfo(): Record<string, unknown> | null {
    const userStr = this.getItem("user");
    if (!userStr) return null;
    try {
      return JSON.parse(userStr);
    } catch (error) {
      console.error("Error parsing user info:", error);
      return null;
    }
  }

  /**
   * Clear all auth data
   */
  static clearAuthData(): void {
    this.removeItem("accessToken");
    this.removeItem("refreshToken");
    this.removeItem("user");
  }

  /**
   * Check if user is authenticated
   */
  static isAuthenticated(): boolean {
    return !!this.getAccessToken();
  }
}

export default StorageHelper;

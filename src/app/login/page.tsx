"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import AppTypography from "@/components/Typography";
import LoginForm from "@/features/auth/LoginForm";
import {
  type LoginFormSchema,
  type LoginRequest,
  UserType,
} from "@/types/auth";
import { hashMD5 } from "@/utils/appUtils";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (values: LoginFormSchema) => {
    setIsLoading(true);

    try {
      // Simulate login API call
      const request: LoginRequest = {
        authId: values.email.trim(),
        password: hashMD5(values.password.trim()),
        keepLogin: values.keepLogin,
        type: UserType.ADMIN,
      };

      console.log("Login request:", request);

      // Simulate successful login
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Redirect to dashboard
      router.push("/dashboard");
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <AppTypography
            type="title"
            level={1}
            className="text-center !text-blue-500 mb-6"
          >
            Blue Blue
          </AppTypography>
          <AppTypography type="title" level={3} className="text-gray-900 mb-8">
            Welcome Back
          </AppTypography>
          <AppTypography type="text" className="text-gray-600">
            Please sign in to your account
          </AppTypography>
        </div>

        <div className="bg-white py-8 px-6 shadow rounded-lg">
          <LoginForm
            onSubmit={handleSubmit}
            consoleType="admin"
            isLoading={isLoading}
          />

          <div className="mt-6 text-center">
            <AppTypography type="text" className="text-gray-600">
              Don&apos;t have an account?{" "}
              <a href="/signup" className="text-blue-500 hover:text-blue-600">
                Sign up
              </a>
            </AppTypography>
          </div>
        </div>
      </div>
    </div>
  );
}

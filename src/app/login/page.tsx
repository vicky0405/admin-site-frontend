"use client";

import { useRouter } from "next/navigation";
import { message } from "antd";
import AppTypography from "@/components/Typography";
import LoginForm from "@/features/auth/LoginForm";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { loginUser } from "@/redux/auth/authSlice";
import { selectAuthLoading } from "@/redux/auth/authSelectors";
import { type LoginFormSchema, UserType } from "@/types/auth";

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectAuthLoading);

  const handleSubmit = async (values: LoginFormSchema) => {
    const result = await dispatch(
      loginUser({
        email: values.email.trim(),
        password: values.password.trim(),
      }),
    );

    if (loginUser.fulfilled.match(result)) {
      message.success("Đăng nhập thành công!");
      router.push("/dashboard");
    } else {
      const errorMsg =
        typeof result.payload === "string"
          ? result.payload
          : "Đăng nhập thất bại. Vui lòng thử lại.";
      message.error(errorMsg);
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
            Chào mừng trở lại
          </AppTypography>
          <AppTypography type="text" className="text-gray-600">
            Vui lòng đăng nhập vào tài khoản của bạn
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
              Chưa có tài khoản?{" "}
              <a href="/signup" className="text-blue-500 hover:text-blue-600">
                Đăng ký
              </a>
            </AppTypography>
          </div>
        </div>
      </div>
    </div>
  );
}

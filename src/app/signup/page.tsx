"use client";

import { useRouter } from "next/navigation";
import { message } from "antd";
import AppTypography from "@/components/Typography";
import RegisterForm from "@/features/auth/RegisterForm";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { registerUser } from "@/redux/auth/authSlice";
import { selectAuthLoading } from "@/redux/auth/authSelectors";
import type { RegisterFormSchema } from "@/types/auth";
import type { RegisterRequest } from "@/types/auth";

export default function RegisterPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const isLoading = useAppSelector(selectAuthLoading);

  const handleSubmit = async (values: RegisterFormSchema) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { confirmPassword: _confirmPassword, ...rest } = values;

    const request: RegisterRequest = {
      ...rest,
    };

    const result = await dispatch(registerUser(request));

    if (registerUser.fulfilled.match(result)) {
      message.success("Tạo tài khoản thành công! Vui lòng đăng nhập.");
      router.push("/login");
    } else {
      const errorMsg =
        typeof result.payload === "string"
          ? result.payload
          : "Đăng ký thất bại. Vui lòng thử lại.";
      message.error(errorMsg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-8">
        <div className="text-center">
          <AppTypography
            type="title"
            level={1}
            className="text-center !text-blue-500 mb-6"
          >
            Blue Blue
          </AppTypography>
          <AppTypography type="title" level={3} className="text-gray-900 mb-2">
            Tạo tài khoản
          </AppTypography>
          <AppTypography type="text" className="text-gray-600">
            Điền thông tin của bạn để đăng ký
          </AppTypography>
        </div>

        <div className="bg-white py-8 px-6 shadow rounded-lg">
          <RegisterForm onSubmit={handleSubmit} isLoading={isLoading} />

          <div className="mt-6 text-center">
            <AppTypography type="text" className="text-gray-600">
              Đã có tài khoản?{" "}
              <a href="/login" className="text-blue-500 hover:text-blue-600">
                Đăng nhập
              </a>
            </AppTypography>
          </div>
        </div>
      </div>
    </div>
  );
}

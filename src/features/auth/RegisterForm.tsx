"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import AppButton from "@/components/Button";
import { FormItem, FormWrapper } from "@/components/Form";
import AppInput from "@/components/Input";
import { type RegisterFormSchema } from "@/types/auth";
import { registerSchema } from "@/utils/validator";

type RegisterFormProps = {
  onSubmit: (values: RegisterFormSchema) => void;
  isLoading?: boolean;
};

const GENDER_OPTIONS = [
  { label: "Nam", value: "MALE" },
  { label: "Nữ", value: "FEMALE" },
  { label: "Khác", value: "OTHER" },
];

export default function RegisterForm({
  onSubmit,
  isLoading = false,
}: RegisterFormProps) {
  const form = useForm<RegisterFormSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
      identityNumber: "",
      gender: "",
      phoneNumber: "",
      city: "",
      permanentAddress: "",
      contactAddress: "",
      ethnic: "",
      religion: "",
      nationality: "",
      dateOfBirth: "",
    },
  });

  return (
    <FormWrapper<RegisterFormSchema>
      form={form}
      onSubmit={onSubmit}
      layout="vertical"
      className="flex flex-col gap-1"
    >
      {/* Row 1: Full Name + Email */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormItem<RegisterFormSchema>
          name="fullName"
          label="Họ và tên"
          required
        >
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              placeholder="Nhập họ và tên"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>

        <FormItem<RegisterFormSchema> name="email" label="Email" required>
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              placeholder="Nhập địa chỉ email"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>
      </div>

      {/* Row 2: Password + Confirm Password */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormItem<RegisterFormSchema> name="password" label="Mật khẩu" required>
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              inputType="password"
              placeholder="Nhập mật khẩu"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>

        <FormItem<RegisterFormSchema>
          name="confirmPassword"
          label="Xác nhận mật khẩu"
          required
        >
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              inputType="password"
              placeholder="Nhập lại mật khẩu"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>
      </div>

      {/* Row 3: Identity Number + Phone Number */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormItem<RegisterFormSchema>
          name="identityNumber"
          label="Số CCCD/CMND"
          required
        >
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              placeholder="Nhập số CCCD/CMND"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>

        <FormItem<RegisterFormSchema>
          name="phoneNumber"
          label="Số điện thoại"
          required
        >
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              placeholder="Nhập số điện thoại"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>
      </div>

      {/* Row 4: Gender + Date of Birth */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormItem<RegisterFormSchema> name="gender" label="Giới tính" required>
          {({ ref, error, ...field }) => (
            <select
              className={`w-full h-10 px-3 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                error ? "border-red-500" : "border-gray-300"
              } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
              disabled={isLoading}
              {...field}
              ref={ref as React.Ref<HTMLSelectElement>}
            >
              <option value="">Chọn giới tính</option>
              {GENDER_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          )}
        </FormItem>

        <FormItem<RegisterFormSchema>
          name="dateOfBirth"
          label="Ngày sinh"
          required
        >
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              type="date"
              disabled={isLoading}
              placeholder="YYYY-MM-DD"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>
      </div>

      {/* Row 5: City + Nationality */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormItem<RegisterFormSchema>
          name="city"
          label="Tỉnh/Thành phố"
          required
        >
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              placeholder="Nhập tỉnh/thành phố"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>

        <FormItem<RegisterFormSchema>
          name="nationality"
          label="Quốc tịch"
          required
        >
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              placeholder="Nhập quốc tịch"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>
      </div>

      {/* Row 6: Ethnic + Religion */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormItem<RegisterFormSchema> name="ethnic" label="Dân tộc" required>
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              placeholder="Nhập dân tộc"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>

        <FormItem<RegisterFormSchema> name="religion" label="Tôn giáo" required>
          {({ ref, error, ...field }) => (
            <AppInput
              ref={ref}
              size="large"
              disabled={isLoading}
              placeholder="Nhập tôn giáo"
              status={error ? "error" : undefined}
              {...field}
            />
          )}
        </FormItem>
      </div>

      {/* Row 7: Permanent Address */}
      <FormItem<RegisterFormSchema>
        name="permanentAddress"
        label="Địa chỉ thường trú"
        required
      >
        {({ ref, error, ...field }) => (
          <AppInput
            ref={ref}
            size="large"
            disabled={isLoading}
            placeholder="Nhập địa chỉ thường trú"
            status={error ? "error" : undefined}
            {...field}
          />
        )}
      </FormItem>

      {/* Row 8: Contact Address */}
      <FormItem<RegisterFormSchema>
        name="contactAddress"
        label="Địa chỉ liên hệ"
        required
      >
        {({ ref, error, ...field }) => (
          <AppInput
            ref={ref}
            size="large"
            disabled={isLoading}
            placeholder="Nhập địa chỉ liên hệ"
            status={error ? "error" : undefined}
            {...field}
          />
        )}
      </FormItem>

      <AppButton
        type="primary"
        size="large"
        htmlType="submit"
        loading={isLoading}
        className="w-full mt-2"
      >
        Tạo tài khoản
      </AppButton>
    </FormWrapper>
  );
}

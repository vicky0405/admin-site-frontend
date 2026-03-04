import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { LockIcon, MailIcon } from "@/assets/icons";
import AppButton from "@/components/Button";
import AppCheckbox from "@/components/Checkbox";
import { FormItem, FormWrapper } from "@/components/Form";
import AppInput from "@/components/Input";
import { type LoginFormSchema } from "@/types/auth";
import { loginSchema } from "@/utils/validator";

type LoginFormProps = {
  onSubmit: (values: LoginFormSchema) => void;
  consoleType?: string;
  isLoading?: boolean;
};

export default function LoginForm({
  consoleType = "admin",
  onSubmit,
  isLoading = false,
}: LoginFormProps) {
  const consolePath = consoleType === "diving" ? "diving" : "admin";

  const loginForm = useForm<LoginFormSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      keepLogin: false,
    },
  });

  const onSubmitForm = useCallback(
    (values: LoginFormSchema) => {
      if (onSubmit) {
        onSubmit(values);
      }
    },
    [onSubmit],
  );

  useEffect(() => {
    const keyDownHandler = (event: KeyboardEvent): void => {
      if (event.key === "Enter") {
        event.preventDefault();
        loginForm.handleSubmit(onSubmitForm)();
      }
    };

    document.addEventListener("keydown", keyDownHandler);

    return () => {
      document.removeEventListener("keydown", keyDownHandler);
    };
  }, [loginForm, onSubmitForm]);

  return (
    <FormWrapper<LoginFormSchema>
      form={loginForm}
      onSubmit={onSubmitForm}
      layout="vertical"
      className="flex flex-col gap-2"
    >
      <FormItem name="email">
        {({ ref, ...field }) => (
          <AppInput
            ref={ref}
            size="large"
            disabled={isLoading}
            prefix={<MailIcon />}
            {...field}
            placeholder="Nhập email của bạn"
          />
        )}
      </FormItem>

      <FormItem name="password" className="!mb-0">
        {({ ref, ...field }) => (
          <AppInput
            ref={ref}
            size="large"
            disabled={isLoading}
            inputType="password"
            prefix={<LockIcon />}
            {...field}
            placeholder="Nhập mật khẩu của bạn"
          />
        )}
      </FormItem>

      <div className="flex justify-between items-center font-normal text-md">
        <FormItem name="keepLogin" className="!mb-0">
          {({ ref, ...field }) => (
            <AppCheckbox
              checkboxRef={ref}
              checked={field.value}
              disabled={isLoading}
              onChange={(checked) =>
                loginForm.setValue("keepLogin", Boolean(checked))
              }
              className="text-gray-600 text-sm"
            >
              Ghi nhớ đăng nhập
            </AppCheckbox>
          )}
        </FormItem>
        <Link
          href={`/${consolePath}/forgot-password`}
          className="!text-blue-500 hover:!text-blue-600"
        >
          Quên mật khẩu?
        </Link>
      </div>

      <AppButton
        type="primary"
        size="large"
        htmlType="submit"
        loading={isLoading}
        className="w-full mt-4"
      >
        Đăng nhập
      </AppButton>
    </FormWrapper>
  );
}

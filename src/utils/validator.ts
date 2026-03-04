import { z } from "zod";
import { EMAIL_REGEX, STRONG_PASSWORD_REGEX } from "@/utils/appConstants";

// Simple validation messages (without i18next for now)
const t = (key: string, options?: { number?: number }): string => {
  const messages: Record<string, string> = {
    "form.validate.required": "This field is required",
    "form.validate.max_length": `Maximum ${options?.number || 255} characters allowed`,
    "form.validate.email_invalid": "Invalid email format",
    "form.validate.password_strong":
      "Password must be at least 8 characters with uppercase, number, and special character",
    "form.validate.confirm_password_mismatch": "Passwords do not match",
    "form.validate.confirm_new_password_mismatch": "New passwords do not match",
    "form.validate.invalid_characters": "Invalid characters detected",
    "form.validate.phone_invalid": "Invalid phone number format",
    "form.validate.identity_number_invalid": "Invalid identity number",
  };
  return messages[key] || key;
};

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, { message: t("form.validate.required") })
    .max(255, {
      message: t("form.validate.max_length", { number: 255 }),
    })
    .transform((val) => val.trim())
    .refine((val) => EMAIL_REGEX.test(val), {
      message: t("form.validate.email_invalid"),
    }),
  password: z
    .string()
    .min(1, { message: t("form.validate.required") })
    .max(255, {
      message: t("form.validate.max_length", { number: 255 }),
    }),
  keepLogin: z.boolean().optional(),
});

export const forgotPasswordSchema = z.object({
  email: z
    .string()
    .min(1, { message: t("form.validate.required") })
    .max(255, {
      message: t("form.validate.max_length", { number: 255 }),
    })
    .transform((val) => val.trim())
    .refine((val) => EMAIL_REGEX.test(val), {
      message: t("form.validate.email_invalid"),
    }),
});

export const resetPasswordSchema = z
  .object({
    newPassword: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(255, {
        message: t("form.validate.max_length", { number: 255 }),
      })
      .refine((val) => STRONG_PASSWORD_REGEX.test(val), {
        message: t("form.validate.password_strong"),
      }),
    confirmNewPassword: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(255, {
        message: t("form.validate.max_length", { number: 255 }),
      }),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: t("form.validate.confirm_new_password_mismatch"),
    path: ["confirmNewPassword"],
  });

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, { message: t("form.validate.required") }),
    newPassword: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(255, {
        message: t("form.validate.max_length", { number: 255 }),
      })
      .refine((val) => STRONG_PASSWORD_REGEX.test(val), {
        message: t("form.validate.password_strong"),
      }),
    confirmNewPassword: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(255, {
        message: t("form.validate.max_length", { number: 255 }),
      }),
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    message: t("form.validate.confirm_new_password_mismatch"),
    path: ["confirmNewPassword"],
  });

export const changeEmailSchema = z.object({
  newEmail: z
    .string()
    .min(1, { message: t("form.validate.required") })
    .max(255, {
      message: t("form.validate.max_length", { number: 255 }),
    })
    .transform((val) => val.trim())
    .refine((val) => EMAIL_REGEX.test(val), {
      message: t("form.validate.email_invalid"),
    }),
});

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(255, { message: t("form.validate.max_length", { number: 255 }) }),
    email: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(255, { message: t("form.validate.max_length", { number: 255 }) })
      .transform((val) => val.trim())
      .refine((val) => EMAIL_REGEX.test(val), {
        message: t("form.validate.email_invalid"),
      }),
    password: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(255, { message: t("form.validate.max_length", { number: 255 }) })
      .refine((val) => STRONG_PASSWORD_REGEX.test(val), {
        message: t("form.validate.password_strong"),
      }),
    confirmPassword: z
      .string()
      .min(1, { message: t("form.validate.required") }),
    identityNumber: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(20, { message: t("form.validate.max_length", { number: 20 }) }),
    gender: z.string().min(1, { message: t("form.validate.required") }),
    phoneNumber: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(20, { message: t("form.validate.max_length", { number: 20 }) }),
    city: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(100, { message: t("form.validate.max_length", { number: 100 }) }),
    permanentAddress: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(500, { message: t("form.validate.max_length", { number: 500 }) }),
    contactAddress: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(500, { message: t("form.validate.max_length", { number: 500 }) }),
    ethnic: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(100, { message: t("form.validate.max_length", { number: 100 }) }),
    religion: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(100, { message: t("form.validate.max_length", { number: 100 }) }),
    nationality: z
      .string()
      .min(1, { message: t("form.validate.required") })
      .max(100, { message: t("form.validate.max_length", { number: 100 }) }),
    dateOfBirth: z.string().min(1, { message: t("form.validate.required") }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: t("form.validate.confirm_password_mismatch"),
    path: ["confirmPassword"],
  });

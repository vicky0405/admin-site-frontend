import type z from "zod";
import type {
  changeEmailSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  loginSchema,
  registerSchema,
  resetPasswordSchema,
} from "@/utils/validator";
import type { Status } from "./pagination";

export type LoginFormSchema = z.infer<typeof loginSchema>;
export type ForgotPasswordFormSchema = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormSchema = z.infer<typeof resetPasswordSchema>;
export type RegisterFormSchema = z.infer<typeof registerSchema>;

export type ChangePasswordFormSchema = z.infer<typeof changePasswordSchema>;
export type ChangeEmailFormSchema = z.infer<typeof changeEmailSchema>;

export interface AuthInfo {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  permissions: Record<string, PermissionType[]>;
  role: UserType;
  avatar?: string;
}

export type LoginRequest = {
  email: string;
  password: string;
};

export interface LoginResponse {
  accessToken: string;
  expiredTime: number;
  sessionType: string;
}

export interface ForgotPasswordRequest {
  email: string;
  callbackUrl: string;
  type: UserType;
}

export type ResetPasswordRequest = {
  newPassword: string;
  confirmNewPassword: string;
};

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

export interface RequestChangeEmailRequest {
  newEmail: string;
  callbackUrl: string;
}

export interface RequestAdminChangeEmailRequest {
  authId: string;
  type: EmailChangeTarget;
  newEmail: string;
  callbackUrl: string;
}

export interface RequestAdminChangeStatusRequest {
  authId: string;
  type: StatusChangeTarget;
  status: Status;
}

export enum EmailChangeTarget {
  USER = "USER",
  DIVING = "DIVING",
  ADMIN = "ADMIN",
}

export enum StatusChangeTarget {
  USER = "USER",
  ADMIN = "ADMIN",
}

export interface ChangeEmailRequest {
  email: string;
}

export enum LoginType {
  SOCIAL = "SOCIAL",
  SYSTEM = "SYSTEM",
}

export enum UserType {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
  DIVING_USER = "DIVING",
  USER = "USER",
}

export enum PermissionType {
  FULL_ACCESS = "FULL_ACCESS",
  READ_ONLY = "READ_ONLY",
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  identityNumber: string;
  gender: string;
  phoneNumber: string;
  city: string;
  permanentAddress: string;
  contactAddress: string;
  ethnic: string;
  religion: string;
  nationality: string;
  dateOfBirth: string;
}

export interface RegisterResponse {
  id: string;
  email: string;
  gender: string;
  identityNumber: string;
  phoneNumber: string;
  fullName: string;
  enable: boolean;
  city: string;
  permanentAddress: string;
  contactAddress: string;
  ethnic: string;
  religion: string;
  nationality: string;
  dateOfBirth: string;
  role: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

import { Form } from "antd";
import React, { type ReactNode } from "react";
import {
  Controller,
  type ControllerRenderProps,
  type FieldError,
  type FieldPath,
  type FieldValues,
  FormProvider,
  useFormContext,
  type UseFormReturn,
} from "react-hook-form";
import { cn } from "@/utils/appUtils";

interface FormWrapperProps<TFieldValues extends FieldValues = FieldValues> {
  children: ReactNode;
  layout: "horizontal" | "vertical" | "inline";
  className?: string;
  form: UseFormReturn<TFieldValues>;
  onSubmit: (data: TFieldValues) => void;
  onKeyDown?: (event: React.KeyboardEvent<HTMLFormElement>) => void;
}

// Define proper types for FormItem
interface FormItemProps<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> {
  children:
    | ((
        field: ControllerRenderProps<TFieldValues, TName> & {
          error?: FieldError;
        },
      ) => React.ReactNode)
    | React.ReactElement
    | React.ReactNode;
  label?: ReactNode;
  name: TName;
  className?: string;
  required?: boolean;
}

const { Item } = Form;

export function FormWrapper<TFieldValues extends FieldValues = FieldValues>({
  children,
  layout,
  form,
  onSubmit,
  className,
  onKeyDown,
}: FormWrapperProps<TFieldValues>) {
  return (
    <FormProvider {...form}>
      <Form
        layout={layout}
        onFinish={form.handleSubmit(onSubmit)}
        onKeyDown={onKeyDown}
        className={cn(className)}
      >
        {children}
      </Form>
    </FormProvider>
  );
}

// Generic FormItem with proper typing
export function FormItem<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  children,
  label,
  name,
  className,
  required,
}: FormItemProps<TFieldValues, TName>) {
  const { control } = useFormContext<TFieldValues>();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        // Create typed field with error
        const fieldWithError = {
          ...field,
          error,
        };

        return (
          <Item
            label={
              required ? (
                <span>
                  {label}
                  <span className="text-red-500">*</span>
                </span>
              ) : (
                label
              )
            }
            validateStatus={error ? "error" : ""}
            help={error?.message}
            className={cn(className)}
          >
            {typeof children === "function"
              ? children(fieldWithError)
              : React.isValidElement(children)
                ? React.cloneElement(children, field)
                : children}
          </Item>
        );
      }}
    />
  );
}

// Export types for external use
export type { FormItemProps, FormWrapperProps };

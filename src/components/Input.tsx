import { Input, type InputProps as AntInputProps, type InputRef } from "antd";
import { forwardRef } from "react";

interface AppInputProps extends AntInputProps {
  inputType?: "default" | "search" | "password" | "otp" | "textarea";
  onSearch?: (value: string) => void;
}

const { Search, Password } = Input;

const AppInput = forwardRef<InputRef, AppInputProps>(
  ({ inputType = "default", onSearch, ...props }, ref) => {
    switch (inputType) {
      case "search":
        return <Search ref={ref} {...props} onSearch={onSearch} />;
      case "password":
        return <Password ref={ref} {...props} />;
      case "otp":
        return <Input ref={ref} {...props} maxLength={6} />;
      default:
        return <Input ref={ref} {...props} />;
    }
  },
);

AppInput.displayName = "AppInput";

export default AppInput;

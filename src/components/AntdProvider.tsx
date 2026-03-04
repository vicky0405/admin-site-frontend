"use client";

import React from "react";
import { ConfigProvider } from "antd";
import { Provider } from "react-redux";
import { store } from "@/redux/store";

export default function AntdProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Provider store={store}>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: "#3b82f6",
            borderRadius: 6,
          },
        }}
      >
        {children}
      </ConfigProvider>
    </Provider>
  );
}

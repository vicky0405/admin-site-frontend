"use client";

import React from "react";
import { useRouter } from "next/navigation";
import AppTypography from "@/components/Typography";
import AppButton from "@/components/Button";

export default function DashboardPage() {
  const router = useRouter();

  const handleLogout = () => {
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <AppTypography type="title" level={2} className="text-blue-500">
              Blue Blue Dashboard
            </AppTypography>
            <AppButton type="primary" onClick={handleLogout}>
              Logout
            </AppButton>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow p-6">
          <AppTypography type="title" level={3} className="mb-4">
            Welcome to Dashboard
          </AppTypography>
          <AppTypography type="text" className="text-gray-600">
            You have successfully logged in! This is a simple dashboard page
            created from the skeleton project components.
          </AppTypography>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <div className="bg-blue-50 rounded-lg p-6">
              <AppTypography
                type="title"
                level={4}
                className="text-blue-700 mb-2"
              >
                Users
              </AppTypography>
              <AppTypography type="title" level={2} className="text-blue-900">
                1,234
              </AppTypography>
            </div>

            <div className="bg-green-50 rounded-lg p-6">
              <AppTypography
                type="title"
                level={4}
                className="text-green-700 mb-2"
              >
                Orders
              </AppTypography>
              <AppTypography type="title" level={2} className="text-green-900">
                567
              </AppTypography>
            </div>

            <div className="bg-purple-50 rounded-lg p-6">
              <AppTypography
                type="title"
                level={4}
                className="text-purple-700 mb-2"
              >
                Revenue
              </AppTypography>
              <AppTypography type="title" level={2} className="text-purple-900">
                $12,345
              </AppTypography>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

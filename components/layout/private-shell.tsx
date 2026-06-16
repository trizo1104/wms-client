"use client";

import type { ReactNode } from "react";

import { ProtectedRoute } from "@/components/auth/protected-route";
import { AppHeader } from "@/components/layout/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar";

export function PrivateShell({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-muted/30">
        <div className="fixed inset-y-0 left-0 z-40 hidden w-72 lg:block">
          <AppSidebar />
        </div>
        <div className="lg:pl-72">
          <AppHeader />
          <main className="mx-auto w-full max-w-7xl p-4 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    </ProtectedRoute>
  );
}

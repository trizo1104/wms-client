"use client";

import { useAuth } from "@/contexts/auth-context";
import type { PermissionCode } from "@/lib/types";

export function usePermission(permissionCode: PermissionCode | string) {
  const { hasPermission, isLoading } = useAuth();

  return {
    isLoading,
    canAccess: hasPermission(permissionCode),
  };
}

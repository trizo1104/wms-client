"use client";

import type { ReactNode } from "react";

import { usePermission } from "@/hooks/use-permission";
import type { PermissionCode } from "@/lib/types";

type CanAccessProps = {
  permission: PermissionCode | string;
  children: ReactNode;
  fallback?: ReactNode;
};

export function CanAccess({
  permission,
  children,
  fallback = null,
}: CanAccessProps) {
  const { canAccess, isLoading } = usePermission(permission);

  if (isLoading) {
    return null;
  }

  return canAccess ? <>{children}</> : <>{fallback}</>;
}

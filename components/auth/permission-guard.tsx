"use client";

import type { ReactNode } from "react";
import { ShieldAlert } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/contexts/auth-context";
import { usePermission } from "@/hooks/use-permission";
import type { PermissionCode } from "@/lib/types";

type PermissionGuardProps = {
  permission?: PermissionCode | string;
  children: ReactNode;
};

export function PermissionGuard({ permission, children }: PermissionGuardProps) {
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { canAccess, isLoading: permissionLoading } = usePermission(
    permission ?? "",
  );

  if (authLoading || permissionLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-56" />
        <Skeleton className="h-72 w-full" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <ForbiddenState
        title="Authentication required"
        description="Please sign in again to continue."
      />
    );
  }

  if (permission && !canAccess) {
    return <ForbiddenState />;
  }

  return <>{children}</>;
}

function ForbiddenState({
  title = "403 Forbidden",
  description = "You do not have permission to access this page.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Alert variant="destructive" className="max-w-2xl">
      <ShieldAlert />
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{description}</AlertDescription>
    </Alert>
  );
}

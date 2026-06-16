"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";

import { getMe, logout as logoutRequest } from "@/lib/api";
import type { AuthUser, PermissionCode } from "@/lib/types";

type AuthContextValue = {
  user: AuthUser | null;
  roles: string[];
  permissions: string[];
  isLoading: boolean;
  isAuthenticated: boolean;
  refreshMe: () => Promise<AuthUser | null>;
  logout: () => Promise<void>;
  hasPermission: (permissionCode: PermissionCode | string) => boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshMe = useCallback(async () => {
    setIsLoading(true);
    try {
      const currentUser = await getMe();
      setUser(currentUser);
      return currentUser;
    } catch {
      setUser(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshMe();
  }, [refreshMe]);

  const logout = useCallback(async () => {
    try {
      await logoutRequest();
    } finally {
      setUser(null);
      router.replace("/login");
      router.refresh();
    }
  }, [router]);

  const roles = useMemo(
    () => user?.roles.map((role) => role.code).filter(Boolean) ?? [],
    [user],
  );
  const permissions = useMemo(
    () =>
      user?.permissions
        .map((permission) => permission.code)
        .filter(Boolean) ?? [],
    [user],
  );

  const hasPermission = useCallback(
    (permissionCode: PermissionCode | string) =>
      permissions.includes(permissionCode),
    [permissions],
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      roles,
      permissions,
      isLoading,
      isAuthenticated: !!user,
      refreshMe,
      logout,
      hasPermission,
    }),
    [hasPermission, isLoading, logout, permissions, refreshMe, roles, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
}

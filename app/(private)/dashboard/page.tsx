"use client";

import { Boxes, KeyRound, Package, ShieldCheck, Users, Warehouse } from "lucide-react";

import { CanAccess } from "@/components/auth/can-access";
import { PageHeader } from "@/components/page-header";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/auth-context";

const cards = [
  {
    title: "Users",
    description: "Manage user accounts and statuses.",
    permission: "USER_READ",
    icon: Users,
  },
  {
    title: "Roles",
    description: "Review access roles and assignments.",
    permission: "ROLE_READ",
    icon: ShieldCheck,
  },
  {
    title: "Permissions",
    description: "Inspect permission codes exposed by Auth.",
    permission: "PERMISSION_READ",
    icon: KeyRound,
  },
  {
    title: "Products",
    description: "Catalog structure for WMS items.",
    permission: "PRODUCT_READ",
    icon: Package,
  },
  {
    title: "Inventory",
    description: "Stock visibility across warehouse locations.",
    permission: "INVENTORY_READ",
    icon: Warehouse,
  },
  {
    title: "Inbound",
    description: "Receiving workflow placeholder.",
    permission: "INBOUND_READ",
    icon: Boxes,
  },
] as const;

export default function DashboardPage() {
  const { user, roles, permissions } = useAuth();

  return (
    <>
      <PageHeader
        title="Dashboard"
        description="A compact overview of the areas your account can access."
      />
      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>Signed in as</CardDescription>
            <CardTitle>{user?.fullName || user?.username}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{user?.email}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Roles</CardDescription>
            <CardTitle>{roles.length}</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {roles.length ? (
              roles.map((role) => (
                <Badge key={role} variant="secondary">
                  {role}
                </Badge>
              ))
            ) : (
              <span className="text-sm text-muted-foreground">No roles loaded</span>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Permissions</CardDescription>
            <CardTitle>{permissions.length}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Loaded from GET /auth/me
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <CanAccess key={card.title} permission={card.permission}>
              <Card>
                <CardHeader className="flex flex-row items-start justify-between space-y-0">
                  <div className="space-y-1">
                    <CardTitle>{card.title}</CardTitle>
                    <CardDescription>{card.description}</CardDescription>
                  </div>
                  <Icon className="size-5 text-muted-foreground" />
                </CardHeader>
              </Card>
            </CanAccess>
          );
        })}
      </div>
    </>
  );
}

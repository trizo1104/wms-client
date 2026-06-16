import {
  Boxes,
  Gauge,
  KeyRound,
  Package,
  ShieldCheck,
  Truck,
  Users,
  Warehouse,
} from "lucide-react";

import type { PermissionCode } from "@/lib/types";

export type NavItem = {
  title: string;
  href: string;
  permission?: PermissionCode;
  icon: typeof Gauge;
};

export const navItems: NavItem[] = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: Gauge,
  },
  {
    title: "Users",
    href: "/users",
    permission: "USER_READ",
    icon: Users,
  },
  {
    title: "Roles",
    href: "/roles",
    permission: "ROLE_READ",
    icon: ShieldCheck,
  },
  {
    title: "Permissions",
    href: "/permissions",
    permission: "PERMISSION_READ",
    icon: KeyRound,
  },
  {
    title: "Products",
    href: "/products",
    permission: "PRODUCT_READ",
    icon: Package,
  },
  {
    title: "Inventory",
    href: "/inventory",
    permission: "INVENTORY_READ",
    icon: Warehouse,
  },
  {
    title: "Inbound",
    href: "/inbound",
    permission: "INBOUND_READ",
    icon: Boxes,
  },
  {
    title: "Outbound",
    href: "/outbound",
    permission: "OUTBOUND_READ",
    icon: Truck,
  },
];

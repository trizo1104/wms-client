export type PermissionCode =
  | "USER_READ"
  | "USER_CREATE"
  | "USER_UPDATE"
  | "USER_DELETE"
  | "ROLE_READ"
  | "ROLE_ASSIGN"
  | "PERMISSION_READ"
  | "PRODUCT_READ"
  | "PRODUCT_CREATE"
  | "PRODUCT_UPDATE"
  | "PRODUCT_DELETE"
  | "INVENTORY_READ"
  | "INBOUND_READ"
  | "INBOUND_CREATE"
  | "OUTBOUND_READ"
  | "OUTBOUND_CREATE";

export type Permission = {
  id?: string;
  code: string;
  name?: string;
  module?: string;
  description?: string;
};

export type Role = {
  id?: string;
  code: string;
  name?: string;
  description?: string;
  permissions?: Permission[];
};

export type AuthUser = {
  id: string;
  username: string;
  email?: string;
  fullName?: string;
  roles: Role[];
  permissions: Permission[];
};

export type UserStatus = "ACTIVE" | "INACTIVE" | "LOCKED" | string;

export type User = {
  id: string;
  username: string;
  email: string;
  fullName?: string;
  phone?: string;
  status?: UserStatus;
  roles?: Role[];
};

export type Product = {
  id: string;
  sku: string;
  name: string;
  category: string;
  status: string;
};

export type InventoryItem = {
  id: string;
  sku: string;
  productName: string;
  location: string;
  quantity: number;
};

export type Movement = {
  id: string;
  code: string;
  partner: string;
  status: string;
  createdAt: string;
};

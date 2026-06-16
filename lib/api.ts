import type {
  AuthUser,
  InventoryItem,
  Movement,
  Permission,
  Product,
  Role,
  User,
} from "@/lib/types";

type ApiEnvelope<T> = {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  errors: string[] | null;
};

type LoginInput = {
  email: string;
  password: string;
};

type ListUsersParams = {
  page?: number;
  size?: number;
  keyword?: string;
};

export class ApiError extends Error {
  statusCode: number;
  errors: string[];

  constructor(message: string, statusCode: number, errors: string[] = []) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ??
  "http://localhost:9000";

async function apiRequest<T>(
  path: string,
  init: RequestInit = {},
): Promise<T> {
  const headers = new Headers(init.headers);

  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers,
    credentials: "include",
  });

  const contentType = response.headers.get("content-type") ?? "";
  const body = contentType.includes("application/json")
    ? await response.json()
    : null;

  const envelope = body as Partial<ApiEnvelope<T>> | null;
  const isEnvelope = envelope && typeof envelope.success === "boolean";

  if (!response.ok || (isEnvelope && envelope.success === false)) {
    throw new ApiError(
      envelope?.message ?? response.statusText ?? "Request failed",
      envelope?.statusCode ?? response.status,
      envelope?.errors ?? [],
    );
  }

  if (isEnvelope) {
    return envelope.data as T;
  }

  return body as T;
}

function toPermission(value: unknown): Permission {
  if (typeof value === "string") {
    return { code: value };
  }

  const permission = value as Partial<Permission>;
  return {
    id: permission.id,
    code: permission.code ?? "",
    name: permission.name,
    module: permission.module,
    description: permission.description,
  };
}

function toRole(value: unknown): Role {
  if (typeof value === "string") {
    return { code: value };
  }

  const role = value as Partial<Role>;
  return {
    id: role.id,
    code: role.code ?? "",
    name: role.name,
    description: role.description,
    permissions: role.permissions?.map(toPermission),
  };
}

function normalizeAuthUser(raw: unknown): AuthUser {
  const data = raw as {
    user?: Record<string, unknown>;
  };
  const user = data.user ?? (raw as Record<string, unknown>);
  const roles = Array.isArray(user.roles) ? user.roles.map(toRole) : [];
  const directPermissions = Array.isArray(user.permissions)
    ? user.permissions.map(toPermission)
    : [];
  const rolePermissions = roles.flatMap((role) => role.permissions ?? []);
  const permissionsByCode = new Map<string, Permission>();

  [...directPermissions, ...rolePermissions].forEach((permission) => {
    if (permission.code) {
      permissionsByCode.set(permission.code, permission);
    }
  });

  return {
    id: String(user.id ?? user.sub ?? ""),
    username: String(user.username ?? ""),
    email: typeof user.email === "string" ? user.email : undefined,
    fullName: typeof user.fullName === "string" ? user.fullName : undefined,
    roles,
    permissions: [...permissionsByCode.values()],
  };
}

export async function login(input: LoginInput) {
  return apiRequest<{ message?: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export async function logout() {
  return apiRequest<{ message?: string }>("/auth/logout", {
    method: "POST",
  });
}

export async function getMe(): Promise<AuthUser> {
  const response = await apiRequest<unknown>("/auth/me");
  return normalizeAuthUser(response);
}

export async function getUsers(params: ListUsersParams = {}) {
  const searchParams = new URLSearchParams({
    page: String(params.page ?? 0),
    size: String(params.size ?? 20),
  });

  if (params.keyword) {
    searchParams.set("keyword", params.keyword);
  }

  const data = await apiRequest<{ users?: User[]; total?: number }>(
    `/auth/users?${searchParams.toString()}`,
  );

  return {
    users: data.users ?? [],
    total: data.total ?? 0,
  };
}

export async function getRoles() {
  const data = await apiRequest<{ roles?: Role[] }>("/auth/roles");
  return { roles: data.roles ?? [] };
}

export async function getPermissions() {
  try {
    const data = await apiRequest<{ permissions?: Permission[] }>(
      "/auth/permissions",
    );
    return { permissions: data.permissions ?? [] };
  } catch (error) {
    if (error instanceof ApiError && error.statusCode === 404) {
      return { permissions: [] };
    }

    throw error;
  }
}

export async function getProducts(): Promise<Product[]> {
  return [
    {
      id: "prd-001",
      sku: "SKU-001",
      name: "Sample product",
      category: "General",
      status: "Draft endpoint",
    },
  ];
}

export async function getInventory(): Promise<InventoryItem[]> {
  return [
    {
      id: "inv-001",
      sku: "SKU-001",
      productName: "Sample product",
      location: "Main warehouse",
      quantity: 120,
    },
  ];
}

export async function getInbound(): Promise<Movement[]> {
  return [
    {
      id: "in-001",
      code: "INB-001",
      partner: "Supplier placeholder",
      status: "Pending",
      createdAt: "Waiting for backend",
    },
  ];
}

export async function getOutbound(): Promise<Movement[]> {
  return [
    {
      id: "out-001",
      code: "OUT-001",
      partner: "Customer placeholder",
      status: "Pending",
      createdAt: "Waiting for backend",
    },
  ];
}

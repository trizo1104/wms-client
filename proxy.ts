import { NextResponse, type NextRequest } from "next/server";

const privateRoutes = [
  "/dashboard",
  "/users",
  "/roles",
  "/permissions",
  "/products",
  "/inventory",
  "/inbound",
  "/outbound",
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token")?.value;
  const isLoginRoute = pathname === "/login";
  const isPrivateRoute = privateRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isLoginRoute && token) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  if (isPrivateRoute && !token) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/dashboard/:path*",
    "/users/:path*",
    "/roles/:path*",
    "/permissions/:path*",
    "/products/:path*",
    "/inventory/:path*",
    "/inbound/:path*",
    "/outbound/:path*",
  ],
};

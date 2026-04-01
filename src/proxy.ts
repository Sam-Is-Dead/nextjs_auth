import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname;

  const isPublicPath = path === "/login" || path === "/signup";

  const token = request.cookies.get("token")?.value;

  // If user is logged in and tries to access login/signup
  if (isPublicPath && token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // If user is NOT logged in and tries to access protected route
  if (!token && !isPublicPath) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // ✅ Always return next if no condition matches
  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/profile", "/login", "/signup"],
};

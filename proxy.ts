import { auth } from "@/auth";
import { NextResponse } from "next/server";

export async function proxy(request: Request) {
  const response = NextResponse.next();
  const session = await auth.api.getSession({ headers: request.headers });

  if (!session) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/orders/:path*", "/profile/:path*"],
};

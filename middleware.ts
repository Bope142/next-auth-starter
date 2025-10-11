import { NextResponse } from "next/server";
import { auth } from "./auth";

const PUBLIC_ROUTES = ["/login", "/forgot-password", "/register"];

const AUTH_ROUTES = ["/login", "/forgot-password", "/register"];

function buildLoginUrl(origin: string, callbackUrl: string, error: string) {
  const loginUrl = new URL("/login", origin);
  loginUrl.searchParams.set("error", error);
  loginUrl.searchParams.set("callbackUrl", callbackUrl);
  return loginUrl;
}

export default auth(async (req) => {
  const { pathname } = req.nextUrl;
  const currentTime = Math.floor(Date.now() / 1000);

  if (!req.auth && !PUBLIC_ROUTES.includes(pathname)) {
    return NextResponse.redirect(
      buildLoginUrl(req.nextUrl.origin, req.nextUrl.href, "no_session")
    );
  }

  if (req.auth && req.auth.authTokens.expiresAt < currentTime) {
    if (!["/login", "/forgot-password", "/register"].includes(pathname)) {
      return NextResponse.redirect(
        buildLoginUrl(req.nextUrl.origin, req.nextUrl.href, "session_expired")
      );
    }
    return NextResponse.next();
  }

  if (req.auth && req.auth.authTokens.expiresAt > currentTime) {
    if (AUTH_ROUTES.includes(pathname)) {
      return NextResponse.redirect(new URL("/", req.nextUrl.origin));
    }
    return NextResponse.next();
  }
});

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|public|images/|icons/|fonts/|workbox-.*\\.js|styles/).*)",
  ],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Routes } from "./Common/Routes";

export function middleware(req: NextRequest) {
  // const token = req.cookies.get("authToken")?.value;
  // const { pathname } = req.nextUrl;

  // // 🚫 Logged-in user should NOT see login
  // if (
  //   token &&
  //   (pathname === `/${Routes.Login}` || pathname === `/${Routes.CreateArtist}`)
  // ) {
  //   return NextResponse.redirect(new URL("/", req.url));
  // }

  return NextResponse.next();
}

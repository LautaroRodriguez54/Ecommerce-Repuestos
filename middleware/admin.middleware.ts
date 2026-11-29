import { NextRequest, NextResponse } from "next/server";

/** El rol y la validez de la sesión se comprueban en el servidor, no aquí. */
export function protectAdminRoute(request: NextRequest) {
  if (request.cookies.get("session")?.value) return NextResponse.next();

  const url = new URL("/acceso-denegado", request.url);
  url.searchParams.set("reason", "unauthenticated");
  url.searchParams.set("next", `${request.nextUrl.pathname}${request.nextUrl.search}`);
  return NextResponse.redirect(url);
}

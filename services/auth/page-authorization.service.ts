import "server-only";

import { redirect } from "next/navigation";
import { getAuthenticatedUser } from "@/services/auth/authenticated-user.service";

export async function requirePageRole(role: "ADMIN" | "CLIENT", destination: string) {
  const user = await getAuthenticatedUser();
  if (!user) {
    redirect(`/acceso-denegado?reason=unauthenticated&next=${encodeURIComponent(destination)}`);
  }
  if (user.role !== role) {
    redirect(`/acceso-denegado?reason=${role === "ADMIN" ? "admin-required" : "client-required"}`);
  }
}

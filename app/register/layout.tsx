import type { ReactNode } from "react";
import { requirePageRole } from "@/services/auth/page-authorization.service";

export default async function RegisterLayout({ children }: { children: ReactNode }) {
  await requirePageRole("ADMIN", "/register");
  return children;
}

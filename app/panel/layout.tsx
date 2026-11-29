import type { ReactNode } from "react";
import { requirePageRole } from "@/services/auth/page-authorization.service";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requirePageRole("CLIENT", "/panel");
  return children;
}

import { requirePageRole } from "@/services/auth/page-authorization.service";
import AdminLayoutClient from "./AdminLayoutClient";

export default async function AdminLayout() {
  await requirePageRole("ADMIN", "/admin");
  return <AdminLayoutClient />;
}

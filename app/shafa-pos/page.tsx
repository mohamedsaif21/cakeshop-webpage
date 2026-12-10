import PosApp from "./PosApp";
import AdminLogin from "./AdminLogin";
import { isAdminAuthenticated } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function ShafaPosPage() {
  return (await isAdminAuthenticated()) ? <PosApp /> : <AdminLogin />;
}

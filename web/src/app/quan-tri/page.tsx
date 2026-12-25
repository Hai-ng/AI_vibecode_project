import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/auth";
export default async function Admin() {
  redirect((await requireStaff()).role === "admin" ? "/quan-tri/bao-cao" : "/quan-tri/don-hang");
}

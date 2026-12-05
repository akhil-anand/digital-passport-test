import { connection } from "next/server";
import { listPassports } from "@/lib/passport-store";
import Dashboard from "./dashboard";

export default async function Page() {
  await connection();
  return <Dashboard initialPassports={listPassports()} />;
}

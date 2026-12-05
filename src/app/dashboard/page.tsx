import { connection } from "next/server";
import { listPassports } from "@/lib/passport-store";
import { samples } from "@/lib/samples";
import Dashboard from "../dashboard";

export default async function Page() {
  if (process.env.NEXT_PUBLIC_GITHUB_PAGES === "true") {
    return <Dashboard initialPassports={samples} readOnly />;
  }
  await connection();
  return <Dashboard initialPassports={listPassports()} />;
}

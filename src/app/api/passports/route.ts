import { connection } from "next/server";
import { createPassport, listPassports, updatePassport } from "@/lib/passport-store";
import { parsePassport } from "@/lib/passport";

export async function GET() {
  await connection();
  return Response.json(listPassports(), { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") {
    return Response.json({ error: "Send passport details as JSON." }, { status: 415 });
  }

  const body = await request.json().catch(() => null);
  let input;
  try {
    input = parsePassport(body?.passport);
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 400 });
  }

  const { id, version } = body;
  if (id !== undefined && (typeof id !== "string" || !Number.isSafeInteger(version) || version < 1)) {
    return Response.json({ error: "Invalid passport ID or version." }, { status: 400 });
  }

  try {
    const passport = id === undefined ? createPassport(input) : updatePassport(id, version, input);
    if (!passport) {
      return Response.json({ error: "This passport changed since you opened it. Close the editor and refresh before editing again." }, { status: 409 });
    }
    return Response.json(passport, { status: id === undefined ? 201 : 200 });
  } catch (error) {
    if (error instanceof Error && "errcode" in error && error.errcode === 2067) {
      return Response.json({ error: "A passport already uses that SKU." }, { status: 409 });
    }
    console.error("Passport save failed", error);
    return Response.json({ error: "Could not save the passport. Try again." }, { status: 500 });
  }
}

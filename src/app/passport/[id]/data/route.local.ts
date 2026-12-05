import { findPublishedPassport } from "@/lib/passport-store";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const passport = findPublishedPassport(id);
  return Response.json(passport ?? { error: "Passport unavailable." }, {
    status: passport ? 200 : 404,
    headers: { "Cache-Control": "no-store" },
  });
}

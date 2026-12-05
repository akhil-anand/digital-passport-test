import { publishedSamples } from "@/lib/samples";

export const dynamic = "force-static";

export function generateStaticParams() {
  return publishedSamples.map(({ id }) => ({ id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const passport = publishedSamples.find((sample) => sample.id === id);
  return Response.json(passport ?? { error: "Passport unavailable." }, { status: passport ? 200 : 404 });
}

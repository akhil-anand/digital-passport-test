import QRCode from "qrcode";
import { publishedSamples } from "@/lib/samples";

export const dynamic = "force-static";

export function generateStaticParams() {
  return publishedSamples.map(({ id }) => ({ id }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const origin = process.env.PAGES_ORIGIN ?? "https://akhil-anand.github.io";
  const url = new URL(`${process.env.NEXT_PUBLIC_BASE_PATH}/passport/${encodeURIComponent(id)}/`, origin);
  const svg = await QRCode.toString(url.href, { type: "svg", width: 320 });
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml" } });
}

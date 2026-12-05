import QRCode from "qrcode";
import { findPublishedPassport } from "@/lib/passport-store";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cacheControl = { "Cache-Control": "no-store" };
  if (!findPublishedPassport(id)) {
    return new Response("Passport unavailable.", { status: 404, headers: cacheControl });
  }

  const url = new URL(`/passport/${encodeURIComponent(id)}`, request.url);
  // Next may normalize the request URL to localhost, even for a numeric loopback address.
  url.host = request.headers.get("host") ?? url.host;
  const svg = await QRCode.toString(url.href, { type: "svg", width: 320 });
  return new Response(svg, {
    headers: { ...cacheControl, "Content-Type": "image/svg+xml" },
  });
}

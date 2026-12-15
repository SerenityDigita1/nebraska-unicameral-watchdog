import { ImageResponse } from "next/og";
import ExplainerOg from "@/components/ExplainerOg";
import { OG } from "@/data/110th-legislature-2027";

export const runtime = "edge";
export const alt = OG.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<ExplainerOg {...OG} />, { width: 1200, height: 630 });
}

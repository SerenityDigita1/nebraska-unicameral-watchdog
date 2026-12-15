import { ImageResponse } from "next/og";
import ExplainerOg from "@/components/ExplainerOg";
import { OG } from "@/data/how-a-nebraska-bill-gets-a-number";

export const runtime = "edge";
export const alt = OG.alt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(<ExplainerOg {...OG} />, { width: 1200, height: 630 });
}

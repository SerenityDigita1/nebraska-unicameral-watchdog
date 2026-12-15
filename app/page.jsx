import NebraskaWatchdog from "@/components/NebraskaWatchdog";

export const metadata = {
  title: {
    absolute: "Nebraska Unicameral Watchdog — Ads vs the Unicameral Record",
  },
  description:
    "The 110th Legislature convenes January 6, 2027. Opening day, how a bill gets a number, the 2026 interim studies, and the property-tax record, in plain English.",
};

export default function Home() {
  return <NebraskaWatchdog defaultTab="home" />;
}

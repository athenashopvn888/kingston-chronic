import type { Metadata } from "next";
import GamesContent from "./GamesContent";

export const metadata: Metadata = {
  title: "Cannabis Arcade Games — Kingston Chronic Dispensary | Scarborough",
  description: "Play free online cannabis-themed games like Flappy Bud and Snake Munchies while you wait at Kingston Chronic Dispensary.",
  alternates: {
    canonical: "https://kingstonchronic.ca/games",
  },
};

export default function GamesPage() {
  return <GamesContent />;
}

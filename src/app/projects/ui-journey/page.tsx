import type { Metadata } from "next";
import JourneyViewer from "./viewer";

export const metadata: Metadata = {
  title: "UI Journey Review — Julius Caezar",
  description: "The original UI Journey Review example, integrated into the portfolio.",
};

export default function JourneyPage() {
  return <JourneyViewer />;
}

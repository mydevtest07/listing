import type { Metadata } from "next";
import AboutPageView from "@/src/components/about/AboutPageView";

export const metadata: Metadata = {
  title: "About Us | iinfind",
  description:
    "iinfind helps people discover businesses, services, places and useful information across Chandigarh — simply and conveniently.",
};

export default function AboutPage() {
  return <AboutPageView />;
}

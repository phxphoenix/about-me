import type { Metadata } from "next";
import { profileData } from "@/data/profile";
import { HomeView } from "@/features/home/components/home-view";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Home",
  description:
    "Michał (@phxphoenix) — Product Owner with 15+ years at a Big Four audit company, combining enterprise product leadership with AI-assisted SDLC workflows, Agensi skills, and practical work with SQL and Python.",
  path: "/",
});

export default function HomePage() {
  return <HomeView data={profileData} />;
}

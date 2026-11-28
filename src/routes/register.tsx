import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, PageHero } from "@/components/site/SiteLayout";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register — Appathon" },
      { name: "description", content: "Register for Appathon." },
      { property: "og:title", content: "Register — Appathon" },
      { property: "og:description", content: "Register for Appathon." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: () => (
    <SiteLayout>
      <PageHero eyebrow="Register" title="This form is being finished." intro="It is not open yet. Please check back soon." />
    </SiteLayout>
  ),
});

"use client";

import { Card, Divider } from "animal-island-ui";
import { SiteShell } from "@/components/site-shell";
import { photosMock } from "@/lib/mock-data";
import { getPhotos } from "@/lib/content";
import { useContentList, useSiteSettings } from "@/lib/use-content";

export default function PhotoPage() {
  const settings = useSiteSettings();
  const photos = useContentList(photosMock, getPhotos);

  return (
    <SiteShell current="/photo">
      <Card type="title">{settings.photoPageTitle}</Card>
      <Divider type="wave-yellow" />
      <section className="ai-grid-3">
        {photos.map((item, idx) => (
          <Card key={`${item.category}-${idx}`} color={idx % 2 ? "warm-peach-pink" : "purple"}>
            <h3>{item.category}</h3>
            <p>{item.description}</p>
          </Card>
        ))}
      </section>
    </SiteShell>
  );
}

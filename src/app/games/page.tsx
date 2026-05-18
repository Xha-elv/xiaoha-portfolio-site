"use client";

import { Card, Divider } from "animal-island-ui";
import { SiteShell } from "@/components/site-shell";
import { gamesMock } from "@/lib/mock-data";
import { getGames } from "@/lib/content";
import { useContentList, useSiteSettings } from "@/lib/use-content";

export default function GamesPage() {
  const settings = useSiteSettings();
  const games = useContentList(gamesMock, getGames);

  return (
    <SiteShell current="/games">
      <Card type="title">{settings.gamesPageTitle}</Card>
      <Divider type="line-teal" />
      <section className="ai-grid-3">
        {games.map((item, idx) => (
          <Card key={item.name} color={idx % 2 ? "app-red" : "app-blue"}>
            <h3>{item.name}</h3>
            <p>段位：{item.rank}</p>
            <p>偏好：{item.focus}</p>
          </Card>
        ))}
      </section>
    </SiteShell>
  );
}

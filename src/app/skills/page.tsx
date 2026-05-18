"use client";

import { Card, Divider } from "animal-island-ui";
import { SiteShell } from "@/components/site-shell";
import { skillsMock } from "@/lib/mock-data";
import { getSkills } from "@/lib/content";
import { useContentList, useSiteSettings } from "@/lib/use-content";

export default function SkillsPage() {
  const settings = useSiteSettings();
  const skills = useContentList(skillsMock, getSkills);

  return (
    <SiteShell current="/skills">
      <Card type="title">{settings.skillsPageTitle}</Card>
      <Divider type="line-white" />
      <Card>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {skills.map((skill) => (
            <Card key={skill.name} color="app-green" style={{ padding: "6px 10px" }}>
              {skill.name}
            </Card>
          ))}
        </div>
      </Card>
    </SiteShell>
  );
}

"use client";

import { useState, type CSSProperties } from "react";
import { Card, Divider } from "animal-island-ui";
import { SiteShell } from "@/components/site-shell";
import { skillsMock } from "@/lib/mock-data";
import { getSkills } from "@/lib/content";
import { useContentList, useSiteSettings } from "@/lib/use-content";

const SKILL_THEMES = [
  { accent: "#4f9b70", soft: "#e3f3e9" },
  { accent: "#4f88bd", soft: "#e4eef9" },
  { accent: "#cf7f42", soft: "#fbeadb" },
  { accent: "#bd6386", soft: "#fae6ee" },
  { accent: "#7669bd", soft: "#ebe8fa" },
  { accent: "#a9871f", soft: "#f8f0d3" },
  { accent: "#c1654f", soft: "#fae6e0" },
  { accent: "#6f9b3a", soft: "#eef5e0" },
];

export default function SkillsPage() {
  const settings = useSiteSettings();
  const skills = useContentList(skillsMock, getSkills);
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  return (
    <SiteShell current="/skills">
      <Card type="title">{settings.skillsPageTitle}</Card>
      <Divider type="line-white" />
      <Card>
        <p className="skill-hint">点开任意词条查看详细介绍，打开另一个词条时上一个会自动收起。</p>
        <div className="skill-accordion">
          {skills.map((skill, index) => {
            const skillKey = String(skill.id ?? `index-${index}`);
            const isActive = activeSkill === skillKey;
            const detailId = `skill-detail-${skill.id ?? index}`;
            const theme = SKILL_THEMES[index % SKILL_THEMES.length];

            return (
              <div
                key={`${skill.name}-${index}`}
                className={`skill-row${isActive ? " skill-row-open" : ""}`}
                style={
                  {
                    "--skill-accent": theme.accent,
                    "--skill-accent-soft": theme.soft,
                  } as CSSProperties
                }
              >
                <button
                  type="button"
                  className="skill-trigger"
                  aria-expanded={isActive}
                  aria-controls={isActive ? detailId : undefined}
                  onClick={() => setActiveSkill(isActive ? null : skillKey)}
                >
                  <span className="skill-name">
                    <span className="skill-dot" aria-hidden="true" />
                    {skill.name}
                  </span>
                  <span className="skill-trigger-icon" aria-hidden="true">
                    +
                  </span>
                </button>
                {isActive ? (
                  <div id={detailId} className="skill-detail" role="region" aria-label={`${skill.name}详细介绍`}>
                    <p>{skill.description || "这个技能的详细介绍还在整理中。"}</p>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Card>
    </SiteShell>
  );
}

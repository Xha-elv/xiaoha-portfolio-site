"use client";

import { useState } from "react";
import { Card, Divider } from "animal-island-ui";
import { SiteShell } from "@/components/site-shell";
import { skillsMock } from "@/lib/mock-data";
import { getSkills } from "@/lib/content";
import { useContentList, useSiteSettings } from "@/lib/use-content";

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

            return (
              <div key={`${skill.name}-${index}`} className={`skill-row${isActive ? " skill-row-open" : ""}`}>
                <button
                  type="button"
                  className="skill-trigger"
                  aria-expanded={isActive}
                  aria-controls={isActive ? detailId : undefined}
                  onClick={() => setActiveSkill(isActive ? null : skillKey)}
                >
                  <span>{skill.name}</span>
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

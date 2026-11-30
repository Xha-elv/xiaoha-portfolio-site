"use client";

import Link from "next/link";
import { ReactNode } from "react";
import { Footer, Icon, type IconName } from "animal-island-ui";
import { useSiteSettings, prefetchContent } from "@/lib/use-content";

const baseLinks = [
  { href: "/home", labelKey: "navHome", icon: "icon-map" },
  { href: "/works", labelKey: "navWorks", icon: "icon-critterpedia" },
  { href: "/accounts", labelKey: "navAccounts", icon: "icon-chat" },
  { href: "/skills", labelKey: "navSkills", icon: "icon-diy" },
  { href: "/photo", labelKey: "navPhoto", icon: "icon-camera" },
  { href: "/games", labelKey: "navGames", icon: "icon-miles" },
] satisfies { href: string; labelKey: string; icon: IconName }[];

const menuGroups = [
  { title: "—— 基础信息 ——", items: baseLinks.slice(0, 4) },
  { title: "—— 内容展示 ——", items: baseLinks.slice(4) },
];

export function SiteShell({ children, current }: { children: ReactNode; current: string }) {
  const settings = useSiteSettings();

  return (
    <div className="ai-page">
      <aside className="ai-sidebar-full">
        <div className="ai-sidebar-head">
          <Icon name="icon-variant" size={18} />
          <span>{settings.sidebarTitle}</span>
        </div>

        <div className="ai-nav-full">
          {menuGroups.map((group) => (
            <section className="ai-menu-group" key={group.title}>
              <p className="ai-menu-title">{group.title}</p>
              {group.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`ai-nav-link ${current === item.href ? "active" : ""}`}
                  onMouseEnter={() => prefetchContent(item.href)}
                  onFocus={() => prefetchContent(item.href)}
                  onTouchStart={() => prefetchContent(item.href)}
                >
                  <Icon name={item.icon} size={18} className="ai-nav-icon" />
                  <span>{settings[item.labelKey]}</span>
                </Link>
              ))}
            </section>
          ))}
        </div>

        <div className="ai-sidebar-foot">{settings.sidebarFooter}</div>
      </aside>

      <main className="ai-main-full">
        <div className="ai-main-inner">
          {children}
          <Footer type="tree" />
        </div>
      </main>
    </div>
  );
}

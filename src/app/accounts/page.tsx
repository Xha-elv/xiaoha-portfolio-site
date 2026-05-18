"use client";

import { Card, Divider } from "animal-island-ui";
import { SiteShell } from "@/components/site-shell";
import { accountsMock } from "@/lib/mock-data";
import { getAccounts } from "@/lib/content";
import { useContentList, useSiteSettings } from "@/lib/use-content";

export default function AccountsPage() {
  const settings = useSiteSettings();
  const accounts = useContentList(accountsMock, getAccounts);

  return (
    <SiteShell current="/accounts">
      <Card type="title">{settings.accountsPageTitle}</Card>
      <Divider type="line-teal" />
      <section className="ai-grid-3">
        {accounts.map((item, idx) => (
          <Card key={`${item.platform}-${item.name}`} color={idx % 2 ? "app-teal" : "app-yellow"}>
            <h3>{item.platform}</h3>
            <p>账号：{item.name}</p>
            <p>粉丝：{item.followers}</p>
            <p>{item.note}</p>
          </Card>
        ))}
      </section>
    </SiteShell>
  );
}

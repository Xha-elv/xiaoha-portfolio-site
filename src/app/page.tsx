"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button, Typewriter } from "animal-island-ui";
import { startEnterTransition } from "@/components/route-loading-overlay";
import { useSiteSettings } from "@/lib/use-content";
import { SITE_BASE_PATH } from "@/lib/site-config";

export default function EntryPage() {
  const [loadingMounted, setLoadingMounted] = useState(false);
  const settings = useSiteSettings();
  const router = useRouter();

  const enterSite = () => {
    if (loadingMounted) return;
    startEnterTransition();
    setLoadingMounted(true);
    window.setTimeout(() => {
      router.replace("/home");
    }, 1200);
  };

  return (
    <div className="entry-wrap">
      <main className="entry-hero">
        <div className="entry-showcase">
          <section className="entry-copy">
            <h1 className="entry-title">{settings.entryTitle}</h1>
            <Typewriter speed={45}>
              <p className="entry-subtitle">{settings.entrySubtitle}</p>
            </Typewriter>
            <Button type="primary" size="large" onClick={enterSite}>
              开始使用 →
            </Button>
          </section>
          <img
            className="entry-animal"
            src={`${SITE_BASE_PATH}/assets/animal_icon-DLUazIlq.webp`}
            alt="动物小岛伙伴"
            width={640}
            height={415}
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </main>
    </div>
  );
}

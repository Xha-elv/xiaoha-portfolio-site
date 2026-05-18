"use client";

import { useEffect, useState } from "react";
import { siteSettingsMock } from "@/lib/mock-data";
import { getSiteSettings } from "@/lib/content";

export function useContentList<T>(fallback: T[], loader: () => Promise<T[]>): T[] {
  const [items, setItems] = useState<T[]>(fallback);

  useEffect(() => {
    let alive = true;

    loader().then((nextItems) => {
      if (alive) setItems(nextItems);
    });

    return () => {
      alive = false;
    };
  }, [loader]);

  return items;
}

export function useSiteSettings(): Record<string, string> {
  const [settings, setSettings] = useState(siteSettingsMock);

  useEffect(() => {
    let alive = true;

    getSiteSettings().then((nextSettings) => {
      if (alive) setSettings(nextSettings);
    });

    return () => {
      alive = false;
    };
  }, []);

  return settings;
}

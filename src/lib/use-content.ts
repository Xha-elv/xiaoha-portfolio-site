"use client";

import { useEffect, useState } from "react";
import { siteSettingsMock } from "@/lib/mock-data";
import {
  getAbilityTags,
  getAccounts,
  getContacts,
  getExperiences,
  getGames,
  getPhotos,
  getProfileGames,
  getProfileItems,
  getProfileMedia,
  getProfileTextBlocks,
  getSiteSettings,
  getSkills,
  getWorks,
} from "@/lib/content";

type ListLoader<T> = () => Promise<T[]>;

/**
 * 同一张表在一次会话里只需要请求一次。
 * 用模块级缓存 + 并发去重，切页面时直接命中，不再重新拉取。
 */
const listCache = new WeakMap<ListLoader<unknown>, unknown[]>();
const listInflight = new WeakMap<ListLoader<unknown>, Promise<unknown[]>>();

function readThroughList<T>(loader: ListLoader<T>): Promise<T[]> {
  const key = loader as ListLoader<unknown>;

  const cached = listCache.get(key) as T[] | undefined;
  if (cached) return Promise.resolve(cached);

  const inflight = listInflight.get(key) as Promise<T[]> | undefined;
  if (inflight) return inflight;

  const request = loader()
    .then((items) => {
      listCache.set(key, items as unknown[]);
      listInflight.delete(key);
      return items;
    })
    .catch((error: unknown) => {
      listInflight.delete(key);
      throw error;
    });

  listInflight.set(key, request as Promise<unknown[]>);
  return request;
}

let settingsCache: Record<string, string> | null = null;
let settingsInflight: Promise<Record<string, string>> | null = null;

function loadSettings(): Promise<Record<string, string>> {
  if (settingsCache) return Promise.resolve(settingsCache);
  if (settingsInflight) return settingsInflight;

  settingsInflight = getSiteSettings()
    .then((next) => {
      settingsCache = next;
      settingsInflight = null;
      return next;
    })
    .catch((error: unknown) => {
      settingsInflight = null;
      throw error;
    });

  return settingsInflight;
}

/** 路由 → 该页需要的表，用于鼠标悬停时提前预热，点进去就已经有数据 */
const PAGE_LOADERS: Record<string, ListLoader<unknown>[]> = {
  "/home": [
    getExperiences as ListLoader<unknown>,
    getAbilityTags as ListLoader<unknown>,
    getContacts as ListLoader<unknown>,
    getProfileItems as ListLoader<unknown>,
    getProfileGames as ListLoader<unknown>,
    getProfileMedia as ListLoader<unknown>,
    getProfileTextBlocks as ListLoader<unknown>,
  ],
  "/works": [getWorks as ListLoader<unknown>],
  "/accounts": [getAccounts as ListLoader<unknown>],
  "/skills": [getSkills as ListLoader<unknown>],
  "/photo": [getPhotos as ListLoader<unknown>],
  "/games": [getGames as ListLoader<unknown>],
};

export function prefetchContent(path: string) {
  const loaders = PAGE_LOADERS[path];
  if (!loaders) return;

  loadSettings().catch(() => {});
  for (const loader of loaders) {
    readThroughList(loader).catch(() => {});
  }
}

export function useContentList<T>(fallback: T[], loader: ListLoader<T>): T[] {
  const [items, setItems] = useState<T[]>(() => (listCache.get(loader as ListLoader<unknown>) as T[] | undefined) ?? fallback);

  useEffect(() => {
    let alive = true;

    readThroughList(loader)
      .then((nextItems) => {
        if (alive) setItems(nextItems);
      })
      .catch(() => {
        // 网络失败时保留兜底数据，不阻塞渲染。
      });

    return () => {
      alive = false;
    };
  }, [loader]);

  return items;
}

export function useSiteSettings(): Record<string, string> {
  const [settings, setSettings] = useState<Record<string, string>>(() => settingsCache ?? siteSettingsMock);

  useEffect(() => {
    let alive = true;

    loadSettings()
      .then((nextSettings) => {
        if (alive) setSettings(nextSettings);
      })
      .catch(() => {});

    return () => {
      alive = false;
    };
  }, []);

  return settings;
}

import captionManifest from "../../public/assets/douyin-covers-clear/manifest.json";
import { SITE_BASE_PATH } from "@/lib/site-config";

type CaptionManifestItem = {
  index: number;
  filename: string;
  publicPath: string;
  sourceUrl: string;
  sourceKind: string;
  title: string;
  size: number;
};

export type IslandCaption = {
  index: number;
  title: string;
  image_url: string;
};

const cleanCaptionTitle = (title: string) => title.replace(/\s*-\s*抖音\s*$/u, "").trim();

export const islandCaptionsMock: IslandCaption[] = (captionManifest as CaptionManifestItem[])
  .map((item) => ({
    index: item.index,
    title: cleanCaptionTitle(item.title),
    image_url: `${SITE_BASE_PATH}${item.publicPath}`,
  }))
  .sort((a, b) => a.index - b.index);

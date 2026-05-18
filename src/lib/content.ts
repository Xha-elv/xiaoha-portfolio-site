import {
  AbilityTag,
  abilityTagsMock,
  Account,
  accountsMock,
  Contact,
  contactsMock,
  Experience,
  experiencesMock,
  Game,
  gamesMock,
  Photo,
  photosMock,
  ProfileGame,
  profileGamesMock,
  ProfileItem,
  profileItemsMock,
  ProfileMedia,
  profileMediaMock,
  ProfileTextBlock,
  profileTextBlocksMock,
  Skill,
  skillsMock,
  SiteSetting,
  siteSettingsMock,
  Work,
  worksMock,
} from "@/lib/mock-data";
import { supabase } from "@/lib/supabase";

async function readTable<T>(table: string, fallback: T[]): Promise<T[]> {
  if (!supabase) return fallback;

  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order("display_order", { ascending: true, nullsFirst: false })
    .order("id", { ascending: true });

  if (error || !data || data.length === 0) return fallback;
  return data as T[];
}

export async function getSiteSettings(): Promise<Record<string, string>> {
  if (!supabase) return siteSettingsMock;

  const { data, error } = await supabase.from("site_settings").select("key,value");
  if (error || !data || data.length === 0) return siteSettingsMock;

  return data.reduce<Record<string, string>>(
    (settings, row) => {
      const item = row as SiteSetting;
      settings[item.key] = item.value;
      return settings;
    },
    { ...siteSettingsMock },
  );
}

export async function getWorks(): Promise<Work[]> {
  return readTable<Work>("works", worksMock);
}

export async function getAccounts(): Promise<Account[]> {
  return readTable<Account>("accounts", accountsMock);
}

export async function getSkills(): Promise<Skill[]> {
  return readTable<Skill>("skills", skillsMock);
}

export async function getPhotos(): Promise<Photo[]> {
  return readTable<Photo>("photos", photosMock);
}

export async function getGames(): Promise<Game[]> {
  return readTable<Game>("games", gamesMock);
}

export async function getExperiences(): Promise<Experience[]> {
  return readTable<Experience>("experiences", experiencesMock);
}

export async function getAbilityTags(): Promise<AbilityTag[]> {
  return readTable<AbilityTag>("ability_tags", abilityTagsMock);
}

export async function getContacts(): Promise<Contact[]> {
  return readTable<Contact>("contacts", contactsMock);
}

export async function getProfileItems(): Promise<ProfileItem[]> {
  return readTable<ProfileItem>("profile_items", profileItemsMock);
}

export async function getProfileGames(): Promise<ProfileGame[]> {
  return readTable<ProfileGame>("profile_games", profileGamesMock);
}

export async function getProfileMedia(): Promise<ProfileMedia[]> {
  return readTable<ProfileMedia>("profile_media", profileMediaMock);
}

export async function getProfileTextBlocks(): Promise<ProfileTextBlock[]> {
  return readTable<ProfileTextBlock>("profile_text_blocks", profileTextBlocksMock);
}

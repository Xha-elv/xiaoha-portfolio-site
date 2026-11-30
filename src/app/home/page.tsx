"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, Card, Divider, Icon, Select, Typewriter, type IconName } from "animal-island-ui";
import { SiteShell } from "@/components/site-shell";
import { getAbilityTags, getContacts, getExperiences, getProfileGames, getProfileItems, getProfileMedia, getProfileTextBlocks } from "@/lib/content";
import { islandCaptionsMock } from "@/lib/island-captions";
import { SITE_BASE_PATH } from "@/lib/site-config";
import {
  abilityTagsMock,
  contactsMock,
  experiencesMock,
  profileGamesMock,
  profileItemsMock,
  profileMediaMock,
  profileTextBlocksMock,
  type ProfileItem,
  type ProfileMedia,
  type ProfileTextBlock,
} from "@/lib/mock-data";
import { useContentList, useSiteSettings } from "@/lib/use-content";

function ProfileFields({ title, items }: { title: string; items: ProfileItem[] }) {
  return (
    <article className="profile-block profile-block-fields">
      <h3>{title}</h3>
      <div className="profile-field-list">
        {items.map((item) => (
          <div className="profile-field" key={item.label}>
            <Icon name={item.icon as IconName} size={24} />
            <span>{item.label}</span>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </article>
  );
}

function findMedia(media: ProfileMedia[], slot: ProfileMedia["slot"]): ProfileMedia {
  return media.find((item) => item.slot === slot) || profileMediaMock.find((item) => item.slot === slot) || profileMediaMock[0];
}

function findTextBlock(blocks: ProfileTextBlock[], key: ProfileTextBlock["key"]): ProfileTextBlock {
  return blocks.find((item) => item.key === key) || profileTextBlocksMock.find((item) => item.key === key) || profileTextBlocksMock[0];
}

export default function Home() {
  const settings = useSiteSettings();
  const experiences = useContentList(experiencesMock, getExperiences);
  const abilityTags = useContentList(abilityTagsMock, getAbilityTags);
  const contacts = useContentList(contactsMock, getContacts);
  const profileItems = useContentList(profileItemsMock, getProfileItems);
  const profileGames = useContentList(profileGamesMock, getProfileGames);
  const profileMedia = useContentList(profileMediaMock, getProfileMedia);
  const profileTextBlocks = useContentList(profileTextBlocksMock, getProfileTextBlocks);
  const [selectedGame, setSelectedGame] = useState(profileGamesMock[0].key);
  const activeGame = profileGames.find((game) => game.key === selectedGame) || profileGames[0] || profileGamesMock[0];
  const avatarMedia = findMedia(profileMedia, "avatar");
  const lifeMedia = findMedia(profileMedia, "life");
  const decorMedia = findMedia(profileMedia, "decor");
  const introBlock = findTextBlock(profileTextBlocks, "intro");
  const outroBlock = findTextBlock(profileTextBlocks, "outro");
  const profileBasics = profileItems.filter((item) => item.section === "basic");
  const profileInterests = profileItems.filter((item) => item.section === "interest");
  const profileCulture = profileItems.filter((item) => item.section === "culture");

  return (
    <SiteShell current="/home">
      <Card color="app-green" style={{ padding: 24 }}>
        <p style={{ margin: 0, fontWeight: 700 }}>{settings.homeEyebrow}</p>
        <h1 className="ai-hero-title">{settings.homeTitle}</h1>
        <Typewriter speed={30}>
          <p style={{ margin: "10px 0 0" }}>{settings.homeIntro}</p>
        </Typewriter>
        <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          <Link href="/works">
            <Button type="primary" size="large">{settings.homePrimaryCta}</Button>
          </Link>
          <Link href="/photo">
            <Button type="default" size="large">{settings.homeSecondaryCta}</Button>
          </Link>
        </div>
      </Card>

      <Divider type="wave-yellow" />

      <section className="home-section profile-card-section">
        <div className="home-section-title profile-section-title">
          <Icon name="icon-variant" size={28} bounce />
          <h2>我的岛民资料长卷</h2>
        </div>

        <div className="islander-profile">
          <article className="profile-block profile-block-text profile-block-left">
            <p className="profile-kicker">{introBlock.kicker}</p>
            <h3>{introBlock.title}</h3>
            <p>{introBlock.body}</p>
          </article>

          <figure className="profile-block profile-block-image profile-block-right profile-main-image">
            <img src={avatarMedia.image_url} alt={avatarMedia.title} loading="lazy" decoding="async" />
            <figcaption>{avatarMedia.caption}</figcaption>
          </figure>

          <ProfileFields title="基础信息" items={profileBasics} />

          <figure className="profile-block profile-block-image profile-block-left profile-life-image">
            <img src={lifeMedia.image_url} alt={lifeMedia.title} loading="lazy" decoding="async" />
            <figcaption>{lifeMedia.caption}</figcaption>
          </figure>

          <ProfileFields title="兴趣与能力" items={profileInterests} />

          <figure className="profile-block profile-icon-showcase profile-block-right">
            <img src={decorMedia.image_url} alt={decorMedia.title} loading="lazy" decoding="async" />
            <figcaption>{decorMedia.caption}</figcaption>
          </figure>

          <article className="profile-block profile-game-card profile-block-left">
            <Icon name="icon-miles" size={34} bounce />
            <div>
              <h3>喜欢的游戏</h3>
              <Select
                value={selectedGame}
                options={profileGames.map((game) => ({ key: game.key, label: game.label }))}
                onChange={setSelectedGame}
              />
              <p>
                <strong>{activeGame.label}</strong>：{activeGame.rank}
              </p>
            </div>
          </article>

          <ProfileFields title="音乐与电影" items={profileCulture} />

          <article className="profile-block profile-signpost profile-block-right">
            <img
              className="profile-signpost-art"
              src={`${SITE_BASE_PATH}/assets/profile/island-construction-sign.webp`}
              alt="小岛告示牌"
              width={900}
              height={900}
              loading="lazy"
              decoding="async"
            />
            <div className="profile-signpost-content">
              <p className="profile-kicker">{outroBlock.kicker}</p>
              <h3>{outroBlock.title}</h3>
              <p>{outroBlock.body}</p>
            </div>
          </article>
        </div>
      </section>

      <Divider type="wave-yellow" />

      <section className="home-section caption-section">
        <div className="home-section-title caption-section-title">
          <Icon name="icon-chat" size={28} bounce />
          <h2>小岛文字漂流瓶</h2>
        </div>
        <p className="caption-section-intro">
          这些是从我的抖音内容里整理出来的标题与文案，像漂流瓶一样放在岛上。
        </p>
        <div className="island-caption-grid">
          {islandCaptionsMock.map((caption) => (
            <article className="island-caption-card" key={caption.index}>
              <img src={caption.image_url} alt={caption.title} loading="lazy" decoding="async" />
              <div>
                <small>{String(caption.index).padStart(2, "0")}</small>
                <p>{caption.title}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Divider type="wave-yellow" />

      <section className="home-section bulletin-section">
        <div className="notice-board">
          <div className="notice-board-title">{settings.homeNoticeTitle}</div>
          <div className="notice-grid">
            {experiences.map((item, index) => (
              <article key={item.title} className={`notice-card notice-card-${index + 1} ${item.type === "overview" ? "notice-overview" : ""}`}>
                <span className="pin" />
                <small>{item.time}</small>
                <h3>{item.title}</h3>
                {item.meta ? <strong className="notice-meta">{item.meta}</strong> : null}
                {item.text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {item.result ? (
                  <p className="notice-result">
                    <strong>关键成果：</strong>
                    {item.result}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
          <div className="ability-tags">
            {abilityTags.map((tag) => (
              <span key={tag.name}>{tag.name}</span>
            ))}
          </div>
        </div>
      </section>

      <Divider type="wave-yellow" />

      <section className="home-section contact-section">
        <Card color="app-blue" className="boarding-pass">
          <div>
            <p className="ticket-label">{settings.contactTicketEyebrow}</p>
            <h2>{settings.contactTicketTitle}</h2>
          </div>
          <div className="ticket-lines">
            {contacts.map((item) => (
              <p key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </p>
            ))}
          </div>
        </Card>
        <Card type="dashed" className="mail-card">
          <Icon name="icon-chat" size={32} bounce />
          <h3>{settings.contactMailTitle}</h3>
          <p>{settings.contactMailText}</p>
        </Card>
      </section>
    </SiteShell>
  );
}

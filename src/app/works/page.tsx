"use client";

import { useEffect, useRef, useState } from "react";
import { Button, Card, Divider, Icon, Input, Modal } from "animal-island-ui";
import { SiteShell } from "@/components/site-shell";
import { Work, worksMock } from "@/lib/mock-data";
import { getWorks } from "@/lib/content";
import { useContentList, useSiteSettings } from "@/lib/use-content";

type VideoOrientation = "landscape" | "portrait";

function FilmCover({ work, index }: { work: Work; index: number }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const coverRef = useRef<HTMLDivElement | null>(null);
  const previewTimerRef = useRef<number | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [generatedCover, setGeneratedCover] = useState<string>("");
  const [isPreviewing, setIsPreviewing] = useState(false);
  const [orientation, setOrientation] = useState<VideoOrientation>("portrait");
  const posterSrc = generatedCover || work.cover_url || "";

  // 视频卡片进入视口附近才加载，避免一次拉 14 个视频的元数据
  useEffect(() => {
    const el = coverRef.current;
    if (!el || !work.video_url || shouldLoad) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [work.video_url, shouldLoad]);

  const stopPreview = () => {
    if (previewTimerRef.current) {
      window.clearTimeout(previewTimerRef.current);
      previewTimerRef.current = null;
    }

    const video = videoRef.current;
    if (video) {
      video.pause();
      try {
        video.currentTime = 0;
      } catch {
        // Some remote streams disallow seeking before enough metadata is ready.
      }
    }
    setIsPreviewing(false);
  };

  const startPreview = () => {
    const video = videoRef.current;
    if (!video || !work.video_url) return;

    if (previewTimerRef.current) window.clearTimeout(previewTimerRef.current);
    setIsPreviewing(true);

    try {
      video.currentTime = 0;
    } catch {
      // Keep current position if the browser cannot seek yet.
    }

    video.play().catch(() => {
      setIsPreviewing(false);
    });

    previewTimerRef.current = window.setTimeout(stopPreview, 10000);
  };

  const captureFrame = () => {
    const video = videoRef.current;
    if (!video || generatedCover || work.cover_url) return;

    try {
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 360;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      setGeneratedCover(canvas.toDataURL("image/jpeg", 0.82));
      video.currentTime = 0;
    } catch {
      // Cross-origin videos may block canvas capture; the video element still previews on hover.
    }
  };

  const prepareFrame = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.videoWidth && video.videoHeight) {
      setOrientation(video.videoWidth >= video.videoHeight ? "landscape" : "portrait");
    }

    if (generatedCover || work.cover_url) return;

    try {
      video.currentTime = Math.min(0.2, Math.max(0, video.duration || 0));
    } catch {
      captureFrame();
    }
  };

  return (
    <div
      ref={coverRef}
      className={`film-cover ${orientation === "landscape" ? "film-cover-landscape" : "film-cover-portrait"}`}
      onMouseEnter={() => {
        setShouldLoad(true);
        startPreview();
      }}
      onMouseLeave={stopPreview}
    >
      {work.video_url ? (
        <>
          {posterSrc ? (
            <img className="film-cover-poster" src={posterSrc} alt={`${work.title}封面`} loading="lazy" decoding="async" />
          ) : null}
          {shouldLoad ? (
            <video
              ref={videoRef}
              className={`film-cover-video ${isPreviewing ? "previewing" : ""}`}
              src={work.video_url}
              muted
              playsInline
              preload="metadata"
              crossOrigin="anonymous"
              poster={posterSrc || undefined}
              onLoadedMetadata={prepareFrame}
              onSeeked={captureFrame}
              onEnded={stopPreview}
            />
          ) : null}
          {!posterSrc ? (
            <div className="film-cover-placeholder">
              <Icon name={index % 2 ? "icon-design" : "icon-camera"} size={58} bounce />
              <span>正在截取封面</span>
            </div>
          ) : null}
          <span className="film-preview-tip">悬停预览 10s</span>
        </>
      ) : work.cover_url ? (
        <img src={work.cover_url} alt={`${work.title}封面`} loading="lazy" decoding="async" />
      ) : (
        <div className="film-cover-placeholder">
          <Icon name={index % 2 ? "icon-design" : "icon-camera"} size={58} bounce />
          <span>VIDEO</span>
        </div>
      )}
    </div>
  );
}

function OrientationProbe({ work, onReady }: { work: Work; onReady: (title: string, orientation: VideoOrientation) => void }) {
  if (!work.video_url) return null;

  return (
    <video
      className="film-orientation-probe"
      src={work.video_url}
      preload="metadata"
      muted
      playsInline
      onLoadedMetadata={(event) => {
        const video = event.currentTarget;
        onReady(work.title, video.videoWidth >= video.videoHeight ? "landscape" : "portrait");
      }}
    />
  );
}

export default function WorksPage() {
  const settings = useSiteSettings();
  const works = useContentList(worksMock, getWorks);
  const [activeWork, setActiveWork] = useState<Work | null>(null);
  const [activeOrientation, setActiveOrientation] = useState<VideoOrientation>("portrait");
  const [activeCategory, setActiveCategory] = useState<VideoOrientation>("landscape");
  const [orientationMap, setOrientationMap] = useState<Record<string, VideoOrientation>>({});
  const [keyword, setKeyword] = useState("");
  const normalizedKeyword = keyword.trim().toLowerCase();
  const searchedWorks = normalizedKeyword
    ? works.filter((item) =>
        [item.title, item.type, item.role, item.result, item.description]
          .filter(Boolean)
          .some((value) => value?.toLowerCase().includes(normalizedKeyword)),
      )
    : works;
  const getWorkOrientation = (work: Work) => orientationMap[work.title] || "landscape";
  const landscapeCount = works.filter((work) => getWorkOrientation(work) === "landscape").length;
  const portraitCount = works.filter((work) => getWorkOrientation(work) === "portrait").length;
  const filteredWorks = searchedWorks.filter((work) => getWorkOrientation(work) === activeCategory);

  const updateOrientation = (title: string, orientation: VideoOrientation) => {
    setOrientationMap((current) => (current[title] === orientation ? current : { ...current, [title]: orientation }));
  };

  return (
    <SiteShell current="/works">
      {works.map((work) => (
        <OrientationProbe key={`probe-${work.title}`} work={work} onReady={updateOrientation} />
      ))}

      <Card type="title">{settings.worksPageTitle}</Card>
      <Divider type="line-yellow" />

      <section className="film-manual">
        <div className="film-manual-toolbar">
          <div className="film-badge-row">
            <span className="film-round-badge"><Icon name="icon-camera" size={28} /></span>
            <span className="film-round-badge"><Icon name="icon-critterpedia" size={28} /></span>
            <span className="film-round-badge"><Icon name="icon-design" size={28} /></span>
          </div>
          <span className="film-mile-pill"><Icon name="icon-miles" size={18} /> 小岛录像手册</span>
        </div>

        <div className="film-search">
          <Input
            size="large"
            prefix={<Icon name="icon-map" size={18} />}
            placeholder="搜索名称或类型，例如：医生IP、AI产品、直播"
            value={keyword}
            allowClear
            onChange={(event) => setKeyword(event.target.value)}
            onClear={() => setKeyword("")}
          />
          <span>{filteredWorks.length} / {works.length} 条录像</span>
        </div>

        <div className="film-category-tabs">
          <Button type={activeCategory === "landscape" ? "primary" : "default"} onClick={() => setActiveCategory("landscape")}>
            横屏放映厅 · {landscapeCount}
          </Button>
          <Button type={activeCategory === "portrait" ? "primary" : "default"} onClick={() => setActiveCategory("portrait")}>
            竖屏放映厅 · {portraitCount}
          </Button>
        </div>

        <div className="film-grid">
          {filteredWorks.map((item, idx) => (
            <article key={item.title} className={`film-card film-card-${(idx % 4) + 1}`}>
              <FilmCover work={item} index={idx} />

              <div className="film-info">
                <h3>{item.title}</h3>
                <p><span>类型：</span>{item.type || "短视频作品"}</p>
                <p><span>职责：</span>{item.role}</p>
                <p><span>成果：</span>{item.result}</p>
                <Button type="primary" size="small" onClick={() => setActiveWork(item)}>
                  查看录像
                </Button>
              </div>
            </article>
          ))}
        </div>

        {filteredWorks.length === 0 ? (
          <Card type="dashed" className="film-empty">
            <Icon name="icon-chat" size={34} />
            <strong>没有找到对应录像</strong>
            <span>换一个作品名称或类型关键词试试。</span>
          </Card>
        ) : null}
      </section>

      <Modal
        open={Boolean(activeWork)}
        title={activeWork?.title}
        className="film-modal"
        width={900}
        footer={null}
        maskClosable
        typewriter={false}
        onClose={() => setActiveWork(null)}
      >
        {activeWork ? (
          <div className="film-player">
            <div className={`film-player-screen ${activeOrientation === "landscape" ? "film-player-landscape" : "film-player-portrait"}`}>
              {activeWork.video_url ? (
                <video
                  controls
                  src={activeWork.video_url}
                  poster={activeWork.cover_url}
                  onLoadedMetadata={(event) => {
                    const video = event.currentTarget;
                    setActiveOrientation(video.videoWidth >= video.videoHeight ? "landscape" : "portrait");
                  }}
                  className={activeOrientation === "landscape" ? "film-video-landscape" : "film-video-portrait"}
                />
              ) : activeWork.cover_url ? (
                <img src={activeWork.cover_url} alt={`${activeWork.title}封面`} loading="lazy" decoding="async" />
              ) : (
                <div className="film-player-placeholder">
                  <Icon name="icon-camera" size={72} bounce />
                  <strong>录像占位</strong>
                  <span>后续在 Supabase 填入 video_url 即可播放真实视频</span>
                </div>
              )}
            </div>
            <div className="film-player-meta">
              <p><span>类型</span>{activeWork.type || "短视频作品"}</p>
              <p><span>职责</span>{activeWork.role}</p>
              <p><span>成果</span>{activeWork.result}</p>
              {activeWork.description ? <p><span>说明</span>{activeWork.description}</p> : null}
            </div>
          </div>
        ) : null}
      </Modal>
    </SiteShell>
  );
}

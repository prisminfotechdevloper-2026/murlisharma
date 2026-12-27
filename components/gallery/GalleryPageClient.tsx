"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, X, ZoomIn } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  GALLERY_PAGE_DATA,
  type GalleryCategoryId,
  type GalleryPageContent,
  type GalleryPhotoItem,
} from "@/data/galleryContent";
import { buildRitualWhatsAppHref } from "@/lib/rituals";
import { WhatsAppBrandGlyph } from "@/components/layout/WhatsAppMiniChat";

function getBentoSpanClass(idx: number, total: number): string {
  const remainder = total % 5;
  const isTrailingPair = remainder === 2 && idx >= total - 2;
  if (isTrailingPair) {
    return "sm:col-span-1 lg:col-span-6 aspect-[16/10]";
  }
  const isTrailingSingle = remainder === 1 && idx === total - 1;
  if (isTrailingSingle) {
    return "sm:col-span-2 lg:col-span-12 aspect-[16/9] lg:aspect-[21/9]";
  }
  const mod10 = idx % 10;
  if (mod10 === 0 || mod10 === 6) {
    return "sm:col-span-2 lg:col-span-7 aspect-[16/10]";
  }
  if (mod10 === 1 || mod10 === 5) {
    return "sm:col-span-1 lg:col-span-5 aspect-[4/3] lg:aspect-[16/11]";
  }
  return "sm:col-span-1 lg:col-span-4 aspect-[4/3]";
}

interface GalleryLightboxProps {
  photos: GalleryPhotoItem[];
  activeIdx: number;
  content: GalleryPageContent;
  lang: "hi" | "en";
  onClose: () => void;
  onChangeIdx: (nextIdx: number) => void;
}

function GalleryLightbox({
  photos,
  activeIdx,
  content,
  lang,
  onClose,
  onChangeIdx,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activePhoto = photos[activeIdx];
  const total = photos.length;

  const handleKeyDown = useEffectEvent((e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      onChangeIdx((activeIdx + 1) % total);
    } else if (e.key === "ArrowLeft") {
      onChangeIdx((activeIdx - 1 + total) % total);
    }
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
    const handleKey = (e: KeyboardEvent) => handleKeyDown(e);
    const handleBackdropClick = (e: MouseEvent) => {
      if (e.target === dialog) {
        dialog?.close();
      }
    };
    window.addEventListener("keydown", handleKey);
    dialog?.addEventListener("click", handleBackdropClick);
    return () => {
      window.removeEventListener("keydown", handleKey);
      dialog?.removeEventListener("click", handleBackdropClick);
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  if (!activePhoto) return null;

  return (
    <dialog
      ref={dialogRef}
      aria-label={activePhoto.title}
      onClose={onClose}
      className="m-auto w-[calc(100%-1.5rem)] max-w-4xl rounded-3xl overflow-hidden bg-[#190607] border border-gold/40 p-0 text-white shadow-2xl backdrop:bg-black/88 backdrop:backdrop-blur-sm anim-panel-fade"
    >
      <div className="w-full">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-white/10">
          <span className="font-heading text-xs sm:text-sm font-bold text-gold-light tabular-nums">
            {String(activeIdx + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.closeLabel}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative aspect-[16/10] w-full bg-black">
          <Image
            key={activePhoto.id}
            src={activePhoto.src}
            alt={activePhoto.title}
            fill
            sizes="90vw"
            className="object-contain"
          />

          {total > 1 ? (
            <>
              <button
                type="button"
                onClick={() => onChangeIdx((activeIdx - 1 + total) % total)}
                aria-label={content.prevLabel}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-brand text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onChangeIdx((activeIdx + 1) % total)}
                aria-label={content.nextLabel}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-brand text-white border border-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : null}
        </div>

        <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
          <div className="space-y-0.5 text-left">
            <h3 className="font-heading text-lg sm:text-xl font-bold text-gold-light">
              {activePhoto.title}
            </h3>
            <p className="text-xs sm:text-sm text-white/80">
              {activePhoto.caption}
            </p>
          </div>

          <a
            href={buildRitualWhatsAppHref(lang, activePhoto.title)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2EE573] via-[#25D366] to-[#128C7E] text-white font-bold text-xs sm:text-sm px-4 py-2 shrink-0 hover:brightness-105 transition-[filter]"
          >
            <WhatsAppBrandGlyph className="w-4 h-4 shrink-0" />
            <span>{content.inquireBtn}</span>
          </a>
        </div>
      </div>
    </dialog>
  );
}

export default function GalleryPageClient() {
  const { lang } = useLanguage();
  const content = GALLERY_PAGE_DATA[lang];

  const [category, setCategory] = useState<GalleryCategoryId>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const visiblePhotos =
    category === "all"
      ? content.photos
      : content.photos.filter((p) => p.category === category);

  const handleCategoryChange = (nextCategory: GalleryCategoryId) => {
    setCategory(nextCategory);
    setLightboxIdx(null);
  };

  return (
    <div className="w-full">
      {/* 1. Minimalist Ivory Curatorial Header */}
      <section className="w-full bg-surface pt-6 sm:pt-9 pb-5 border-b border-border-warm">
        <div className="site-container space-y-5">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-2 anim-pose-1">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-saffron">
                <span>ॐ</span>
                <span>{content.eyebrow}</span>
              </span>
              <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-brand leading-tight">
                {content.heading}
              </h1>
              <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
                {content.subHeading}
              </p>
            </div>

            <div className="inline-flex items-baseline gap-2 self-start md:self-end">
              <span className="font-heading text-3xl font-extrabold text-saffron tabular-nums">
                {String(visiblePhotos.length).padStart(2, "0")}
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {lang === "hi" ? "पावन दृश्य" : "Sacred Frames"}
              </span>
            </div>
          </div>

          <div
            role="tablist"
            aria-label={content.heading}
            className="flex flex-wrap items-center gap-6 -mb-[1px]"
          >
            {content.categories.map((cat) => {
              const isActive = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative pb-3 text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                    isActive
                      ? "text-brand"
                      : "text-ink-muted hover:text-brand"
                  }`}
                >
                  <span>{cat.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[3px] rounded-full transition-opacity ${
                      isActive ? "opacity-100 bg-saffron" : "opacity-0"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Curated Asymmetric Bento Showcase */}
      <section className="w-full bg-surface-warm py-8 sm:py-10 lg:py-12">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
            {visiblePhotos.map((photo, idx) => {
              const spanClass = getBentoSpanClass(idx, visiblePhotos.length);

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`${photo.title} — ${content.inspectLabel}`}
                  className={`group relative overflow-hidden rounded-2xl border border-gold/30 hover:border-brand/70 bg-surface-soft text-left shadow-xs hover:shadow-lg transition-[border-color,box-shadow] duration-300 cursor-pointer ${spanClass}`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 48vw"
                    className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.42,0,0.2,1)] group-hover:scale-[1.04] ${
                      photo.focusTop ? "object-[center_20%]" : "object-center"
                    }`}
                  />

                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 backdrop-blur-xs border border-white/30 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <ZoomIn className="w-4 h-4" />
                  </span>

                  <div className="absolute inset-x-3 bottom-3 rounded-xl bg-black/68 backdrop-blur-xs border border-white/15 px-3.5 py-2.5 text-white flex items-center justify-between gap-2 transition-transform duration-300 group-hover:-translate-y-0.5">
                    <div className="min-w-0">
                      <h2 className="font-heading text-xs sm:text-sm font-bold text-gold-light truncate">
                        {photo.title}
                      </h2>
                      <p className="text-[11px] text-white/80 truncate">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {lightboxIdx !== null ? (
        <GalleryLightbox
          photos={visiblePhotos}
          activeIdx={lightboxIdx}
          content={content}
          lang={lang}
          onClose={() => setLightboxIdx(null)}
          onChangeIdx={setLightboxIdx}
        />
      ) : null}
    </div>
  );
}

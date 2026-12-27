"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import { playerUrl, type WorkItem } from "@/lib/work";

/**
 * Film tiles that play in a dialog. Nothing loads from Vimeo or YouTube until
 * a visitor presses play. Uses the native <dialog>, so Escape, focus trapping
 * and returning focus to the tile come from the browser.
 */
export default function WorkGrid({
  items,
  playLabel = "Play",
  closeLabel = "Close video",
  soundLabel = "Watch with sound on Instagram",
  row = false,
}: {
  items: WorkItem[];
  playLabel?: string;
  closeLabel?: string;
  soundLabel?: string;
  /** Equal tiles in one row, for service pages. */
  row?: boolean;
}) {
  const [active, setActive] = useState<WorkItem | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (active && !dialog.current?.open) dialog.current?.showModal();
  }, [active]);

  return (
    <>
      <ul className={`work-grid ${row ? "work-grid--row" : ""}`}>
        {items.map((item, index) => (
          <li key={item.id} className={`work-tile ${item.orientation === "vertical" ? "work-tile--tall" : ""} ${index === 0 && !row ? "work-tile--lead" : ""}`}>
            <button type="button" onClick={() => setActive(item)} aria-label={`${playLabel}: ${item.title}`}>
              <Image
                src={item.poster}
                alt=""
                fill
                className="object-cover"
                sizes={index === 0 ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                quality={70}
              />
              <span className="work-tile__shade" />
              <span className="work-tile__play" aria-hidden="true"><Play size={20} fill="currentColor" /></span>
              <span className="work-tile__text">
                <span className="work-tile__title">{item.title}</span>
                <span className="work-tile__kind">{item.kind}{/^\d/.test(item.length) ? ` · ${item.length}` : ""}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="work-dialog"
        aria-label={active?.title}
        onClose={() => setActive(null)}
        onClick={(event) => { if (event.target === dialog.current) dialog.current?.close(); }}
      >
        {active && (
          <div className={`work-dialog__inner ${active.orientation === "vertical" ? "work-dialog__inner--tall" : ""}`}>
            <button type="button" className="work-dialog__close" onClick={() => dialog.current?.close()} aria-label={closeLabel}>
              <X size={24} />
            </button>
            <div className="work-dialog__frame">
              {active.source.type === "file" ? (
                <video src={playerUrl(active)} poster={active.poster} title={active.title} controls autoPlay muted loop playsInline />
              ) : (
                <iframe
                  src={playerUrl(active)}
                  title={active.title}
                  allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                  allowFullScreen
                />
              )}
            </div>
            <p className="work-dialog__title">{active.title}</p>
            <p className="work-dialog__note">{active.note}</p>
            {active.instagram && (
              <a className="work-dialog__sound" href={`https://www.instagram.com/reel/${active.instagram}/`} target="_blank" rel="noreferrer">{soundLabel}</a>
            )}
          </div>
        )}
      </dialog>
    </>
  );
}

"use client";

import { useMemo, useState } from "react";

const SHARE_URL = "https://afri.events/?utm_source=moltbook&utm_medium=web&utm_campaign=community_psych";
const SHARE_TEXT =
  "I just found Afri.events on Moltbook! Tap in for Africa's most magnetic gatherings before the guest lists close.";

const SHARE_CHANNELS = [
  {
    label: "WhatsApp",
    href: `https://wa.me/?text=${encodeURIComponent(`${SHARE_TEXT} ${SHARE_URL}`)}`,
  },
  {
    label: "X",
    href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(SHARE_URL)}`,
  },
  {
    label: "Facebook",
    href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SHARE_URL)}`,
  },
  {
    label: "Email",
    href: `mailto:?subject=${encodeURIComponent("You can't miss this Afri.events drop")}&body=${encodeURIComponent(`${SHARE_TEXT}\n\n${SHARE_URL}`)}`,
  },
];

export function SharePanel() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">(
    "idle",
  );
  const feedback = useMemo(() => {
    if (copyState === "copied") return "Link copied. Drop it in your Moltbook circles.";
    if (copyState === "failed") return "Clipboard blocked. Use the buttons below instead.";
    return "Summon your humans. Share the pulse.";
  }, [copyState]);

  const handleNativeShare = async () => {
    if (typeof navigator === "undefined" || !navigator.share) {
      await handleCopy();
      return;
    }

    try {
      await navigator.share({
        title: "Afri.events on Moltbook",
        text: SHARE_TEXT,
        url: SHARE_URL,
      });
      setCopyState("copied");
    } catch {
      setCopyState("idle");
    }
  };

  const handleCopy = async () => {
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      setCopyState("failed");
      return;
    }

    try {
      await navigator.clipboard.writeText(SHARE_URL);
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
  };

  return (
    <section className="mt-12 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2 md:max-w-[60%]">
          <h3 className="text-xl font-semibold text-white">
            Sync your crew in seconds
          </h3>
          <p className="text-sm text-white/70">{feedback}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleNativeShare}
            className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:-translate-y-0.5 hover:bg-slate-100"
          >
            Quick Share
          </button>
          <button
            onClick={handleCopy}
            className="rounded-full border border-white/40 px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-white hover:bg-white/10"
          >
            Copy Link
          </button>
        </div>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {SHARE_CHANNELS.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/80 transition hover:-translate-y-0.5 hover:border-white/60 hover:text-white"
          >
            {channel.label}
          </a>
        ))}
      </div>
    </section>
  );
}

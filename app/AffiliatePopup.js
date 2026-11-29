"use client";
import { useEffect, useState } from "react";
import AffiliateAd from "./AffiliateAd";

export default function AffiliatePopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("amarkhata_affiliate_popup_dismissed") === "1") return;
    const timer = window.setTimeout(() => setOpen(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  function dismiss() {
    sessionStorage.setItem("amarkhata_affiliate_popup_dismissed", "1");
    setOpen(false);
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) dismiss(); }} style={{ background: "rgba(0,0,0,.68)" }}>
      <section role="dialog" aria-modal="true" aria-labelledby="affiliate-popup-title" className="relative w-full max-w-md rounded-xl p-5 sm:p-6 shadow-2xl" style={{ color: "var(--ink)", background: "var(--surface)", border: "1px solid var(--line)" }}>
        <button type="button" onClick={dismiss} aria-label="বিজ্ঞাপন বন্ধ করুন" className="absolute right-3 top-3 h-9 w-9 rounded-full text-xl" style={{ background: "var(--paper)", color: "var(--ink)" }}>×</button>
        <h2 id="affiliate-popup-title" className="font-display text-xl mb-4 pr-10">আপনার জন্য বিশেষ অফার</h2>
        <AffiliateAd />
        <button type="button" onClick={dismiss} className="mt-4 w-full rounded-md px-4 py-2.5 text-sm font-semibold" style={{ background: "var(--maroon)", color: "#fff" }}>এখন নয়</button>
      </section>
    </div>
  );
}

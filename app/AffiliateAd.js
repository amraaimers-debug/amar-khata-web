"use client";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { affiliateConfig } from "../lib/affiliate";

export default function AffiliateAd({ compact = false }) {
  const [config, setConfig] = useState(affiliateConfig);

  useEffect(() => {
    let active = true;
    supabase
      .from("site_settings")
      .select("affiliate_url,affiliate_image_url,affiliate_label")
      .eq("id", 1)
      .maybeSingle()
      .then(({ data }) => {
        if (!active || !data) return;
        setConfig({
          url: data.affiliate_url || affiliateConfig.url,
          image: data.affiliate_image_url || affiliateConfig.image,
          label: data.affiliate_label || affiliateConfig.label,
        });
      });
    return () => { active = false; };
  }, []);

  const content = config.image ? (
    <img src={config.image} alt={config.label} className="block w-full h-auto object-contain" style={{ maxHeight: compact ? "10rem" : "50vh" }} />
  ) : (
    <div className={`flex items-center justify-center rounded-md border border-dashed px-4 text-center ${compact ? "min-h-28" : "min-h-40"}`} style={{ borderColor: "var(--gold)", background: "color-mix(in srgb, var(--gold) 10%, var(--surface))" }}>
      <div>
        <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "var(--gold)" }}>ব্যানার ছবির placeholder</div>
        <div className="font-display text-lg">{config.label}</div>
        <div className="text-xs mt-2" style={{ color: "var(--muted)" }}>সেটিংস থেকে ব্যানার ছবি যোগ করুন</div>
      </div>
    </div>
  );
  return (
    <section className="rounded-lg p-4" aria-label="অ্যাফিলিয়েট বিজ্ঞাপন" style={{ border: "1px solid var(--line)", background: "var(--surface)" }}>
      <div className="text-[10px] font-bold uppercase tracking-wide mb-2" style={{ color: "var(--muted)" }}>অ্যাফিলিয়েট বিজ্ঞাপন</div>
      {config.url ? (
        <a href={config.url} target="_blank" rel="sponsored noopener noreferrer" aria-label={`${config.label} — নতুন ট্যাবে খুলুন`} className="block rounded-md overflow-hidden hover:opacity-90 transition-opacity">
          {content}
        </a>
      ) : (
        <div title="অ্যাফিলিয়েট লিংক সেট করা হয়নি">{content}<p className="text-xs mt-2" style={{ color: "var(--muted)" }}>সেটিংস থেকে অ্যাফিলিয়েট লিংক যোগ করুন।</p></div>
      )}
    </section>
  );
}

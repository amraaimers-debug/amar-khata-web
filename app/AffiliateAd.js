import { affiliateConfig } from "../lib/affiliate";

function Creative({ compact = false }) {
  if (affiliateConfig.image) {
    return (
      <img
        src={affiliateConfig.image}
        alt={affiliateConfig.label}
        className="block w-full h-auto object-contain"
        style={{ maxHeight: compact ? "10rem" : "50vh" }}
      />
    );
  }

  return (
    <div className={`flex items-center justify-center rounded-md border border-dashed px-4 text-center ${compact ? "min-h-28" : "min-h-40"}`} style={{ borderColor: "var(--gold)", background: "color-mix(in srgb, var(--gold) 10%, var(--surface))" }}>
      <div>
        <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "var(--gold)" }}>ব্যানার ছবির placeholder</div>
        <div className="font-display text-lg">{affiliateConfig.label}</div>
        <div className="text-xs mt-2" style={{ color: "var(--muted)" }}>NEXT_PUBLIC_AFFILIATE_IMAGE সেট করুন</div>
      </div>
    </div>
  );
}

export default function AffiliateAd({ compact = false }) {
  const content = <Creative compact={compact} />;
  return (
    <section className="rounded-lg p-4" aria-label="অ্যাফিলিয়েট বিজ্ঞাপন" style={{ border: "1px solid var(--line)", background: "var(--surface)" }}>
      <div className="text-[10px] font-bold uppercase tracking-wide mb-2" style={{ color: "var(--muted)" }}>অ্যাফিলিয়েট বিজ্ঞাপন</div>
      {affiliateConfig.url ? (
        <a href={affiliateConfig.url} target="_blank" rel="sponsored noopener noreferrer" aria-label={`${affiliateConfig.label} — নতুন ট্যাবে খুলুন`} className="block rounded-md overflow-hidden hover:opacity-90 transition-opacity">
          {content}
        </a>
      ) : (
        <div title="অ্যাফিলিয়েট লিংক সেট করা হয়নি">{content}<p className="text-xs mt-2" style={{ color: "var(--muted)" }}>ক্লিক লিংক যোগ করতে NEXT_PUBLIC_AFFILIATE_URL সেট করুন।</p></div>
      )}
    </section>
  );
}

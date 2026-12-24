import { Check } from "lucide-react";
import { useT } from "@/lib/i18n";
import { SITE } from "@/lib/site-data";

export type Bilingual = { en: string; zh: string };

/** Practice facts taken from the site itself (address, languages, hours, contact). */
export function practiceFacts(services?: Bilingual): Bilingual[] {
  return [
    {
      en: `Where: ${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} — serving Vancouver families`,
      zh: `地點：溫哥華 ${SITE.address.street}（${SITE.address.city}, ${SITE.address.region}），服務溫哥華的家庭`,
    },
    {
      en: "Languages: English and Mandarin; our staff also speak Cantonese",
      zh: "語言：英文與中文（國語），診所同仁也能以廣東話溝通",
    },
    services ?? {
      en: "Services: children & teens, adults, braces, Invisalign, Phase I early treatment, airway friendly orthodontics, MARPE and retainers",
      zh: "服務：兒童與青少年矯正、成人矯正、Braces 矯正器、Invisalign 隱形牙套、Phase I 兒童早期矯正、呼吸道友善矯正、MARPE 與維持器",
    },
    {
      en: "Hours: Tuesday – Saturday, 10:00 am – 6:00 pm; closed Sunday and Monday",
      zh: "看診時間：週二至週六 上午 10:00 – 下午 6:00；週日、週一休診",
    },
    {
      en: `Contact: ${SITE.phone} · ${SITE.email} — free first consultation, no referral needed`,
      zh: `聯絡：${SITE.phone} · ${SITE.email}，第一次諮詢免費，不需轉診`,
    },
  ];
}

/** "Key facts" list in the same check-list style used on the service pages. */
export function KeyFacts({ items, className = "" }: { items: Bilingual[]; className?: string }) {
  const { t, lang } = useT();
  return (
    <div className={className}>
      <div className="text-primary text-[11px] uppercase tracking-[0.3em] mb-4">
        {t("Key facts", "重點資訊")}
      </div>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li key={item.en} className="flex items-start gap-3 text-foreground/85">
            <Check className="size-4 text-primary mt-1.5 shrink-0" />
            <span className="leading-relaxed">{lang === "zh" ? item.zh : item.en}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

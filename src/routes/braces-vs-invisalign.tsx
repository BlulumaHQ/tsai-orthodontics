import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { KeyFacts, practiceFacts, type Bilingual } from "@/components/site/KeyFacts";
import { useT } from "@/lib/i18n";
import { SITE } from "@/lib/site-data";
import textureClinic from "@/assets/clinic-patient-consult.webp.asset.json";
import { localizeMeta, matchLang, ZH_META } from "@/lib/locale";

// Monthly patient question, December 2026: "Braces vs Invisalign: which is right for me?"

const FACTS: Bilingual[] = [
  {
    en: "Both braces and Invisalign are planned and monitored by specialist orthodontist Dr. Andrew Tsai",
    zh: "Braces 矯正器與 Invisalign 隱形牙套，都由齒顎矯正專科醫生 Dr. Andrew Tsai 規劃並追蹤",
  },
  {
    en: "Braces: bonded in a single comfortable visit (no needles, no drilling), then short periodic adjustments",
    zh: "矯正器：單次舒適的看診就能黏著完成（不打針、不鑽牙），之後做簡短的定期調整",
  },
  {
    en: "Invisalign: clear, removable aligners, usually a new set each week, worn around 22 hours a day",
    zh: "Invisalign：透明、可拆卸的牙套，通常一週換一副，每天約配戴 22 小時",
  },
  {
    en: "Visits: most patients are seen every six to eight weeks; aligner patients often have longer intervals",
    zh: "回診：大多數病患約每六到八週回診一次，隱形牙套病患的間隔通常較長",
  },
];

const BRACES_FIT: Bilingual[] = [
  { en: "Crowding or spacing that needs substantial correction", zh: "需要大幅矯正的擁擠或縫隙" },
  { en: "Overbite, underbite, or crossbite", zh: "深咬、戽斗（下顎前突）或錯咬" },
  { en: "Teeth that are rotated or badly out of position", zh: "嚴重旋轉或位置偏差的牙齒" },
  { en: "Complex cases where predictability matters most", zh: "最看重可預期性的複雜病例" },
  {
    en: "Younger patients for whom remembering to wear aligners is a gamble",
    zh: "難以乖乖配戴隱形牙套的年輕病患",
  },
];

const INVISALIGN_FIT: Bilingual[] = [
  {
    en: "You want treatment that is nearly invisible at work and in social settings",
    zh: "希望在職場與社交場合都幾乎看不出正在矯正",
  },
  {
    en: "You prefer to remove your aligners to eat what you like and clean your teeth normally",
    zh: "希望能取下牙套，想吃什麼都行，也能正常清潔牙齒",
  },
  { en: "You would rather avoid brackets and wires against your cheeks and gums", zh: "不想要托槽或鋼線刺激臉頰與牙齦" },
  {
    en: "You are ready to wear them as directed, because aligners only work when they are in your mouth",
    zh: "願意按指示配戴，因為隱形牙套只有戴在嘴裡時才有用",
  },
];

const FAQS: { q: Bilingual; a: Bilingual }[] = [
  {
    q: { en: "Is Invisalign as effective as braces?", zh: "Invisalign 隱形牙套和矯正器一樣有效嗎？" },
    a: {
      en: "For many cases, yes: clear aligners handle many bites beautifully. Some complex cases are handled less reliably by aligners than by braces, and Dr. Tsai will tell you honestly which group your case falls into before you decide.",
      zh: "在許多病例裡，是的：隱形牙套能把許多咬合處理得很漂亮。但有些複雜病例，隱形牙套的可靠度不如矯正器；在你做決定之前，Dr. Tsai 會誠實告訴你屬於哪一類。",
    },
  },
  {
    q: { en: "Can teenagers get Invisalign instead of braces?", zh: "青少年可以用 Invisalign 取代矯正器嗎？" },
    a: {
      en: "Yes. At Tsai Orthodontics, Invisalign is offered to teens as well as adults, and every case is planned by a specialist orthodontist. For younger patients who may forget to wear their aligners, braces are often the more dependable choice.",
      zh: "可以。在 Tsai Orthodontics，Invisalign 同時提供給青少年與成人，每個病例都由齒顎矯正專科醫生規劃。對於可能忘記配戴牙套的年輕病患，矯正器往往是更可靠的選擇。",
    },
  },
  {
    q: { en: "How often will I need appointments with braces or Invisalign?", zh: "戴矯正器或 Invisalign，多久要回診一次？" },
    a: {
      en: "Most patients are seen every six to eight weeks. Aligner patients often have longer intervals between visits, and we check in periodically to confirm your teeth are tracking to plan.",
      zh: "大多數病患約每六到八週回診一次。隱形牙套病患的回診間隔通常較長，我們會定期確認牙齒是否按計畫移動。",
    },
  },
  {
    q: { en: "How much do braces or Invisalign cost?", zh: "矯正器或 Invisalign 的費用是多少？" },
    a: {
      en: "Every case is different, so we don't quote a set price without seeing your teeth. The fee depends on how complex your bite is, how long treatment is expected to take, and whether additional appliances are needed. You receive clear, written fees at your free initial consultation, with no pressure to decide on the spot.",
      zh: "每個病例都不同，所以在看過你的牙齒之前，我們不提供固定報價。費用會依咬合的複雜程度、預計的療程長短，以及是否需要搭配其他矯正裝置而定。你會在免費初診諮詢時拿到清楚、書面的費用說明，也無需當下做決定。",
    },
  },
  {
    q: { en: "Do I need a referral to ask about braces or Invisalign?", zh: "想詢問矯正器或 Invisalign，需要轉診嗎？" },
    a: {
      en: "No referral is required. You can book a complimentary consultation directly at our Main Street practice, Tuesday to Saturday from 10 am to 6 pm, in English or Mandarin; our staff also speak Cantonese.",
      zh: "不需要轉診。你可以直接預約我們 Main Street 診所的免費諮詢，看診時間為週二至週六上午 10 點至下午 6 點，可用英文或中文（國語），診所同仁也能以廣東話溝通。",
    },
  },
];

const SERVICE_LINKS: { slug: string; en: string; zh: string }[] = [
  { slug: "braces-and-fixed-appliances", en: "Braces in Vancouver", zh: "牙齒矯正器 Braces" },
  { slug: "invisalign", en: "Invisalign & clear aligners", zh: "Invisalign 隱形牙套" },
  { slug: "adults", en: "Adult orthodontics", zh: "成人矯正" },
  { slug: "children-and-teens", en: "Children & teens", zh: "兒童與青少年矯正" },
  { slug: "retainers", en: "Retainers after treatment", zh: "矯正後的維持器" },
];

export const Route = createFileRoute("/braces-vs-invisalign")({
  head: ({ match }) => {
    const zh = matchLang(match) === "zh";
    return {
      meta: localizeMeta(
        [
          { title: "Braces vs Invisalign in Vancouver — Tsai Orthodontics" },
          {
            name: "description",
            content:
              "Braces or Invisalign? Vancouver specialist orthodontist Dr. Andrew Tsai explains which suits your bite. English & Mandarin. Free consultation.",
          },
          { property: "og:title", content: "Braces vs Invisalign in Vancouver — Tsai Orthodontics" },
          {
            property: "og:description",
            content:
              "Braces or Invisalign? Vancouver specialist orthodontist Dr. Andrew Tsai explains which suits your bite. English & Mandarin. Free consultation.",
          },
          { property: "og:type", content: "article" },
        ],
        matchLang(match),
        ZH_META["/braces-vs-invisalign"],
      ),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: zh ? f.q.zh : f.q.en,
              acceptedAnswer: { "@type": "Answer", text: zh ? f.a.zh : f.a.en },
            })),
          }),
        },
      ],
    };
  },
  component: BracesVsInvisalignPage,
});

function CheckList({ items }: { items: Bilingual[] }) {
  const { lang } = useT();
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item.en} className="flex items-start gap-3 text-foreground/85">
          <Check className="size-4 text-primary mt-1.5 shrink-0" />
          <span className="leading-relaxed">{lang === "zh" ? item.zh : item.en}</span>
        </li>
      ))}
    </ul>
  );
}

function BracesVsInvisalignPage() {
  const { t, lang } = useT();
  const pick = (b: Bilingual) => (lang === "zh" ? b.zh : b.en);
  return (
    <>
      <PageHero
        textureSrc={textureClinic.url}
        eyebrow={t("Patient Question", "病患常見問題")}
        title={t(
          "Braces vs Invisalign in Vancouver: which is right for me?",
          "溫哥華牙齒矯正：Braces 矯正器和 Invisalign 隱形牙套，哪個適合我？",
        )}
        intro={t(
          "It depends on your bite, not on what's trendy. At Tsai Orthodontics on Main Street in Vancouver, specialist orthodontist Dr. Andrew Tsai treats many cases beautifully with either braces or Invisalign, and recommends braces when a bite is complex or teeth need to be rotated or moved in ways aligners struggle with. Your free first consultation, in English or Mandarin (our staff also speak Cantonese), ends with a clear recommendation and the reason for it.",
          "答案取決於你的咬合，而不是哪個比較流行。在溫哥華 Main Street 的 Tsai Orthodontics，齒顎矯正專科醫生 Dr. Andrew Tsai 能用矯正器或 Invisalign 把許多病例處理得很漂亮；當咬合複雜，或牙齒需要旋轉、需要以隱形牙套較難達成的方式移動時，則會建議矯正器。免費初診諮詢可用英文或中文（國語）進行（診所同仁也能以廣東話溝通），結束時你會得到清楚的建議與原因。",
        )}
      >
        <KeyFacts items={[...FACTS, ...practiceFacts()]} className="mt-10 max-w-2xl" />
      </PageHero>

      <section className="px-6 lg:px-10 py-12 lg:py-20">
        <div className="max-w-2xl mx-auto space-y-8">
          <h2 className="font-serif text-2xl md:text-3xl leading-snug text-balance pt-4">
            {t("When braces are usually the better choice", "什麼情況下，矯正器通常是更好的選擇")}
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty">
            {t(
              "Braces are bonded to your teeth throughout treatment, so they deliver steady, predictable force exactly where it's needed. When the jaws themselves are part of the problem, we may add functional appliances or expanders, particularly in patients who are still growing. Braces are often the right choice for:",
              "矯正器在整個療程中都黏著在牙齒上，能在需要的位置施加穩定、可預期的力量。當問題出在顎骨本身時，我們可能會加上功能性裝置或擴張器，尤其是在仍處於發育期的病患身上。在以下情況，矯正器往往是對的選擇：",
            )}
          </p>
          <CheckList items={BRACES_FIT} />

          <h2 className="font-serif text-2xl md:text-3xl leading-snug text-balance pt-4">
            {t("When Invisalign is often a good fit", "什麼情況下，Invisalign 往往很適合")}
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty">
            {t(
              "Invisalign uses a series of custom clear aligners, planned from a digital scan, and you can often preview your projected result at the consultation. It tends to suit adults and teens when:",
              "Invisalign 使用一系列客製化的透明牙套，從數位口掃開始規劃，你往往在諮詢時就能預覽預計的結果。對成人與青少年來說，在以下情況通常很適合：",
            )}
          </p>
          <CheckList items={INVISALIGN_FIT} />

          <h2 className="font-serif text-2xl md:text-3xl leading-snug text-balance pt-4">
            {t("How Dr. Tsai decides with you", "Dr. Tsai 如何與你一起決定")}
          </h2>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty">
            {t(
              "Some bites are handled beautifully either way, and then it comes down to your preference. Others genuinely call for one approach, and we'll tell you which and why rather than letting you choose blind. Unlike a mail-order kit, treatment here is planned and supervised from start to finish by an orthodontist who has examined your bite, roots and gums.",
              "有些咬合用兩種方式都能處理得很漂亮，那就看你的偏好；有些則確實只適合其中一種，我們會告訴你是哪一種、以及為什麼，而不是讓你盲選。跟郵購牙套組不同，你在這裡的療程，是由檢查過你咬合、牙根與牙齦的齒顎矯正專科醫師，從頭到尾規劃並監督。",
            )}
          </p>
          <p className="text-lg md:text-xl leading-relaxed text-foreground/85 text-pretty">
            {t(
              "Whichever you choose, treatment ends with custom retainers and follow-up visits, because teeth tend to drift back toward where they started.",
              "無論選擇哪一種，療程最後都會有客製化的維持器與後續回診，因為牙齒有慢慢移回原位的傾向。",
            )}
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {SERVICE_LINKS.map((l) => (
              <Link
                key={l.slug}
                to="/services/$slug"
                params={{ slug: l.slug }}
                className="text-primary border-b border-primary/40 hover:border-primary transition-colors"
              >
                {pick(l)} →
              </Link>
            ))}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 lg:px-10 py-20 lg:py-28 bg-secondary/35">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-primary text-[11px] uppercase tracking-[0.3em] mb-6 font-sans font-normal">
            {t("Braces vs Invisalign FAQ", "矯正器與隱形牙套常見問題")}
          </h2>
          <div className="divide-y divide-foreground/10 border-y border-foreground/10">
            {FAQS.map((f, idx) => (
              <details key={f.q.en} open={idx === 0} className="group py-6 lg:py-7">
                <summary className="cursor-pointer list-none flex items-start justify-between gap-6">
                  <span className="font-serif text-xl md:text-2xl leading-snug text-balance">{pick(f.q)}</span>
                  <span className="text-primary text-2xl leading-none mt-1 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-foreground/75 leading-relaxed max-w-3xl">{pick(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-serif text-2xl md:text-3xl leading-snug text-balance mb-8">
            {t(
              "Not sure which suits your bite? Ask at a free consultation.",
              "不確定哪一種適合你的咬合？歡迎在免費諮詢時直接問我們。",
            )}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/contact"
              className="px-8 py-4 rounded-full bg-foreground text-background text-xs uppercase tracking-[0.2em] hover:bg-primary transition-colors inline-flex items-center justify-center gap-2"
            >
              {t("Book a Consultation", "預約諮詢")} <ArrowRight className="size-4" />
            </Link>
            <a
              href={SITE.phoneHref}
              className="px-8 py-4 rounded-full border border-foreground/30 text-foreground text-xs uppercase tracking-[0.2em] hover:border-primary hover:text-primary transition-colors text-center"
            >
              {t(`Call ${SITE.phone}`, `電話 ${SITE.phone}`)}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

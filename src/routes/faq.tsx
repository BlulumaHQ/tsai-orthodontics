import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { FAQ_GROUPS, ALL_FAQS } from "@/lib/faq-data";
import { useT } from "@/lib/i18n";
import textureFaq from "@/assets/clinic-reception.webp.asset.json";
import { localizeMeta, matchLang, ZH_META } from "@/lib/locale";

export const Route = createFileRoute("/faq")({
  head: ({ match }) => ({
    meta: localizeMeta([
      { title: "Orthodontist FAQ, Vancouver | Tsai Orthodontics" },
      {
        name: "description",
        content:
          "Orthodontist FAQ, Vancouver: Mandarin and Cantonese care, first visits for kids, braces, Invisalign, MARPE, insurance and retainers at Tsai Orthodontics.",
      },
      { property: "og:title", content: "Frequently Asked Questions" },
      {
        property: "og:description",
        content: "Clear answers to common orthodontic questions, from Tsai Orthodontics.",
      },
    ], matchLang(match), ZH_META["/faq"]),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: ALL_FAQS.map((f) => {
            const zh = matchLang(match) === "zh";
            return {
              "@type": "Question",
              name: zh ? (f.qZh ?? f.q) : f.q,
              acceptedAnswer: { "@type": "Answer", text: zh ? (f.aZh ?? f.a) : f.a },
            };
          }),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const { t, lang } = useT();
  return (
    <>
      <PageHero
        textureSrc={textureFaq.url}
        eyebrow={t("Frequently Asked", "常見問題")}
        title={t(
          "The questions most families ask.",
          "病患與家屬最常詢問的問題。",
        )}
        intro={t(
          "If yours isn't here, please reach out — we are always happy to talk it through.",
          "若這裡沒有您的問題，歡迎直接聯絡我們，我們很樂意進一步說明。",
        )}
      />


      <section className="px-6 lg:px-10 pb-32">
        <div className="max-w-3xl mx-auto space-y-20">
          {FAQ_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="font-serif text-3xl md:text-4xl mb-8">
                {lang === "zh" ? group.titleZh : group.title}
              </h2>
              <div>
                {group.items.map((item, idx) => (
                  <details
                    key={item.q}
                    open={idx === 0}
                    className="group border-t border-foreground/10 last:border-b py-6"
                  >
                    <summary className="flex justify-between gap-6 cursor-pointer font-serif text-lg md:text-xl leading-snug list-none">
                      <span>{lang === "zh" ? item.qZh : item.q}</span>
                      <span className="text-primary transition-transform group-open:rotate-45 text-2xl leading-none flex-none">
                        +
                      </span>
                    </summary>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                      {lang === "zh" ? item.aZh : item.a}
                    </p>
                    {item.links && (
                      <p className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm">
                        {item.links.map((l) => (
                          <Link
                            key={l.slug}
                            to="/services/$slug"
                            params={{ slug: l.slug }}
                            className="text-primary border-b border-primary/40 hover:border-primary transition-colors"
                          >
                            {lang === "zh" ? l.zh : l.en} →
                          </Link>
                        ))}
                      </p>
                    )}
                  </details>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

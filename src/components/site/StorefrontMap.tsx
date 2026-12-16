import { SITE } from "@/lib/site-data";
import { useT } from "@/lib/i18n";

/**
 * Storefront photo beside the Google map, so patients recognise the orange sign on arrival.
 * The photo frame keeps the photo's own aspect ratio, so the full "TSAI ORTHODONTICS" sign is
 * never cropped; on desktop the map stretches to the photo's height.
 */
export function StorefrontMap({
  photo,
  alt,
  mapHeight = 460,
  ratio = "4 / 3",
}: {
  photo: string;
  alt: string;
  mapHeight?: number;
  /** The photo's width / height, e.g. "1521 / 853" */
  ratio?: string;
}) {
  const { t } = useT();
  const mapQuery = encodeURIComponent(
    `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postal}`,
  );
  const [w, h] = ratio.split("/").map((n) => Number(n.trim()));
  const wide = w / h > 1.4;
  return (
    <div className="grid lg:grid-cols-12 gap-4 lg:gap-6">
      <figure
        className={`${wide ? "lg:col-span-7" : "lg:col-span-5"} relative rounded-3xl overflow-hidden border border-foreground/5 bg-secondary/30`}
        style={{ aspectRatio: ratio }}
      >
        <img
          src={photo}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <figcaption className="absolute left-4 bottom-4 right-4 sm:right-auto rounded-full bg-background/92 backdrop-blur px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-foreground/85">
          {t("Look for the orange sign", "認明橘色招牌")}
        </figcaption>
      </figure>
      <div
        className={`${wide ? "lg:col-span-5" : "lg:col-span-7"} relative rounded-3xl overflow-hidden border border-foreground/5`}
      >
        <iframe
          title="Tsai Orthodontics location"
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          width="100%"
          height={mapHeight}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full lg:absolute lg:inset-0 lg:h-full"
        />
      </div>
    </div>
  );
}

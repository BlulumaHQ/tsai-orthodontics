import { SITE } from "@/lib/site-data";
import { useT } from "@/lib/i18n";

/** Storefront photo beside the Google map, so patients recognise the orange sign on arrival. */
export function StorefrontMap({
  photo,
  alt,
  mapHeight = 460,
  position = "center",
}: {
  photo: string;
  alt: string;
  mapHeight?: number;
  /** CSS object-position, so the "TSAI" side of the sign stays in frame */
  position?: string;
}) {
  const { t } = useT();
  const mapQuery = encodeURIComponent(
    `${SITE.address.street}, ${SITE.address.city}, ${SITE.address.region} ${SITE.address.postal}`,
  );
  return (
    <div className="grid lg:grid-cols-12 gap-4 lg:gap-6">
      <figure className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-foreground/5 bg-secondary/30 aspect-[4/3] lg:aspect-auto lg:min-h-full">
        <img
          src={photo}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: position }}
        />
        <figcaption className="absolute left-4 bottom-4 right-4 sm:right-auto rounded-full bg-background/92 backdrop-blur px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-foreground/85">
          {t("Look for the orange sign", "認明橘色招牌")}
        </figcaption>
      </figure>
      <div className="lg:col-span-7 rounded-3xl overflow-hidden border border-foreground/5">
        <iframe
          title="Tsai Orthodontics location"
          src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
          width="100%"
          height={mapHeight}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full"
        />
      </div>
    </div>
  );
}

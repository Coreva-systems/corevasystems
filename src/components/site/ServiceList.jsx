"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { translator } from "@/lib/translator";
import { SERVICES, offerId } from "@/content/offers";
import LinkPending from "@/components/site/LinkPending";

// The services, next to a real project that uses the one being pointed at.
// Phones get the list alone and never download the pictures.
export default function ServiceList({ lang }) {
  const L = translator(lang);
  const [active, setActive] = useState(0);

  return (
    <section className="band-ink">
      <div className="wrap section services">
        <div>
          <h2 className="h2">{L("Lo que hacemos", "What we do")}</h2>
          <ul className="service-list">
            {SERVICES.map((service, i) => (
              <li key={offerId(service)}>
                <Link
                  href={`/${lang}/services#${offerId(service)}`}
                  className={i === active ? "is-active" : undefined}
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                >
                  <strong>{L(...service.title)}</strong>
                  <span>{L(...service.summary)}</span>
                  <LinkPending />
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="service-view">
          {SERVICES.map((service, i) => {
            const { src, from, phone } = service.picture;
            return (
              <figure
                key={offerId(service)}
                className={i === active ? "is-active" : undefined}
              >
                <div className={phone ? "service-phone" : "service-screen"}>
                  <Image
                    src={src}
                    alt=""
                    fill
                    sizes={phone ? "300px" : "(max-width: 1296px) 52vw, 640px"}
                  />
                </div>
                <figcaption>{from}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}

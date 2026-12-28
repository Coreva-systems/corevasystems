import Image from "next/image";
import DemoVideo from "@/components/site/DemoVideo";

// A project on a screen, with its phone version in front when there is one.
// Used the same way for every project; one without pictures shows its name.
export default function Screen({ lang, project, large = false }) {
  const { name, screen, phone, video, color } = project;
  const sizes = large
    ? "(max-width: 1200px) 92vw, 1100px"
    : "(max-width: 860px) 84vw, 560px";

  return (
    <div
      className={large ? "screen screen-large" : "screen"}
      style={{ background: color }}
    >
      {screen ? (
        <div className={phone ? "devices has-phone" : "devices"}>
          <div className="device device-wide">
            {large && video ? (
              <DemoVideo lang={lang} video={video} label={screen.alt[lang]} />
            ) : (
              <Image
                src={screen.src}
                alt={screen.alt[lang]}
                width={screen.width}
                height={screen.height}
                sizes={sizes}
                priority={large}
              />
            )}
          </div>
          {phone && (
            <div className="device device-phone">
              <Image
                src={phone.src}
                alt={large ? phone.alt[lang] : ""}
                width={phone.width}
                height={phone.height}
                sizes={large ? "(max-width: 860px) 24vw, 240px" : "130px"}
              />
            </div>
          )}
        </div>
      ) : (
        <p aria-hidden="true" className="screen-name">
          {name}
        </p>
      )}
    </div>
  );
}

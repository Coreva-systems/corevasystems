import Image from "next/image";
import Link from "next/link";
import LinkPending from "@/components/site/LinkPending";
import { translator } from "@/lib/translator";

// The little sign that says each shop can be opened.
function Sign({ children }) {
  return (
    <span aria-hidden="true" className="shop-sign">
      {children}
      <LinkPending />
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M9 5l7 7-7 7" />
      </svg>
    </span>
  );
}

// Chips and a drink, until Takiros has its own pictures.
function SnackWindow() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 110 100"
      style={{ display: "block", width: "100%", background: "#FFF3C4" }}
    >
      <path d="M18 26H56L60 88H14Z" fill="#FF5B3E" />
      <path
        d="M16 26L22 18L28 26L34 18L40 26L46 18L52 26L58 26V32H16Z"
        fill="#16142E"
      />
      <path d="M26 70L37 44L48 70Z" fill="#FFC02E" />
      <path
        d="M86 14L80 36"
        stroke="#16142E"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M66 36H98L93 88H71Z" fill="#2FA88D" />
      <rect x="63" y="32" width="38" height="8" rx="3" fill="#16142E" />
      <circle cx="82" cy="62" r="8" fill="#FFF3C4" />
      <path d="M0 88H110V100H0Z" fill="#8E1F47" />
    </svg>
  );
}

export default function Street({ lang }) {
  const L = translator(lang);

  return (
    <div
      data-street
      style={{
        minWidth: "1320px",
        padding: "0 clamp(20px, 4vw, 56px)",
        display: "flex",
        alignItems: "flex-end",
      }}
    >
      <Link
        href={`/${lang}/projects/cheros`}
        aria-label={L(
          "Cheros POS, ver el proyecto",
          "Cheros POS, see the project"
        )}
        style={{
          flex: "1.2 1 0",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          color: "#151515",
        }}
      >
        <span
          style={{
            background: "#FFC02E",
            borderRadius: "22px 22px 0 0",
            padding: "28px 20px 0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <span
            style={{
              fontSize: "29px",
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Cheros POS
          </span>
          <Sign>{L("Entrar", "Step in")}</Sign>
          <span
            style={{ display: "flex", alignItems: "flex-end", gap: "16px" }}
          >
            <span
              style={{
                flex: 1,
                minWidth: 0,
                marginBottom: "30px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  height: "26px",
                  margin: "0 -5px",
                  background:
                    "repeating-linear-gradient(90deg, #151515 0 16px, #FFF8EA 16px 32px)",
                  borderRadius: "0 0 8px 8px",
                }}
              />
              <Image
                src="/images/projects/cheros.webp"
                width={1200}
                height={750}
                alt={L(
                  "Los personajes de Cheros POS detrás de su nombre",
                  "The Cheros POS characters behind the name"
                )}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: 1.3,
                  objectFit: "contain",
                  objectPosition: "50% 50%",
                  background: "#FFC02E",
                }}
                sizes="170px"
              />
            </span>
            <span
              aria-hidden="true"
              style={{
                flex: "none",
                width: "52px",
                height: "200px",
                background: "#FFE7A3",
                display: "flex",
              }}
            >
              <span
                className="leafR"
                style={{
                  flex: 1,
                  background: "#151515",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  padding: "0 7px",
                  boxSizing: "border-box",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#FFC02E",
                  }}
                />
              </span>
            </span>
          </span>
        </span>
      </Link>
      <Link
        href={`/${lang}/academy`}
        aria-label={L(
          "Tagi Academy, ver el proyecto",
          "Tagi Academy, see the project"
        )}
        style={{
          flex: "1 1 0",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          color: "#0D0D0D",
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 240 70"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "70px" }}
        >
          <path d="M0 70V52H60L120 4L180 52H240V70Z" fill="#FF5B3E" />
          <circle cx="120" cy="42" r="13" fill="#FFFFFF" />
          <path
            d="M120 34V42L126 46"
            fill="none"
            stroke="#0D0D0D"
            strokeWidth="3"
          />
        </svg>
        <span
          style={{
            background: "#FF5B3E",
            padding: "28px 20px 0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <span
            style={{
              fontSize: "29px",
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Tagi Academy
          </span>
          <Sign>{L("Entrar", "Step in")}</Sign>
          <span
            style={{ display: "flex", alignItems: "flex-end", gap: "16px" }}
          >
            <span
              style={{
                flex: 1,
                minWidth: 0,
                marginBottom: "30px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  height: "26px",
                  margin: "0 -5px",
                  background:
                    "repeating-linear-gradient(90deg, #0D0D0D 0 16px, #FFFFFF 16px 32px)",
                  borderRadius: "0 0 8px 8px",
                }}
              />
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: "100%",
                  aspectRatio: 1.15,
                  background: "#FFFFFF",
                }}
              >
                <svg
                  style={{ width: "84%", height: "auto" }}
                  viewBox="-228 -262 456 380"
                  aria-hidden="true"
                >
                  <path
                    d="M-192 -90L-186 -240Q-182 -258 -166 -247L-56 -170ZM192 -90L186 -240Q182 -258 166 -247L56 -170Z"
                    fill="#A3A3A3"
                  />
                  <path
                    d="M-164 -140L-161 -208L-106 -168ZM164 -140L161 -208L106 -168Z"
                    fill="#D8D8D8"
                  />
                  <path
                    d="M-150 -160L-146 -186L-126 -170M150 -160L146 -186L126 -170"
                    fill="none"
                    stroke="#6E6E6E"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="-204"
                    y="-182"
                    width="408"
                    height="288"
                    rx="92"
                    fill="#858585"
                  />
                  <rect
                    x="-204"
                    y="-182"
                    width="408"
                    height="272"
                    rx="92"
                    fill="#A3A3A3"
                  />
                  <path
                    d="M-200 -46H-166M-200 -14H-172M200 -46H166M200 -14H172M-46 -92L-34 -124M-9 -88L7 -126M32 -92L44 -124"
                    fill="none"
                    stroke="#5E5E5E"
                    strokeWidth="16"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect
                    x="-94"
                    y="4"
                    width="188"
                    height="98"
                    rx="47"
                    fill="#fff"
                  />
                  <path
                    d="M-136 48H-216M-132 70H-212M136 48H216M132 70H212"
                    fill="none"
                    stroke="#0D0D0D"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <g transform="translate(-86 -26)">
                    <g>
                      <circle r="47" fill="#fff" />
                      <g>
                        <circle cx="9" cy="-10" r="39" fill="#2FA866" />
                        <circle cx="9" cy="-3" r="31" fill="#6FE3A0" />
                        <ellipse
                          cx="9"
                          cy="-10"
                          rx="21"
                          ry="29"
                          fill="#0D0D0D"
                        />
                        <circle cx="20" cy="-24" r="11" fill="#fff" />
                        <circle cx="-1" cy="4" r="5" fill="#fff" />
                      </g>
                    </g>
                  </g>
                  <g transform="translate(86 -26)">
                    <g>
                      <circle r="47" fill="#fff" />
                      <g>
                        <circle cx="9" cy="-10" r="39" fill="#2FA866" />
                        <circle cx="9" cy="-3" r="31" fill="#6FE3A0" />
                        <ellipse
                          cx="9"
                          cy="-10"
                          rx="21"
                          ry="29"
                          fill="#0D0D0D"
                        />
                        <g transform="translate(21 -23)">
                          <path
                            d="M0 -21C3 -6 6 -3 21 0C6 3 3 6 0 21C-3 6 -6 3 -21 0C-6 -3 -3 -6 0 -21Z"
                            fill="#fff"
                          />
                        </g>
                        <circle cx="-2" cy="5" r="6" fill="#fff" />
                      </g>
                    </g>
                  </g>
                  <path
                    d="M-21 15H21Q25 15 25 20V24L10 40Q0 46 -10 40L-25 24V20Q-25 15 -21 15Z"
                    fill="#FF5B3E"
                  />
                  <circle cy="25" r="4.5" fill="#8E2A18" />
                  <path
                    d="M-18 78L22 60"
                    fill="none"
                    stroke="#0D0D0D"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <g transform="translate(0 -196)">
                    <path d="M-62 0V34Q0 62 62 34V0Z" fill="#2B2B2B" />
                    <path
                      d="M0 -46L124 -6L0 34L-124 -6Z"
                      fill="#0D0D0D"
                      stroke="#0D0D0D"
                      strokeWidth="12"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M-112 -10L0 -46L112 -10"
                      fill="none"
                      stroke="#555555"
                      strokeWidth="5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <g transform="translate(4 -8)">
                      <path
                        d="M0 0L92 10"
                        fill="none"
                        stroke="#E8E8E8"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <g transform="translate(92 10)">
                        <g>
                          <path
                            d="M0 0V40"
                            fill="none"
                            stroke="#E8E8E8"
                            strokeWidth="8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M-13 32H13L30 52V92Q30 100 22 100H-22Q-30 100 -30 92V52Z"
                            fill="#FF5B3E"
                            stroke="#fff"
                            strokeWidth="5"
                          />
                          <path
                            d="M-9 62L-18 71L-9 80M9 62L18 71L9 80M3 60L-3 82"
                            fill="none"
                            stroke="#fff"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </g>
                      </g>
                    </g>
                  </g>
                </svg>
              </span>
            </span>
            <span
              aria-hidden="true"
              style={{
                flex: "none",
                width: "52px",
                height: "190px",
                background: "#FFE7A3",
                display: "flex",
              }}
            >
              <span
                className="leafR"
                style={{
                  flex: 1,
                  background: "#0D0D0D",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  padding: "0 7px",
                  boxSizing: "border-box",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#FF5B3E",
                  }}
                />
              </span>
            </span>
          </span>
        </span>
      </Link>
      <Link
        href={`/${lang}/projects/cuidacloud#demos`}
        aria-label={L("CuidaCloud, ver la demo", "CuidaCloud, see the demo")}
        style={{
          flex: "1 1 0",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          color: "#FFFFFF",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            height: "44px",
            width: "46%",
            margin: "0 auto",
            background: "#1F6FB2",
            display: "grid",
            placeItems: "center",
          }}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 26 26"
            style={{ marginTop: "14px" }}
          >
            <path d="M10 2h6v8h8v6h-8v8h-6v-8H2v-6h8z" fill="#FFFFFF" />
          </svg>
        </span>
        <span
          style={{
            background: "#1F6FB2",
            padding: "28px 20px 0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <span
            style={{
              fontSize: "29px",
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            CuidaCloud
          </span>
          <Sign>{L("Ver la demo", "See the demo")}</Sign>
          <span
            style={{ display: "flex", alignItems: "flex-end", gap: "16px" }}
          >
            <span
              style={{
                flex: 1,
                minWidth: 0,
                marginBottom: "30px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  height: "26px",
                  margin: "0 -5px",
                  background:
                    "repeating-linear-gradient(90deg, #8FC1EA 0 16px, #FFFFFF 16px 32px)",
                  borderRadius: "0 0 8px 8px",
                }}
              />
              <span
                style={{
                  display: "grid",
                  placeItems: "center",
                  width: "100%",
                  aspectRatio: 1,
                  background: "#E8F3FC",
                }}
              >
                <svg
                  viewBox="0 0 200 170"
                  style={{ width: "88%", height: "auto" }}
                  role="img"
                  aria-label={L(
                    "Nubi saludando",
                    "Nubi, the CuidaCloud mascot, waving"
                  )}
                >
                  <path
                    d="M164 100 Q182 88 183 68"
                    fill="none"
                    stroke="#1F6FB2"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <circle
                    cx="183"
                    cy="62"
                    r="8"
                    fill="#FFFFFF"
                    stroke="#1F6FB2"
                    strokeWidth="5"
                  />
                  <path
                    d="M172 44 Q180 38 190 44"
                    fill="none"
                    stroke="#8FC1EA"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path
                    d="M52 138 C24 138 18 100 44 92 C40 62 74 46 96 60 C106 34 152 34 162 66 C190 64 196 110 170 120 C172 134 162 138 150 138 Z"
                    fill="#FFFFFF"
                    stroke="#1F6FB2"
                    strokeWidth="7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M82 92 Q88 85 94 92"
                    fill="none"
                    stroke="#14304A"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M116 92 Q122 85 128 92"
                    fill="none"
                    stroke="#14304A"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  <circle cx="76" cy="104" r="7" fill="#F6B9AE" />
                  <circle cx="134" cy="104" r="7" fill="#F6B9AE" />
                  <path d="M93 104 Q105 120 117 104 Z" fill="#14304A" />
                  <path
                    d="M99 111 Q105 115 111 111"
                    fill="none"
                    stroke="#E8604C"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
            <span
              aria-hidden="true"
              style={{
                flex: "none",
                width: "52px",
                height: "190px",
                background: "#FFE7A3",
                display: "flex",
              }}
            >
              <span
                className="leafR"
                style={{
                  flex: 1,
                  background: "#14304A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  padding: "0 7px",
                  boxSizing: "border-box",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#FFFFFF",
                  }}
                />
              </span>
            </span>
          </span>
        </span>
      </Link>
      <Link
        href={`/${lang}/projects#takiros`}
        aria-label={L("Takiros, ver el proyecto", "Takiros, see the project")}
        style={{
          flex: "1.1 1 0",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          color: "#16142E",
        }}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 400 64"
          preserveAspectRatio="none"
          style={{ display: "block", width: "100%", height: "60px" }}
        >
          <path d="M0 64 L40 8 H360 L400 64 Z" fill="#8E1F47" />
          <path d="M12 47 H388 M24 30 H376" stroke="#6E1636" strokeWidth="3" />
        </svg>
        <span
          style={{
            background: "#E8557F",
            padding: "28px 20px 0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <span
            style={{
              fontSize: "29px",
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Takiros
          </span>
          <Sign>{L("Entrar", "Step in")}</Sign>
          <span
            style={{ display: "flex", alignItems: "flex-end", gap: "16px" }}
          >
            <span
              aria-hidden="true"
              style={{
                flex: "none",
                width: "52px",
                height: "206px",
                background: "#FFE7A3",
                display: "flex",
              }}
            >
              <span
                className="leafL"
                style={{
                  flex: 1,
                  background: "#6E1636",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  padding: "0 7px",
                  boxSizing: "border-box",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#E8557F",
                  }}
                />
              </span>
            </span>
            <span
              style={{
                flex: 1,
                minWidth: 0,
                marginBottom: "30px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  height: "26px",
                  margin: "0 -5px",
                  background:
                    "repeating-linear-gradient(90deg, #6E1636 0 16px, #FFFFFF 16px 32px)",
                  borderRadius: "0 0 8px 8px",
                }}
              />
              <SnackWindow />
            </span>
          </span>
        </span>
      </Link>
      <Link
        href={`/${lang}/projects#clinica-arias`}
        aria-label={L(
          "Clínica Arias, ver el proyecto",
          "Clínica Arias, see the project"
        )}
        style={{
          flex: "1 1 0",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          textDecoration: "none",
          color: "#FFFFFF",
        }}
      >
        <span
          aria-hidden="true"
          style={{ height: "16px", marginLeft: "-4px", background: "#06344A" }}
        />
        <span
          style={{
            background: "#0A506B",
            padding: "28px 20px 0",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <span
            style={{
              fontSize: "29px",
              lineHeight: 1.05,
              fontWeight: 700,
              letterSpacing: "-0.02em",
            }}
          >
            Clínica Arias
          </span>
          <Sign>{L("Entrar", "Step in")}</Sign>
          <span
            style={{ display: "flex", alignItems: "flex-end", gap: "16px" }}
          >
            <span
              style={{
                flex: 1,
                minWidth: 0,
                marginBottom: "30px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  height: "26px",
                  margin: "0 -5px",
                  background:
                    "repeating-linear-gradient(90deg, #FFFFFF 0 16px, #7CC4DC 16px 32px)",
                  borderRadius: "0 0 8px 8px",
                }}
              />
              <Image
                src="/images/projects/clinica-arias.webp"
                width={1350}
                height={844}
                alt={L("Página de Clínica Arias", "Clínica Arias website")}
                style={{
                  display: "block",
                  width: "100%",
                  aspectRatio: 1.15,
                  objectFit: "cover",
                  objectPosition: "0 0",
                  background: "#0A506B",
                }}
                sizes="170px"
              />
            </span>
            <span
              aria-hidden="true"
              style={{
                flex: "none",
                width: "52px",
                height: "190px",
                background: "#FFE7A3",
                display: "flex",
              }}
            >
              <span
                className="leafR"
                style={{
                  flex: 1,
                  background: "#06344A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  padding: "0 7px",
                  boxSizing: "border-box",
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#FFFFFF",
                  }}
                />
              </span>
            </span>
          </span>
        </span>
      </Link>
    </div>
  );
}

import { color } from "@/components/site/styles";

// The open door.
export default function Logo({ size = 46 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="2 2 116 116"
      style={{ display: "block", flex: "none" }}
    >
      <path d="M18 4H98V26H42V94H98V116H18Z" fill={color.violet} />
      <path d="M42 26L72 36V104L42 94Z" fill={color.ink} />
      <circle cx="65" cy="71" r="3.2" fill="#FFFFFF" />
    </svg>
  );
}

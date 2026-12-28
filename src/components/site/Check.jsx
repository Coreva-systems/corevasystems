import { color } from "@/components/site/styles";

export default function Check() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke={color.violet}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 13l5 5L20 6" />
    </svg>
  );
}

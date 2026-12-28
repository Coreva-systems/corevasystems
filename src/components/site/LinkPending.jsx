"use client";

import { useLinkStatus } from "next/link";
import { createPortal } from "react-dom";

// Goes inside a next/link. While the next page is on its way it shows a moving
// bar at the top of the screen, so a tap on a slow connection gets an answer.
export default function LinkPending() {
  const { pending } = useLinkStatus();
  if (!pending) return null;

  return createPortal(
    <div aria-hidden="true" className="link-pending" />,
    document.body
  );
}

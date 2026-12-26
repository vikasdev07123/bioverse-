import { useEffect } from "react";

const BASE_TITLE = "BIOVERSE";

/**
 * Sets `document.title` and moves keyboard focus to the page's main `<h1>`
 * heading whenever the route changes. Pass `null` when rendered inside a
 * parent page that already manages the document title (such as a tab panel).
 *
 * Skips focusing the heading if the user has already moved focus into a form
 * field or interactive control so we never steal their cursor mid-typing.
 */
export function usePageTitle(title: string | null) {
  useEffect(() => {
    if (title === null) return;

    document.title = title
      ? `${title} — ${BASE_TITLE}`
      : `${BASE_TITLE} — Explore the Hidden Universe of Life`;

    const active = document.activeElement;
    if (
      active &&
      active !== document.body &&
      ["INPUT", "TEXTAREA", "SELECT", "BUTTON", "A"].includes(active.tagName)
    ) {
      return;
    }

    const heading = document.querySelector<HTMLElement>("main h1");
    if (heading) {
      if (!heading.hasAttribute("tabindex")) {
        heading.setAttribute("tabindex", "-1");
      }
      heading.focus({ preventScroll: true });
    }
  }, [title]);
}

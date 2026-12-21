/**
 * Tiny cross-component messages, so a click in one section can set up
 * another (e.g. "Book weddings" pre-selects that service in the booking form).
 */

export const SERVICE_EVENT = "metrome:service";

export function selectService(service: string) {
  window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: service }));
}

export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

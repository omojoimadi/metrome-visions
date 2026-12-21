import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps a whole page so links tagged with transitionTypes={["shutter"]}
 * play the camera-shutter cut: the old page snaps shut from top and bottom,
 * a beat of black, then the new page opens from the middle with a flash.
 * Other navigations (browser back/forward) stay instant.
 */
export default function Shutter({ children }: { children: ReactNode }) {
  return (
    <ViewTransition
      enter={{ shutter: "shutter", default: "none" }}
      exit={{ shutter: "shutter", default: "none" }}
      default="none"
    >
      <div>{children}</div>
    </ViewTransition>
  );
}

"use client";

import {
  LazyMotion,
  MotionConfig,
  domAnimation,
  domLayout,
} from "framer-motion";
import type { ReactNode } from "react";

// domAnimation covers animation, exit, viewport and press/focus gestures.
// domLayout adds only the layout projection needed for shared `layoutId`
// indicators, keeping heavier drag features out of the client bundle.
const features = { ...domAnimation, ...domLayout };

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={features} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

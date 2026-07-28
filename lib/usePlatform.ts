"use client";

import { useEffect, useState } from "react";

export type Platform = "ios" | "android" | "desktop";

/**
 * Platform detection for the smart download button.
 *
 * Returns `null` on the first render on both server and client, so the markup
 * matches and hydration never mismatches. The real value arrives in an effect.
 */
export function usePlatform(): Platform | null {
  const [platform, setPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    const ua = navigator.userAgent;
    const isIpadOS =
      navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1;

    if (/iPhone|iPad|iPod/i.test(ua) || isIpadOS) {
      setPlatform("ios");
    } else if (/Android/i.test(ua)) {
      setPlatform("android");
    } else {
      setPlatform("desktop");
    }
  }, []);

  return platform;
}

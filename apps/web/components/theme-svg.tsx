"use client";

import { useEffect, useState } from "react";

export function ThemeSVG() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isNight =
    !mounted ||
    (typeof document !== "undefined" &&
      document.documentElement.classList.contains("dark"));

  return (
    <img
      src={isNight ? "/placeholder.svg" : "/placeholder-day.svg"}
      alt="Streamyst"
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

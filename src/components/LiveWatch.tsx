"use client";

import { useEffect, useState } from "react";
import WatchArt, { type WatchArtProps } from "./WatchArt";

/** Shows the current Lagos time, ticking at 8 beats per second like a 28,800 vph movement. */
export default function LiveWatch(props: Omit<WatchArtProps, "time">) {
  const [time, setTime] = useState<{ h: number; m: number; s: number } | undefined>(undefined);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Lagos",
      hour: "numeric",
      minute: "numeric",
      second: "numeric",
      hourCycle: "h23",
    });
    const tick = () => {
      const now = new Date();
      const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
      const beat = Math.floor(now.getMilliseconds() / 125) / 8;
      setTime({ h: Number(parts.hour), m: Number(parts.minute), s: Number(parts.second) + beat });
    };
    tick();
    const t = setInterval(tick, 125);
    return () => clearInterval(t);
  }, []);

  return <WatchArt {...props} time={time} />;
}

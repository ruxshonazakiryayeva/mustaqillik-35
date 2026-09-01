import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import anthem from "@/assets/anthem.m4a";

/** Local background audio with a play/pause control. */
export function MusicPlayer({
  labelOn,
  labelOff,
}: {
  labelOn: string;
  labelOff: string;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    // Browsers block autoplay with sound until the user interacts with the
    // page, so we just try a muted-less play() and quietly fall back to
    // "paused" if it's rejected — the button lets them start it manually.
    const el = audioRef.current;
    if (!el) return;
    el.volume = 0.55;
    el.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  return (
    <>
      <audio ref={audioRef} src={anthem} loop preload="auto" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? labelOff : labelOn}
        className="glass-panel flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground transition-transform hover:scale-105"
      >
        {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        <span className="hidden sm:inline">{playing ? labelOn : labelOff}</span>
      </button>
    </>
  );
}

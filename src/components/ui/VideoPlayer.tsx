import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function VideoPlayer({
  src,
  poster,
  label,
}: {
  src: string;
  poster: string;
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  const handlePlay = () => {
    videoRef.current?.play();
    setPlaying(true);
  };

  return (
    <div className="group relative h-full w-full">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls={playing}
        playsInline
        preload="metadata"
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        className="h-full w-full object-cover"
      />
      <AnimatePresence>
        {!playing && (
          <motion.button
            type="button"
            aria-label={`Assistir: ${label}`}
            onClick={handlePlay}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-navy-dark/35 transition-colors hover:bg-navy-dark/50"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-neon shadow-[0_0_36px_rgba(0,255,102,0.5)] transition-transform group-hover:scale-110">
              <Play size={26} className="ml-1 fill-navy-dark text-navy-dark" />
            </span>
            <span className="rounded-full bg-navy-dark/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {label}
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useEffect, useRef } from "react";
import Hls from "hls.js";
import { motion } from "framer-motion";

export function CTASection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const hlsUrl = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (Hls.isSupported()) {
      const hls = new Hls({
        startPosition: -1,
      });
      hls.loadSource(hlsUrl);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((e) => console.log("Autoplay prevented", e));
      });
      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Fallback for Safari
      video.src = hlsUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((e) => console.log("Autoplay prevented", e));
      });
    }
  }, [hlsUrl]);

  return (
    <section className="relative w-full h-[600px] md:h-[800px] py-32 md:py-44 border-t border-border/30 overflow-hidden flex items-center justify-center">
      {/* Background Video (HLS) */}
      <video
        ref={videoRef}
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-background/45 z-[1]" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-2xl px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-10 h-10 rounded-full border-2 border-foreground/60 flex items-center justify-center mb-8"
        >
          <div className="w-5 h-5 rounded-full border border-foreground/60" />
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-serif italic mb-6"
        >
          Comece sua Jornada
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-muted-foreground text-lg mb-10"
        >
          Junte-se a uma comunidade crescente de leitores e escritores que valorizam o foco, o insight e o design belamente simples.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center"
        >
          <button className="bg-foreground text-background font-medium rounded-lg px-8 py-3.5 hover:scale-105 active:scale-95 transition-transform w-full sm:w-auto shadow-[0_0_20px_rgba(255,255,255,0.15)]">
            Inscreva-se Agora
          </button>
          <button className="liquid-glass font-medium rounded-lg px-8 py-3.5 hover:scale-105 active:scale-95 transition-transform w-full sm:w-auto">
            Comece a Escrever
          </button>
        </motion.div>
      </div>
    </section>
  );
}

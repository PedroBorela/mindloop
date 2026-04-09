import { motion } from "framer-motion";

export function HeroSection() {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  return (
    <section className="relative w-full h-screen overflow-hidden flex flex-col justify-end pb-12">
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4"
      />
      {/* Bottom Gradient Overlay */}
      <div className="absolute bottom-0 inset-x-0 h-64 bg-gradient-to-t from-background to-transparent z-0" />

      {/* Content */}
      <div className="relative z-10 w-full flex flex-col items-center text-center px-4 pt-28 md:pt-32 mb-10 md:mb-20">
        <motion.div {...fadeUp(0.1)} className="flex items-center gap-3 mb-6">
          <div className="flex -space-x-2">
            <img src="/avatar-1.png" alt="Avatar 1" className="w-8 h-8 rounded-full border-2 border-background object-cover" />
            <img src="/avatar-2.png" alt="Avatar 2" className="w-8 h-8 rounded-full border-2 border-background object-cover" />
            <img src="/avatar-3.png" alt="Avatar 3" className="w-8 h-8 rounded-full border-2 border-background object-cover" />
          </div>
          <span className="text-muted-foreground text-sm font-medium">Mais de 7.000 pessoas já inscritas</span>
        </motion.div>

        <motion.h1 
          {...fadeUp(0.2)} 
          className="text-5xl md:text-7xl lg:text-8xl font-medium tracking-[-2px] max-w-5xl mb-6"
        >
          Inspire-se <span className="font-serif italic font-normal pr-2">Conosco</span>
        </motion.h1>

        <motion.p 
          {...fadeUp(0.3)} 
          className="text-lg text-[hsl(var(--hero-subtitle))] max-w-2xl px-4 py-2"
        >
          Junte-se ao nosso feed para atualizações significativas, notícias sobre tecnologia e uma jornada compartilhada em direção à profundidade e direção.
        </motion.p>

        <motion.div {...fadeUp(0.4)} className="mt-12 w-full max-w-lg px-4">
          <div className="liquid-glass rounded-full p-2 flex items-center justify-between">
            <input 
              type="email" 
              placeholder="Endereço de e-mail" 
              className="bg-transparent border-none text-foreground placeholder:text-muted-foreground px-4 py-2 w-full focus:outline-none focus:ring-0"
            />
            <motion.button 
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="bg-foreground text-background font-medium rounded-full px-8 py-3 shrink-0 ml-2 shadow-[0_0_15px_rgba(255,255,255,0.1)]"
            >
              INSCREVER-SE
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

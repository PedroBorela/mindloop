import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

function WordReveal({ children, progress, range }: { children: string, progress: any, range: [number, number] }) {
  const isHighlight = children === "curiosidade" || children === "encontra" || children === "clareza";
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <span className="relative inline-block mr-[0.25em] mt-2">
      <span className="absolute opacity-[0.15]" style={{ color: isHighlight ? "hsl(var(--foreground))" : "hsl(var(--hero-subtitle))" }}>{children}</span>
      <motion.span style={{ opacity, color: isHighlight ? "hsl(var(--foreground))" : "hsl(var(--hero-subtitle))" }}>{children}</motion.span>
    </span>
  );
}

export function MissionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 70%"]
  });

  const p1Text = "Estamos construindo um espaço onde a curiosidade encontra a clareza — onde leitores encontram profundidade, escritores encontram alcance e cada newsletter se torna uma conversa que vale a pena ter.";
  const p1Words = p1Text.split(" ");
  
  const p2Text = "Uma plataforma onde conteúdo, comunidade e insights fluem juntos — com menos ruído, menos fricção e mais significado para todos os envolvidos.";
  const p2Words = p2Text.split(" ");

  return (
    <section ref={containerRef} className="w-full px-8 md:px-28 pt-0 pb-32 md:pb-44 flex flex-col items-center">
      
      {/* Video */}
      <div className="w-full max-w-[800px] aspect-square rounded-2xl overflow-hidden liquid-glass p-2 mb-20 flex-shrink-0 relative mb-32 mx-auto">
         <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-xl"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4"
          />
      </div>

      <div className="max-w-4xl mx-auto flex flex-col gap-10 text-center">
        <p className="flex flex-wrap justify-center text-2xl md:text-4xl lg:text-5xl font-medium tracking-[-1px] leading-tight">
          {p1Words.map((word, i) => {
            const start = i / (p1Words.length + p2Words.length);
            const end = start + 1 / (p1Words.length + p2Words.length);
            return (
              <WordReveal key={i} progress={scrollYProgress} range={[start, end]}>
                {word}
              </WordReveal>
            );
          })}
        </p>

        <p className="flex flex-wrap justify-center text-xl md:text-2xl lg:text-3xl font-medium mt-10 opacity-90 leading-relaxed">
          {p2Words.map((word, i) => {
             const start = (p1Words.length + i) / (p1Words.length + p2Words.length);
             const end = start + 1 / (p1Words.length + p2Words.length);
             return (
               <WordReveal key={i} progress={scrollYProgress} range={[start, end]}>
                 {word}
               </WordReveal>
             );
          })}
        </p>
      </div>

    </section>
  );
}

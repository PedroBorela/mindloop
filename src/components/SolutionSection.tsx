import { motion } from "framer-motion";

export function SolutionSection() {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  const features = [
    {
      title: "Feed Curado",
      description: "Estruturado algoritmicamente para promover profundidade e foco sobre rolagens rápidas infinitas.",
    },
    {
      title: "Ferramentas para Escritores",
      description: "Monetize, organize e engaje sua base de inscritos com configuração mínima.",
    },
    {
      title: "Comunidade",
      description: "Camadas de discussão integradas sobre leituras de formato longo, promovendo conexão.",
    },
    {
      title: "Distribuição",
      description: "Mecanismo inteligente de polinização cruzada garantindo que seu conteúdo seja visto pelas mentes certas.",
    }
  ];

  return (
    <section className="w-full px-8 md:px-28 py-32 md:py-44 border-t border-border/30">
      <div className="max-w-7xl mx-auto flex flex-col">
        <motion.span 
          {...fadeUp(0.1)} 
          className="text-xs tracking-[3px] uppercase text-muted-foreground mb-4"
        >
          SOLUÇÃO
        </motion.span>
        
        <motion.h2 
          {...fadeUp(0.2)} 
          className="text-4xl md:text-6xl font-medium tracking-tight mb-16"
        >
          A plataforma para conteúdo <span className="font-serif italic pr-1">significativo</span>
        </motion.h2>

        <motion.div {...fadeUp(0.3)} className="w-full rounded-2xl overflow-hidden liquid-glass p-2 mb-20 aspect-[3/1]">
           <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover rounded-xl"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4"
          />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {features.map((item, i) => (
             <motion.div {...fadeUp(0.4 + i * 0.1)} key={item.title}>
               <h3 className="font-semibold text-base mb-2">{item.title}</h3>
               <p className="text-muted-foreground text-sm">{item.description}</p>
             </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

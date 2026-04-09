import { motion } from "framer-motion";

export function SearchChangedSection() {
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, delay, ease: "easeOut" as const },
  });

  const platforms = [
    {
      name: "ChatGPT",
      icon: "/icon-chatgpt.png",
      description: "IA generativa mudando fluxos de trabalho para sempre."
    },
    {
      name: "Perplexity",
      icon: "/icon-perplexity.png",
      description: "Mecanismo de informação com insights contextuais profundos."
    },
    {
      name: "Google AI",
      icon: "/icon-google.png",
      description: "Busca reinventada com as capacidades do Gemini."
    }
  ];

  return (
    <section className="w-full px-8 md:px-28 pt-52 md:pt-64 pb-6 md:pb-9">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <motion.h2 
          {...fadeUp(0.1)} 
          className="text-5xl md:text-7xl lg:text-8xl font-medium text-center tracking-[-2px] mb-6"
        >
          A busca <span className="font-serif italic font-normal">mudou.</span> E você?
        </motion.h2>

        <motion.p 
          {...fadeUp(0.2)} 
          className="text-muted-foreground text-lg max-w-2xl mx-auto mb-24 text-center"
        >
          Pare de depender do antigo contexto da internet. As pessoas estão lendo conteúdo onde a informação as encontra, em vez de pesquisar. Prepare-se para ser encontrado.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 mb-20 w-full">
          {platforms.map((platform, i) => (
            <motion.div 
              {...fadeUp(0.3 + i * 0.1)} 
              key={platform.name}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-[200px] h-[200px] mb-8 overflow-hidden rounded-2xl liquid-glass p-1">
                <img 
                  src={platform.icon} 
                  alt={platform.name} 
                  className="w-full h-full object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="font-semibold text-base mb-2">{platform.name}</h3>
              <p className="text-muted-foreground text-sm max-w-[250px]">{platform.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.p 
          {...fadeUp(0.6)} 
          className="text-muted-foreground text-sm text-center italic"
        >
          "Se você não responder às perguntas, outra pessoa responderá."
        </motion.p>
      </div>
    </section>
  );
}

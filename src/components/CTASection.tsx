import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section
      id="contato"
      className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden px-6 py-32 text-center"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/10 to-background" />

      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mb-6 font-display text-4xl font-black uppercase leading-[0.98] tracking-tight md:text-6xl lg:text-7xl"
        >
          <span className="block">Sua empresa já investe</span>
          <span className="block text-stroke-dark">para ser excelente</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mb-10 font-display text-xl font-black uppercase tracking-tight text-primary md:text-3xl"
        >
          Agora ela precisa parecer extraordinária.
        </motion.p>

        <motion.a
          href="https://wa.me/5551997594479"
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="group inline-flex items-center gap-3 rounded-full bg-primary px-10 py-5 font-display text-sm font-bold uppercase tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:gap-5 hover:shadow-[0_0_40px_-5px_hsl(4_80%_50%/0.5)]"
        >
          Quero posicionar minha empresa
          <ArrowRight className="h-4 w-4" />
        </motion.a>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          viewport={{ once: true }}
          className="mt-6 font-body text-[10px] uppercase tracking-[0.4em] text-muted-foreground/40"
        >
          Resposta no mesmo dia
        </motion.p>
      </div>
    </section>
  );
};

export default CTASection;

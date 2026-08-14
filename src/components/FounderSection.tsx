import { motion } from "framer-motion";
import danielImg from "@/assets/daniel-fraga.png";

const FounderSection = () => {
  return (
    <section className="relative overflow-hidden px-6 py-28 md:px-16 lg:px-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 md:gap-20">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative overflow-hidden">
            <img
              src={danielImg}
              alt="Daniel Fraga — Fundador da FRAG Studio"
              className="w-full max-w-md object-cover grayscale transition-all duration-700 hover:grayscale-0"
            />
            {/* Subtle red accent line */}
            <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-primary" />
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <span className="mb-4 block font-display text-xs font-semibold uppercase tracking-[0.5em] text-primary">
            Quem conduz a estratégia
          </span>
          <h2 className="mb-6 font-display text-3xl font-black uppercase tracking-tight md:text-4xl lg:text-5xl">
            Daniel
            <br />
            <span className="text-stroke-dark">Fraga</span>
          </h2>
          <p className="mb-4 font-body text-sm leading-relaxed text-muted-foreground md:text-base">
            Nenhuma marca é construída no improviso. Cada projeto começa com uma decisão de
            posicionamento — e termina com uma empresa que o mercado leva a sério.
          </p>
          <p className="font-body text-sm leading-relaxed text-muted-foreground md:text-base">
            A FRAG nasceu para unir o que normalmente vive separado: estratégia, produção
            audiovisual, performance e experiência digital. Uma única direção criativa, do
            primeiro frame ao último clique.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default FounderSection;

import { motion } from "framer-motion";

const benefits = [
  "Vendem com mais facilidade.",
  "Cobram mais.",
  "Atraem clientes melhores.",
  "São lembradas antes da concorrência.",
];

const PerceptionSection = () => {
  return (
    <section id="percepcao" className="section-light px-6 py-28 md:px-16 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mb-16 max-w-3xl"
        >
          <h2 className="font-display text-4xl font-black uppercase leading-[1.02] tracking-tight text-surface-light-foreground md:text-5xl lg:text-6xl">
            O mercado não compra
            <br />
            <span className="line-through-custom">apenas qualidade</span>.
            <br />
            <span className="text-primary">Compra percepção.</span>
          </h2>

          <p className="mt-6 font-body text-base text-light-muted md:text-lg">
            Empresas que transmitem confiança:
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-4">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              viewport={{ once: true, margin: "-50px" }}
              className="border-t border-surface-light-foreground/15 pt-6"
            >
              <span className="mb-4 block font-display text-5xl font-black text-stroke md:text-6xl">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-display text-base font-bold uppercase leading-snug tracking-tight text-surface-light-foreground">
                {benefit}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-surface-light-foreground/15 pt-10 md:flex-row md:items-center"
        >
          <p className="font-display text-xl font-black uppercase tracking-tight text-surface-light-foreground md:text-2xl">
            É isso que construímos todos os dias.
          </p>

          <a
            href="https://wa.me/5551997594479"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded-full border border-surface-light-foreground/20 px-8 py-4 font-display text-[10px] font-bold uppercase tracking-[0.25em] text-surface-light-foreground transition-all duration-300 hover:bg-surface-light-foreground hover:text-surface-light"
          >
            Quero fortalecer minha marca
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default PerceptionSection;

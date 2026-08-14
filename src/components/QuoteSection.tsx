import { motion } from "framer-motion";

const QuoteSection = () => {
  return (
    <section className="section-light flex min-h-[60vh] items-center justify-center px-6 py-28 md:px-16 lg:px-24">
      <div className="max-w-4xl">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          className="font-display text-3xl font-black uppercase leading-[1.05] tracking-tight text-surface-light-foreground md:text-5xl lg:text-6xl"
        >
          Empresas extraordinárias
          <br />
          <span className="line-through-custom">não nascem por acaso</span>.
          <br />
          <span className="text-primary">Elas são construídas.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mt-10 max-w-2xl space-y-6 font-body text-base leading-relaxed text-light-muted md:text-lg"
        >
          <p>
            Todos os dias, empresas excelentes perdem clientes para concorrentes que apenas
            comunicam melhor.
          </p>

          <p className="text-surface-light-foreground">
            Não porque entregam mais.
            <br />
            Mas porque <span className="font-semibold">parecem maiores</span>. Mais organizadas.
            Mais profissionais. Mais confiáveis.
          </p>

          <p className="font-display text-lg font-bold uppercase tracking-tight text-surface-light-foreground md:text-2xl">
            A verdade é simples: o mercado percebe antes de comprar.
          </p>

          <p className="font-display text-sm font-semibold uppercase tracking-[0.35em] text-primary">
            É por isso que a FRAG existe.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteSection;

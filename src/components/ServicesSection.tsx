import { motion } from "framer-motion";
import {
  Clapperboard,
  Compass,
  LayoutTemplate,
  Sparkles,
  Target,
  UserRound,
  Zap,
} from "lucide-react";

const services = [
  {
    icon: Compass,
    title: "Estratégia",
    description: "Definimos o posicionamento da sua empresa antes de qualquer produção.",
  },
  {
    icon: Clapperboard,
    title: "Produção Audiovisual",
    description: "Captação e edição cinematográfica para comunicar com autoridade.",
  },
  {
    icon: Zap,
    title: "Criativos para Performance",
    description: "Conteúdos desenvolvidos para anúncios que geram atenção e conversão.",
  },
  {
    icon: Target,
    title: "Especialista em Tráfego Pago",
    description: "Campanhas planejadas para conectar sua empresa às pessoas certas.",
  },
  {
    icon: LayoutTemplate,
    title: "Landing Pages",
    description: "Experiências digitais desenvolvidas para transformar visitas em oportunidades.",
  },
  {
    icon: Sparkles,
    title: "Social Media",
    description: "Conteúdo estratégico para fortalecer sua marca continuamente.",
  },
  {
    icon: UserRound,
    title: "Atriz para Produções",
    description: "Mais naturalidade, identificação e profissionalismo para campanhas.",
  },
];

const ServicesSection = () => {
  return (
    <section id="servicos" className="relative overflow-hidden px-6 py-28 md:px-16 lg:px-24">
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <span className="mb-3 block font-display text-xs font-semibold uppercase tracking-[0.5em] text-primary">
            Estrutura completa
          </span>
          <h2 className="font-display text-4xl font-black uppercase leading-[1.02] tracking-tight md:text-5xl lg:text-6xl">
            Uma estrutura completa
            <br />
            <span className="text-stroke-dark">para quem quer crescer</span>
          </h2>
        </motion.div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              viewport={{ once: true, margin: "-50px" }}
              className="group relative flex flex-col bg-card p-8 transition-colors duration-500 hover:bg-secondary md:p-10"
            >
              <service.icon className="mb-6 h-6 w-6 text-primary" strokeWidth={1.5} />

              <h3 className="mb-3 font-display text-lg font-black uppercase leading-tight tracking-tight md:text-xl">
                {service.title}
              </h3>

              <p className="font-body text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>

              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary transition-all duration-500 group-hover:w-full" />
            </motion.div>
          ))}

          <motion.a
            href="https://wa.me/5551997594479"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true, margin: "-50px" }}
            className="group flex flex-col justify-between bg-primary/90 p-8 transition-all duration-500 hover:bg-primary md:p-10"
          >
            <h3 className="font-display text-lg font-black uppercase leading-tight tracking-tight text-primary-foreground md:text-xl">
              Tudo conectado
              <br />
              numa única estratégia
            </h3>
            <span className="mt-8 inline-flex items-center gap-3 font-display text-[10px] font-bold uppercase tracking-[0.25em] text-primary-foreground transition-all duration-300 group-hover:gap-5">
              Quero fortalecer minha marca
              <span>→</span>
            </span>
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

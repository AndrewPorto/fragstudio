import { motion } from "framer-motion";
import logoFrag from "@/assets/logo-frag.png";

const WHATSAPP = "https://wa.me/5551997594479";

/**
 * Header sticky: ocupa espaço próprio no fluxo (altura --nav-h) e nunca
 * se sobrepõe ao hero — o hero desconta essa mesma altura.
 */
const Navbar = () => {
  return (
    <motion.nav
      data-navbar
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 flex h-[var(--nav-h)] items-center justify-between border-b border-foreground/10 bg-background px-6 md:px-12 lg:px-20"
    >
      {/* Logo */}
      <a href="#" className="flex h-full items-center">
        <img src={logoFrag} alt="FRAG Studio" className="h-[48%] w-auto" />
      </a>

      {/* Right nav */}
      <div className="flex items-center gap-8">
        <a
          href="#servicos"
          className="hidden font-body text-xs uppercase tracking-[0.15em] text-foreground/70 transition-colors duration-300 hover:text-foreground md:inline-block"
        >
          Serviços
        </a>
        <a
          href="#percepcao"
          className="hidden font-body text-xs uppercase tracking-[0.15em] text-foreground/70 transition-colors duration-300 hover:text-foreground md:inline-block"
        >
          Percepção
        </a>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-primary bg-transparent px-6 py-2.5 font-display text-xs font-bold uppercase tracking-[0.15em] text-primary-foreground transition-all duration-300 hover:bg-primary hover:shadow-[0_0_20px_-3px_hsl(4_80%_50%/0.5)]"
        >
          Fortalecer minha marca
        </a>
      </div>
    </motion.nav>
  );
};

export default Navbar;

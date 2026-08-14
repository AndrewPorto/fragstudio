import { motion } from "framer-motion";
import { Instagram, Share2, Youtube } from "lucide-react";

const Footer = () => {
  return (
    <footer className="flex flex-col items-center justify-between gap-6 border-t border-border px-6 py-8 md:flex-row md:px-16 lg:px-24">
      <div>
        <p className="font-body text-xs text-muted-foreground">
          FRAG — Marcas construídas para serem lembradas. Porto Alegre, RS — Brasil.
        </p>
        <p className="font-body text-[10px] uppercase tracking-widest text-muted-foreground/40">
          Todos os direitos reservados © 2026
        </p>
      </div>

      <div className="flex items-center gap-4">
        <a
          href="#"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
        >
          <Instagram className="h-4 w-4" />
        </a>
        <a
          href="#"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
        >
          <Share2 className="h-4 w-4" />
        </a>
        <a
          href="#"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
        >
          <Youtube className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;

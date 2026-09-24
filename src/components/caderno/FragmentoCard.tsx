import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Fragmento } from "@/data/caderno";
import type { Language } from "@/contexts/LanguageContext";

interface FragmentoCardProps {
  fragmento: Fragmento;
  language: Language;
  readMoreLabel: string;
}

// Card de listagem de fragmento, usado tanto em /caderno quanto em
// /caderno/tag/:tag.
const FragmentoCard = ({ fragmento, language, readMoreLabel }: FragmentoCardProps) => (
  <Link
    to={`/caderno/${fragmento.slug}`}
    className="block group border border-border hover:border-accent/40 bg-card p-6 md:p-8 transition-all duration-300"
  >
    <span className="text-accent font-mono text-xs tracking-widest uppercase">
      {fragmento.numero}
    </span>
    <h2 className="font-sans text-xl md:text-2xl font-bold text-foreground mt-2 mb-3 group-hover:text-accent transition-colors duration-300">
      {fragmento.titulo[language]}
    </h2>
    <p className="font-mono text-sm text-muted-foreground leading-relaxed mb-4">
      {fragmento.descricao[language]}
    </p>
    <div className="flex items-center justify-between">
      <span className="font-mono text-xs text-muted-foreground/60">
        {fragmento.data} · Nauiter Master
      </span>
      <span className="font-mono text-xs text-accent flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        {readMoreLabel}
        <ArrowRight className="w-3 h-3" />
      </span>
    </div>
  </Link>
);

export default FragmentoCard;

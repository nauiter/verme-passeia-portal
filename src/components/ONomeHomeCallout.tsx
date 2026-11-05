import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ONomeHomeCallout = () => {
  const { language } = useLanguage();
  const en = language === "en";
  return (
    <div className="px-4 sm:px-6 py-14 border-y border-border/30 bg-card/20">
      <div className="container mx-auto max-w-3xl text-center space-y-5">
        <p className="font-mono text-base md:text-lg text-foreground/75 leading-relaxed">
          {en
            ? "The name comes from a 1974 song, from a worm walking under the full moon."
            : "O nome vem de uma música de 1974, de um verme passeando sob a lua cheia."}
        </p>
        <Link
          to="/o-nome"
          className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.2em] uppercase text-accent hover:underline"
        >
          {en ? "Why The Walking Worm" : "Por que O Verme Passeia"}
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
};

export default ONomeHomeCallout;

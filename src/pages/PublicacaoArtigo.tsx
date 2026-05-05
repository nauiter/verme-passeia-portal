import { useParams, Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import LazyImage from "@/components/shared/LazyImage";
import { useLanguage } from "@/contexts/LanguageContext";
import publicacaoInpi from "@/assets/publicacao-inpi.webp";

type Bloco =
  | { tipo: "p"; texto: string }
  | { tipo: "h2"; texto: string }
  | { tipo: "h3"; texto: string }
  | { tipo: "lista"; itens: string[] }
  | { tipo: "meta"; texto: string };

type Artigo = {
  slug: string;
  kicker: { pt: string; en: string };
  titulo: { pt: string; en: string };
  subtitulo: { pt: string; en: string };
  data: string;
  tempoLeitura: { pt: string; en: string };
  capaAlt: { pt: string; en: string };
  conteudo: { pt: Bloco[]; en: Bloco[] };
};

const artigos: Artigo[] = [
  {
    slug: "exercito-inpi",
    kicker: { pt: "Artigo • Nauiter Master", en: "Article • Nauiter Master" },
    titulo: {
      pt: "Do Exército ao INPI: como construí 6 plataformas de IA enquanto servia ao Brasil",
      en: "From the Army to INPI: how I built 6 AI platforms while serving Brazil",
    },
    subtitulo: {
      pt: "Mais de 14 anos entre telecomunicações militares, IA e estratégia digital culminam no registro do Avalia Cidade no INPI (BR 51 2025 006241-9).",
      en: "Over 14 years between military telecommunications, AI and digital strategy converge in the INPI registration of Avalia Cidade (BR 51 2025 006241-9).",
    },
    data: "2025-12-09",
    tempoLeitura: { pt: "6 min de leitura", en: "6 min read" },
    capaAlt: {
      pt: "Nauiter Master discursando ao microfone em palco de evento de tecnologia",
      en: "Nauiter Master speaking on a tech event stage with a microphone",
    },
    conteudo: {
      pt: [
        { tipo: "p", texto: "Não é todo dia que um Sargento de Telecomunicações do Exército Brasileiro registra um software no INPI." },
        { tipo: "p", texto: "Mas foi exatamente isso que aconteceu em novembro de 2025, quando o Avalia Cidade, plataforma de avaliação urbana que desenvolvi para Macapá, recebeu o certificado de registro BR 51 2025 006241-9, publicado na Revista da Propriedade Industrial Nº 2866." },
        { tipo: "p", texto: "Esse registro não foi um acidente. Foi o resultado de mais de 14 anos de trabalho na interseção entre tecnologia militar, estratégia digital e inteligência artificial. E quero compartilhar como cheguei aqui." },
        { tipo: "h2", texto: "O começo: telecomunicações militares como escola de sistemas críticos" },
        { tipo: "p", texto: "Em 2014, iniciei minha carreira no Exército Brasileiro como Soldado de Infantaria. Em 2017, após formação técnica na Escola de Sargentos das Armas (ESA), assumi funções de Sargento de Telecomunicações." },
        { tipo: "p", texto: "Trabalhar com sistemas de comunicação militares é uma escola brutal de pensamento sistêmico. Falha não é opção. Redundância é obrigação. Documentação é lei." },
        { tipo: "p", texto: "Essa mentalidade moldou a forma como construo software até hoje." },
        { tipo: "h2", texto: "A virada: quando percebi que IA era o próximo nível" },
        { tipo: "p", texto: "Entre 2020 e 2023, atuei como Gestor de TI no 23° Batalhão de Infantaria em Blumenau, SC. Foi nesse período que comecei a estudar inteligência artificial com profundidade, não como curiosidade acadêmica, mas como ferramenta operacional." },
        { tipo: "p", texto: "Paralelamente, iniciei minha graduação em Análise e Desenvolvimento de Sistemas na Estácio, seguida de pós-graduação em Marketing Digital e, mais recentemente, em Direito Digital. Três frentes que hoje convergem em tudo que construo." },
        { tipo: "h2", texto: "Os projetos: 6 plataformas ativas construídas com React, TypeScript e Supabase" },
        { tipo: "h3", texto: "Avalia Macapá" },
        { tipo: "p", texto: "Plataforma web de avaliação urbana para mapear e avaliar serviços em Macapá. O software base, Avalia Cidade v1.0.0, foi registrado no INPI em dezembro de 2025. Desenvolvido com PL/SQL, JavaScript, SQL e CSS." },
        { tipo: "meta", texto: "URL: avaliamacapa.com.br" },
        { tipo: "h3", texto: "Sweet Life Animes" },
        { tipo: "p", texto: "Marca criativa voltada ao empoderamento de artistas digitais por meio de IA. Comunidade ativa de criadores explorando arte digital e narrativas geradas com inteligência artificial." },
        { tipo: "h3", texto: "Sweet Life Academy" },
        { tipo: "p", texto: "Plataforma de educação em IA e automação criativa. Cursos e mentorias em prompt engineering e workflows para criadores de conteúdo." },
        { tipo: "h3", texto: "O Verme Passeia" },
        { tipo: "p", texto: "Projeto autoral existencial e estético. Fusão de filosofia, design e estética pós-punk. Uma experiência de identidade digital que recusa o raso." },
        { tipo: "h3", texto: "Chaos Oracle" },
        { tipo: "p", texto: "Ferramenta de tomada de decisão baseada em teoria do caos. Um oráculo moderno que transforma o acaso em método simbólico." },
        { tipo: "h2", texto: "O que aprendi construindo enquanto servia" },
        {
          tipo: "lista",
          itens: [
            "Sistemas militares ensinam resiliência de arquitetura. Aplico isso em todo projeto de software.",
            "IA não substitui pensamento estratégico. Ela amplifica quem já pensa bem.",
            "Registrar propriedade intelectual é o passo que separa criador de empreendedor.",
            "A intersecção entre arte e tecnologia é onde as soluções mais interessantes nascem.",
          ],
        },
        { tipo: "h2", texto: "Onde estou agora" },
        { tipo: "p", texto: "Sigo servindo no Exército Brasileiro, agora no Setor de Fiscalização do 34° BIS em Macapá. E sigo construindo: novas features no Avalia Macapá, novos cursos na Sweet Life Academy, novos fragmentos no O Verme Passeia." },
        { tipo: "p", texto: "Se você trabalha com IA, automação ou estratégia digital e quer trocar ideias, minha DM está aberta." },
      ],
      en: [
        { tipo: "p", texto: "It is not every day that a Telecommunications Sergeant of the Brazilian Army registers software at INPI." },
        { tipo: "p", texto: "But that is exactly what happened in November 2025, when Avalia Cidade, the urban evaluation platform I developed for Macapá, received certificate BR 51 2025 006241-9, published in the Industrial Property Gazette No. 2866." },
        { tipo: "p", texto: "This registration was no accident. It was the result of over 14 years working at the intersection of military technology, digital strategy and artificial intelligence. I want to share how I got here." },
        { tipo: "h2", texto: "The beginning: military telecommunications as a school for critical systems" },
        { tipo: "p", texto: "In 2014, I began my career in the Brazilian Army as an Infantry Soldier. In 2017, after technical training at the Sergeants School (ESA), I took on duties as a Telecommunications Sergeant." },
        { tipo: "p", texto: "Working with military communication systems is a brutal school of systemic thinking. Failure is not an option. Redundancy is a requirement. Documentation is law." },
        { tipo: "p", texto: "That mindset still shapes the way I build software today." },
        { tipo: "h2", texto: "The turn: when I realized AI was the next level" },
        { tipo: "p", texto: "Between 2020 and 2023, I served as IT Manager at the 23rd Infantry Battalion in Blumenau, SC. That was when I began studying artificial intelligence in depth, not as academic curiosity, but as an operational tool." },
        { tipo: "p", texto: "In parallel, I started my degree in Systems Analysis and Development at Estácio, followed by graduate studies in Digital Marketing and, more recently, in Digital Law. Three fronts that now converge in everything I build." },
        { tipo: "h2", texto: "The projects: 6 active platforms built with React, TypeScript and Supabase" },
        { tipo: "h3", texto: "Avalia Macapá" },
        { tipo: "p", texto: "Web platform for urban evaluation to map and rate services in Macapá. The base software, Avalia Cidade v1.0.0, was registered at INPI in December 2025. Built with PL/SQL, JavaScript, SQL and CSS." },
        { tipo: "meta", texto: "URL: avaliamacapa.com.br" },
        { tipo: "h3", texto: "Sweet Life Animes" },
        { tipo: "p", texto: "Creative brand focused on empowering digital artists through AI. An active community of creators exploring digital art and AI generated narratives." },
        { tipo: "h3", texto: "Sweet Life Academy" },
        { tipo: "p", texto: "Education platform for AI and creative automation. Courses and mentorships in prompt engineering and workflows for content creators." },
        { tipo: "h3", texto: "O Verme Passeia" },
        { tipo: "p", texto: "An authorial existential and aesthetic project. A fusion of philosophy, design and post punk aesthetics. A digital identity experience that refuses the shallow." },
        { tipo: "h3", texto: "Chaos Oracle" },
        { tipo: "p", texto: "Decision making tool based on chaos theory. A modern oracle that turns randomness into symbolic method." },
        { tipo: "h2", texto: "What I learned building while serving" },
        {
          tipo: "lista",
          itens: [
            "Military systems teach architectural resilience. I apply that in every software project.",
            "AI does not replace strategic thinking. It amplifies those who already think well.",
            "Registering intellectual property is the step that separates a creator from an entrepreneur.",
            "The intersection between art and technology is where the most interesting solutions are born.",
          ],
        },
        { tipo: "h2", texto: "Where I am now" },
        { tipo: "p", texto: "I continue serving in the Brazilian Army, now in the Inspection Sector of the 34th BIS in Macapá. And I keep building: new features on Avalia Macapá, new courses on Sweet Life Academy, new fragments on O Verme Passeia." },
        { tipo: "p", texto: "If you work with AI, automation or digital strategy and want to exchange ideas, my DM is open." },
      ],
    },
  },
];

const BlocoRenderer = ({ bloco }: { bloco: Bloco }) => {
  switch (bloco.tipo) {
    case "p":
      return (
        <p className="font-mono text-base md:text-lg text-foreground/80 leading-relaxed">
          {bloco.texto}
        </p>
      );
    case "h2":
      return (
        <div className="pt-6">
          <div className="w-12 h-px bg-accent mb-4" />
          <h2 className="font-sans text-2xl md:text-3xl font-bold tracking-[0.15em] uppercase text-foreground">
            {bloco.texto}
          </h2>
        </div>
      );
    case "h3":
      return (
        <h3 className="font-sans text-xl md:text-2xl font-bold tracking-[0.05em] text-foreground pt-4">
          {bloco.texto}
        </h3>
      );
    case "lista":
      return (
        <ul className="space-y-3 my-2 pl-0">
          {bloco.itens.map((item, i) => (
            <li
              key={i}
              className="font-mono text-base md:text-lg text-foreground/80 leading-relaxed flex gap-3"
            >
              <span className="text-accent shrink-0 mt-2 inline-block w-1.5 h-1.5 bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "meta":
      return (
        <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
          {bloco.texto}
        </p>
      );
    default:
      return null;
  }
};

const PublicacaoArtigo = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const artigo = artigos.find((a) => a.slug === slug);
  if (!artigo) return <Navigate to="/" replace />;

  const blocos = artigo.conteudo[language];
  const isoDate = `${artigo.data}T00:00:00+00:00`;
  const backLabel = language === "en" ? "Back" : "Voltar";
  const publicacoesLabel = t("publicacoes.title") || "Publicações";

  return (
    <>
      <SEO
        title={`${artigo.titulo[language]} | ${language === "en" ? "The Walking Worm" : "O Verme Passeia"}`}
        description={artigo.subtitulo[language]}
        path={`/publicacoes/${artigo.slug}`}
        type="article"
        publishedTime={isoDate}
        modifiedTime={isoDate}
      />
      <div className="min-h-screen bg-background text-foreground flex flex-col">
        <div className="container mx-auto px-4 sm:px-6 pt-28 md:pt-32 pb-16 max-w-4xl flex-1">
          <Breadcrumb
            items={[
              { label: publicacoesLabel, path: "/#about" },
              { label: artigo.titulo[language] },
            ]}
          />

          <Link to="/#about">
            <Button
              variant="ghost"
              className="mb-8 border-2 border-foreground/20 hover:border-foreground/40 hover:bg-secondary font-mono text-xs tracking-[0.2em] uppercase"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {backLabel}
            </Button>
          </Link>

          <header className="mb-10">
            <span className="font-mono text-xs text-accent tracking-[0.2em] uppercase block mb-6">
              {artigo.kicker[language]}
            </span>
            <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-[0.05em] text-foreground leading-tight mb-6">
              {artigo.titulo[language]}
            </h1>
            <p className="font-mono text-base md:text-lg text-foreground/70 leading-relaxed">
              {artigo.subtitulo[language]}
            </p>
            <div className="flex flex-wrap gap-4 mt-6 font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
              <span>{artigo.data}</span>
              <span aria-hidden="true">·</span>
              <span>{artigo.tempoLeitura[language]}</span>
            </div>
          </header>

          <figure className="relative aspect-video overflow-hidden border border-border/40 mb-16">
            <LazyImage
              src={publicacaoInpi}
              alt={artigo.capaAlt[language]}
              width="1600"
              height="900"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent pointer-events-none" />
          </figure>

          <article className="space-y-6 max-w-3xl">
            {blocos.map((bloco, index) => (
              <BlocoRenderer key={index} bloco={bloco} />
            ))}
          </article>

          <div className="mt-16 pt-8 border-t border-border/40">
            <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
              Nauiter Master · AI Strategist, Digital Artist & Automation
            </p>
          </div>
        </div>
        <FooterNauiterMaster />
      </div>
    </>
  );
};

export default PublicacaoArtigo;

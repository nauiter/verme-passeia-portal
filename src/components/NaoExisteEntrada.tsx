import { useRef } from "react";
import metroStation from "@/assets/metro-station.webp";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import LazyBackgroundImage from "@/components/shared/LazyBackgroundImage";

const pilares = [
  {
    titulo: "Aceitação e Lucidez",
    texto:
      "Ver o mundo como ele é — frio, indiferente — e entender que essa percepção não é desesperança, mas liberdade.",
  },
  {
    titulo: "O Ato de Rastejar",
    texto:
      "Avançar sem pressa e sem destino. O movimento não precisa de propósito além de si mesmo. Quem rasteja conhece segredos que quem olha para o céu nunca perceberá.",
  },
  {
    titulo: "Rejeição à Tirania da Positividade",
    texto:
      "Um refúgio para os exaustos pela cobrança de estarem sempre bem. Aqui, a solidão compartilhada permite rastejar no próprio ritmo sem fingir felicidade.",
  },
  {
    titulo: "Sobrevivência e Multiplicação",
    texto:
      "O verme habita este mundo muito antes dos humanos. Quando um cai, não encerra nada. Apenas se multiplica.",
  },
  {
    titulo: "O Pessimista Defensivo",
    texto:
      "Antecipar o pior não é desistir. É ganhar controle. Agir sem a paralisia do medo ou a cegueira do otimismo.",
  },
];

const paragrafos = [
  "O Verme Passeia não é um grupo fechado, uma comunidade digital ou um movimento organizado. Não existem membros, filiações ou critérios de adesão. Não há líderes, representantes ou vozes autorizadas a falar em nome de outros. Essa ausência não é uma falha de estrutura, mas o próprio fundamento do Verme.",
  "O Verme opera como uma ideia compartilhada de forma difusa, reconhecida individualmente e nunca imposta. Ele não convoca, não recruta e não oferece pertencimento como recompensa. Não há promessa de transformação, engajamento ou redenção coletiva. O que existe é o reconhecimento silencioso de uma condição comum, marcada pelo desgaste, pela observação lúcida e pela continuidade apesar do peso.",
  "Por isso, não se segue o Verme. Não se caminha atrás dele, nem se espera direção. O que acontece é um deslocamento horizontal, no mesmo nível, onde cada um rasteja no próprio ritmo, sobre o mesmo concreto. A identificação não cria um \"nós\" organizado, apenas confirma uma experiência que já estava em curso antes de qualquer nome.",
  "O Verme não busca visibilidade, crescimento ou validação externa. Ele não pretende convencer, mobilizar ou disputar atenção. Ele apenas continua. Sem aplauso, sem destino, sem sentido. Ainda assim, continua.",
];

const NaoExisteEntrada = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isVisible = useScrollAnimation(sectionRef, { threshold: 0.1 });

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-card py-20 md:py-32 px-4 sm:px-6 before:absolute before:top-0 before:left-0 before:right-0 before:h-32 before:bg-gradient-to-b before:from-background before:to-transparent before:z-10 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-32 after:bg-gradient-to-t after:from-background after:to-transparent after:z-10"
      aria-label="Não Existe Entrada"
    >
      {/* Background */}
      <LazyBackgroundImage
        src={metroStation}
        className="absolute inset-0 bg-cover bg-center opacity-20"
        alt="Estação de metrô brutalista — não existe entrada"
      >
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/80 to-card/40" />
      </LazyBackgroundImage>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto w-full">
        {/* Part 1 — Manifesto */}
        <div
          className={`space-y-8 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h2 className="font-mono text-2xl md:text-4xl text-accent tracking-widest uppercase text-center">
            Não Existe Entrada
          </h2>

          <div className="w-16 h-px bg-accent mx-auto" />

          <blockquote
            className="font-mono text-lg md:text-xl italic text-white/90 text-center leading-relaxed"
            data-source="O Verme Passeia"
            data-author="Nauiter Master"
          >
            "Todos que compartilham da ideia Verme são vermes."
          </blockquote>

          <div className="space-y-6 mt-8">
            {paragrafos.map((p, i) => (
              <p
                key={i}
                className={`font-mono text-sm md:text-base text-white/80 leading-relaxed transition-all duration-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${300 + i * 200}ms` }}
                data-source="O Verme Passeia"
                data-author="Nauiter Master"
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Separator */}
        <div
          className={`my-16 flex justify-center transition-all duration-1000 delay-1000 ${
            isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          }`}
        >
          <div className="w-24 h-px bg-accent" />
        </div>

        {/* Part 2 — Pilares */}
        <div
          className={`transition-all duration-1000 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}
        >
          <h3 className="font-mono text-lg md:text-2xl text-accent tracking-widest uppercase text-center mb-12">
            O que significa ser Verme
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pilares.map((pilar, i) => (
              <div
                key={i}
                className={`relative bg-card/30 backdrop-blur-sm border border-border/30 p-6 transition-all duration-700 hover:border-accent/40 ${
                  i === 4 ? "md:col-span-2 md:max-w-md md:mx-auto" : ""
                } ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${800 + i * 150}ms` }}
                data-source="O Verme Passeia"
                data-author="Nauiter Master"
              >
                <span className="font-mono text-4xl text-accent/20 absolute top-4 right-4">
                  0{i + 1}
                </span>
                <h4 className="font-mono text-xs md:text-sm text-accent uppercase tracking-widest mb-4">
                  {pilar.titulo}
                </h4>
                <p className="font-mono text-sm text-white/70 leading-relaxed">
                  {pilar.texto}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default NaoExisteEntrada;

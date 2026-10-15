import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Youtube } from "lucide-react";
import SEO from "@/components/SEO";
import Breadcrumb from "@/components/shared/Breadcrumb";
import FooterNauiterMaster from "@/components/shared/FooterNauiterMaster";
import ForecastChart from "@/components/segundo-turno/ForecastChart";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { forecast, forecastFactors, forecastWatch, forecastFaq, forecastSources, formatForecastPercent } from "@/data/segundoTurno2026";
import { YOUTUBE_CHANNEL_URL } from "@/data/videos";

const sectionClass = "border-t border-border/40 py-10 md:py-14 space-y-6 scroll-mt-28";
const headingClass = "font-sans text-2xl md:text-3xl font-bold uppercase text-foreground";
const paragraphClass = "font-mono text-base md:text-lg text-foreground/80 leading-relaxed";

const SegundoTurno2026 = () => {
  const { language } = useLanguage();
  const en = language === "en";
  const archived = Date.now() >= new Date("2026-10-26T00:00:00-03:00").getTime();
  const pct = (p: number) => formatForecastPercent(p, language);
  return (
    <>
      <SEO title={`${forecast.title[language]} | Nauiter Master`} description={forecast.description[language]} path={forecast.path} type="article" publishedTime={`${forecast.date}T00:00:00-03:00`} modifiedTime={`${forecast.date}T00:00:00-03:00`} image={forecast.share} />
      <div className="min-h-screen bg-background text-foreground">
        <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 md:pt-32 pb-16">
          <Breadcrumb items={[{ label: en ? "2026 runoff" : "Segundo Turno 2026" }]} />
          <Button asChild variant="outline" className="mb-8 font-mono text-xs uppercase">
            <Link to="/#segundo-turno-2026"><ArrowLeft className="w-4 h-4" aria-hidden="true" />{en ? "Back" : "Voltar"}</Link>
          </Button>
          <article>
            <header className="space-y-6 mb-10">
              <p className="font-mono text-xs text-accent uppercase">Silo 18 · {en ? "Predictive scenario" : "Cenário preditivo"} · {forecast.id}</p>
              <h1 className="font-sans text-3xl sm:text-4xl md:text-5xl font-bold leading-tight break-words">{forecast.title[language]}</h1>
              <p className={paragraphClass}>{forecast.intro[language]}</p>
              <p className="font-mono text-sm text-foreground/80 flex flex-wrap gap-x-2 gap-y-1">
                <span>{en ? "Analysis and direction:" : "Análise e direção:"}</span><Link to="/autor" rel="author" className="text-accent underline underline-offset-4">Nauiter Master</Link><span aria-hidden="true">·</span><time dateTime={forecast.date}>15/10/2026</time>
              </p>
              <p className="font-mono text-xs text-muted-foreground uppercase">{archived ? (en ? "Archived analysis from before the vote. Not the election result." : "Análise arquivada, anterior à votação. Não é o resultado da eleição.") : (en ? "Snapshot dated October 15, 2026. No live updates." : "Registro de 15/10/2026. Sem atualização em tempo real.")}</p>
            </header>
            <figure className="mb-10">
              <img src={forecast.cover} srcSet={`${forecast.coverSmall} 800w, ${forecast.cover} 1376w`} sizes="(max-width: 1024px) 100vw, 976px" alt={forecast.alt[language]} width={1376} height={768} decoding="async" className="w-full h-auto" />
            </figure>

            <section aria-labelledby="forecast-summary" className={sectionClass}>
              <p className="font-mono text-xs text-accent uppercase">{en ? "Authorial forecast" : "Previsão autoral"}</p>
              <h2 id="forecast-summary" className={headingClass}>{en ? "The short answer" : "Resposta curta"}</h2>
              <p className={paragraphClass}>{en ? "The submitted scenario assigns Flávio Bolsonaro (PL) a 74.5% chance of defeating Lula (PT) in the October 25 runoff. Lula has 25.5%. The first-round leader received 47.03% of valid votes, but a lead is not an outcome." : "O cenário enviado atribui a Flávio Bolsonaro (PL) 74,5% de chance de vencer Lula (PT) no segundo turno de 25/10. Lula tem 25,5%. O líder do primeiro turno recebeu 47,03% dos votos válidos, mas vantagem não é resultado."}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 border-y border-border/40">
                <div className="py-7 sm:pr-8 border-b sm:border-b-0 sm:border-r border-border/40">
                  <p className="font-sans text-5xl md:text-6xl font-bold text-candidate-flavio tabular-nums">{pct(forecast.probability)}</p>
                  <p className="font-mono text-base mt-3">Flávio Bolsonaro <span className="text-muted-foreground">(PL)</span></p>
                </div>
                <div className="py-7 sm:pl-8">
                  <p className="font-sans text-5xl md:text-6xl font-bold text-candidate-lula tabular-nums">{pct(1 - forecast.probability)}</p>
                  <p className="font-mono text-base mt-3">Lula <span className="text-muted-foreground">(PT)</span></p>
                </div>
              </div>
              <p className="font-mono text-sm text-foreground/80 border-l-2 border-accent pl-4 leading-relaxed">{forecast.methodology[language]}</p>
              <dl className="grid sm:grid-cols-2 gap-6 font-mono text-sm">
                <div><dt className="text-muted-foreground mb-2">{en ? "Analysis date" : "Data da análise"}</dt><dd><time dateTime={forecast.date}>15/10/2026</time></dd></div>
                <div><dt className="text-muted-foreground mb-2">{en ? "Runoff date" : "Data do segundo turno"}</dt><dd><time dateTime={forecast.deadline}>25/10/2026</time></dd></div>
              </dl>
              <p className="font-mono text-sm text-foreground/80 leading-relaxed">{en ? "Resolution criterion: the TSE proclaims Flávio Bolsonaro elected (YES) or Lula elected (NO). No result is declared on this page." : "Critério de confirmação: o TSE proclamar Flávio Bolsonaro eleito (SIM) ou Lula eleito (NÃO). Esta página não declara o resultado."}</p>
            </section>

            <section aria-labelledby="forecast-path" className={sectionClass}>
              <h2 id="forecast-path" className={headingClass}>{en ? "How the scenario changes" : "O caminho da previsão"}</h2>
              <ForecastChart />
              <p className="font-mono text-sm text-muted-foreground leading-relaxed">{en ? "Starting point supplied: 75.38%. The material cites seven presidential runoffs won by the first-round leader and 90 of 120 gubernatorial runoffs. The derivation of this starting probability is not fully documented." : "Ponto de partida informado: 75,38%. O material cita sete segundos turnos presidenciais vencidos pelo líder e 90 de 120 disputas estaduais. A derivação dessa probabilidade inicial não está integralmente documentada."}</p>
            </section>

            <section aria-labelledby="forecast-factors" className={sectionClass}>
              <h2 id="forecast-factors" className={headingClass}>{en ? "What changed the odds" : "O que mudou a chance"}</h2>
              <div role="region" aria-label={en ? "Scenario factors table" : "Tabela de fatores do cenário"} tabIndex={0} className="max-w-full overflow-x-auto border border-border/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
                <table className="w-full min-w-[600px] font-mono text-sm text-left">
                  <caption className="sr-only">{en ? "Factors, supplied weights and intermediate win probabilities for Flávio Bolsonaro" : "Fatores, pesos informados e probabilidades intermediárias de vitória de Flávio Bolsonaro"}</caption>
                  <thead className="bg-card text-foreground"><tr><th scope="col" className="p-4">{en ? "Factor" : "Fator"}</th><th scope="col" className="p-4 text-right">{en ? "Weight" : "Peso"}</th><th scope="col" className="p-4 text-right">Flávio</th></tr></thead>
                  <tbody>{forecastFactors.map((factor) => <tr key={factor.title.pt} className="border-t border-border/40 align-top">
                    <th scope="row" className="p-4 font-normal max-w-xl"><span className="block text-foreground mb-2 font-bold">{factor.title[language]}</span><span className="text-foreground/80 leading-relaxed">{factor.text[language]}</span></th>
                    <td className="p-4 text-right tabular-nums">{factor.weight.toLocaleString(en ? "en-US" : "pt-BR", { minimumFractionDigits: 2 })}</td><td className="p-4 text-right tabular-nums whitespace-nowrap text-candidate-flavio">{pct(factor.probability)}</td>
                  </tr>)}</tbody>
                  <tfoot className="border-t-2 border-accent/50"><tr><th scope="row" className="p-4">{en ? "Final supplied scenario, after discount" : "Cenário final informado, após desconto"}</th><td className="p-4 text-right">∅</td><td className="p-4 text-right font-bold text-candidate-flavio">{pct(forecast.probability)}</td></tr></tfoot>
                </table>
              </div>
              <p className="font-mono text-sm text-foreground/80 leading-relaxed">{en ? "Weights above 1 favor Flávio in the supplied sequence; weights below 1 reduce his odds. The final value includes a 10.48 percentage point discount from 84.94% to 74.46%. The source does not specify how that discount was calibrated." : "Pesos acima de 1 favorecem Flávio na sequência informada; abaixo de 1 reduzem sua chance. O valor final inclui desconto de 10,48 pontos percentuais, de 84,94% para 74,46%. A fonte não especifica como esse desconto foi calibrado."}</p>
              <p className={paragraphClass}>{forecast.pollNote[language]}</p>
              <p className="font-mono text-sm text-muted-foreground leading-relaxed">{en ? "For comparison: Quaest's October 10–13 fieldwork, released October 14, reports 46% to 44% of total voting intentions, with a 2 point margin. PoderData's cited 51% to 49% uses valid votes. These are different bases, not directly interchangeable figures." : "Para comparação: a Quaest, com campo de 10 a 13/10 e divulgação em 14/10, informa 46% a 44% nas intenções totais e margem de 2 pontos. Os 51% a 49% citados do PoderData são em votos válidos. São bases diferentes, não números diretamente intercambiáveis."}</p>
            </section>

            <section aria-labelledby="forecast-conclusion" className={sectionClass}>
              <h2 id="forecast-conclusion" className={headingClass}>{en ? "Conclusion" : "Conclusão"}</h2>
              <p className={paragraphClass}>{forecast.conclusion[language]}</p>
              <h3 className="font-sans text-xl font-bold uppercase">{en ? "What to watch" : "O que observar"}</h3>
              <ul className="space-y-5 list-disc pl-5 marker:text-accent">{forecastWatch.map((item) => <li key={item.pt} className="font-mono text-base text-foreground/80 leading-relaxed pl-1">{item[language]}</li>)}</ul>
            </section>

            <section aria-labelledby="verdict" className={`${sectionClass} border-t-accent/50`}>
              <p className="font-mono text-xs text-accent uppercase">{en ? "Outside the calculation · Editorial commentary" : "Fora do cálculo · Comentário editorial"}</p>
              <h2 id="verdict" className={headingClass}>{en ? "The Worm's verdict" : "Veredito do Verme"}</h2>
              <p className={paragraphClass}>{en ? "On October 14, eleven days before the vote, the Senate moved to accelerate proceedings on the six-day working week proposal. The reported 75 to 1 vote concerns the special calendar, not proof that a new working week had already become law." : "Em 14/10, a onze dias da urna, o Senado se movimentou para acelerar a tramitação da proposta sobre a escala 6x1. Os 75 votos a 1 citados dizem respeito ao calendário especial, não à comprovação de que uma nova jornada já estivesse em vigor."}</p>
              <p className={paragraphClass}>{en ? "Your vote becomes a headline, a bet and a spreadsheet. Whoever wins on the 25th, the system has already collected. Distrust those who only remember your rest in October." : "Seu voto vira manchete, aposta e planilha. Quem vencer no dia 25, o sistema já faturou. Desconfie de quem só lembra do seu descanso em outubro."}</p>
              <p className="font-mono text-xs text-muted-foreground leading-relaxed">{en ? "The original text's betting-volume and polling-cost figures are omitted here because their exact values were not independently confirmed for this snapshot. This commentary does not enter the model." : "Os valores de volume de apostas e custo de pesquisa do texto original foram omitidos por falta de confirmação independente dos valores exatos neste registro. Este comentário não entra no modelo."}</p>
            </section>

            <section aria-labelledby="forecast-faq" className={sectionClass}>
              <h2 id="forecast-faq" className={headingClass}>{en ? "Frequently asked questions" : "Perguntas frequentes"}</h2>
              <dl className="space-y-8">{forecastFaq.map((faq) => <div key={faq.question.pt} className="space-y-3"><dt className="font-sans text-xl font-bold">{faq.question[language]}</dt><dd className={paragraphClass}>{faq.answer[language]}</dd></div>)}</dl>
            </section>

            <section aria-labelledby="forecast-sources" className={sectionClass}>
              <h2 id="forecast-sources" className={headingClass}>{en ? "Sources and references" : "Fontes e referências"}</h2>
              <p className="font-mono text-sm text-muted-foreground leading-relaxed">{en ? "References supplied with the analysis, plus the TSE release. Linking a source does not validate the full authorial model. Polling aggregation and simulations retain the limitations stated above." : "Referências fornecidas com a análise, acrescidas da publicação do TSE. Listar uma fonte não valida o conjunto do modelo autoral. Agregação de pesquisas e simulações mantêm as limitações descritas acima."}</p>
              <ol className="list-decimal pl-5 space-y-3 font-mono text-sm text-foreground/80">{forecastSources.map((source) => <li key={source.url} className="pl-1"><a href={source.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-accent/50 hover:text-accent break-words">{source.title}<ArrowUpRight className="w-3 h-3 inline ml-1" aria-hidden="true" /></a></li>)}</ol>
            </section>

            <section className="py-10 md:py-14 border-t border-accent/50 space-y-6" aria-labelledby="forecast-channel">
              <p className="font-mono text-xs text-accent uppercase">O Verme Passeia · YouTube</p>
              <h2 id="forecast-channel" className={headingClass}>{en ? "The number is the beginning. The rest is on the channel." : "O número é o começo. O resto está no canal."}</h2>
              <p className={paragraphClass}>{en ? "Criticism of the system without sponsorship or an owner. Cold videos, with data and sources, about who profits from what you accept." : "Crítica ao sistema sem patrocínio e sem dono. Vídeos frios, com dado e fonte, sobre quem lucra com o que você aceita."}</p>
              <Button asChild variant="outline" className="font-mono text-xs uppercase border-accent/60 text-accent"><a href={YOUTUBE_CHANNEL_URL} target="_blank" rel="noopener noreferrer"><Youtube className="w-4 h-4" aria-hidden="true" />{en ? "Watch on YouTube" : "Assistir no YouTube"}</a></Button>
            </section>
          </article>
        </main>
        <FooterNauiterMaster />
      </div>
    </>
  );
};

export default SegundoTurno2026;
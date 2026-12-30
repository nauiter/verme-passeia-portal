import { useId, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Calculator, LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { useLanguage } from "@/contexts/LanguageContext";
import { EBOOK_CHECKOUT_URL } from "@/lib/seo/constants";
import { calcularPerdaDesdeAno, PRIMEIRO_ANO_REAL, PRIMEIRO_MES_REAL, type ResultadoCalculo } from "@/lib/ipca";

const copy = {
  pt: {
    kicker: "[ CALCULADORA ]",
    title: "Quanto o seu dinheiro já perdeu, oficialmente?",
    subtitle: `Digite um valor e um ano a partir de ${PRIMEIRO_ANO_REAL}, quando o Real foi criado. Usa só o IPCA, o índice oficial de inflação do Banco Central e do IBGE.`,
    valueLabel: "Valor em reais",
    yearLabel: "Ano",
    yearHelp: "A conta começa em janeiro do ano escolhido (julho, se for 1994, mês de criação do Real), até o mês mais recente com IPCA publicado.",
    submit: "Calcular",
    calculating: "Calculando…",
    errorInvalid: "Confira o valor e o ano. O ano precisa estar entre " + PRIMEIRO_ANO_REAL + " e o ano atual.",
    errorService: "Não foi possível calcular agora. O dado oficial não respondeu. Tente de novo em instantes.",
    resultIntro: (valor: string, mesAno: string) => `Hoje você precisaria de ${valor} para comprar o que esse dinheiro comprava em ${mesAno}.`,
    resultLoss: (perda: string) => `Seu dinheiro perdeu ${perda} do poder de compra, só nesse período.`,
    pivot: "Esse número usa só um índice, só um período. A causa mais funda desse tipo de perda, registrada numa data bem mais antiga, está no ebook.",
    emailLabel: "Seu email",
    emailPlaceholder: "voce@exemplo.com",
    consentCore: "Autorizo o uso do meu email só para receber este resultado e o link do ebook relacionado.",
    consentOptIn: "Quero receber também outros conteúdos e produtos do Verme no futuro.",
    privacy: "Política de Privacidade",
    sendCta: "Receber meu resultado",
    sending: "Enviando…",
    sentTitle: "Resultado enviado (simulação).",
    sentBody: "Esta etapa ainda é só uma simulação visual. Nenhum email real foi enviado nem gravado.",
    checkoutDirect: "Descubra agora",
  },
  en: {
    kicker: "[ CALCULATOR ]",
    title: "How much has your money officially lost?",
    subtitle: `Enter an amount and a year from ${PRIMEIRO_ANO_REAL}, when Brazil's Real currency was created. It uses only IPCA, the official inflation index from Brazil's Central Bank and IBGE.`,
    valueLabel: "Amount in reais",
    yearLabel: "Year",
    yearHelp: "The count starts in January of the chosen year (July, for 1994, when the Real was created), through the latest month with published IPCA.",
    submit: "Calculate",
    calculating: "Calculating…",
    errorInvalid: "Check the amount and year. The year must be between " + PRIMEIRO_ANO_REAL + " and the current year.",
    errorService: "Could not calculate right now. The official data source didn't respond. Try again shortly.",
    resultIntro: (valor: string, mesAno: string) => `Today you'd need ${valor} to buy what that money bought in ${mesAno}.`,
    resultLoss: (perda: string) => `Your money lost ${perda} of its purchasing power, in that period alone.`,
    pivot: "That number uses only one index, one period. The deeper cause of this kind of loss, recorded on a much older date, is in the ebook.",
    emailLabel: "Your email",
    emailPlaceholder: "you@example.com",
    consentCore: "I authorize using my email only to send me this result and the link to the related ebook.",
    consentOptIn: "I also want to receive other Worm content and products in the future.",
    privacy: "Privacy Policy",
    sendCta: "Send me my result",
    sending: "Sending…",
    sentTitle: "Result sent (simulation).",
    sentBody: "This step is still only a visual simulation. No real email was sent or stored.",
    checkoutDirect: "Find out now",
  },
};

const currentYear = new Date().getFullYear();

function formatarMoeda(valor: number, language: "pt" | "en"): string {
  return new Intl.NumberFormat(language === "en" ? "en-US" : "pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(valor);
}

function formatarPercentual(valor: number, language: "pt" | "en"): string {
  return new Intl.NumberFormat(language === "en" ? "en-US" : "pt-BR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(valor) + "%";
}

function formatarMesAno(ano: number, language: "pt" | "en", mes: number = PRIMEIRO_MES_REAL): string {
  const data = new Date(ano, mes - 1, 1);
  const mesExtenso = new Intl.DateTimeFormat(language === "en" ? "en-US" : "pt-BR", { month: "long" }).format(data);
  return language === "en" ? `${mesExtenso} ${ano}` : `${mesExtenso} de ${ano}`;
}

export default function CalculadoraPerda() {
  const { language } = useLanguage();
  const text = copy[language];

  const valorId = useId();
  const anoId = useId();
  const emailId = useId();

  const [pending, setPending] = useState(false);
  const [resultado, setResultado] = useState<ResultadoCalculo | null>(null);
  const [erro, setErro] = useState<string | null>(null);

  const [emailState, setEmailState] = useState<"idle" | "sending" | "sent">("idle");
  const [consentCore, setConsentCore] = useState(false);
  const [consentOptIn, setConsentOptIn] = useState(false);

  async function calcular(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setErro(null);
    const form = event.currentTarget;
    const valores = new FormData(form);
    const valor = Number(valores.get("valor"));
    const ano = Number(valores.get("ano"));

    if (!Number.isFinite(valor) || valor <= 0 || !Number.isInteger(ano) || ano < PRIMEIRO_ANO_REAL || ano > currentYear) {
      setErro(text.errorInvalid);
      return;
    }

    setPending(true);
    setResultado(null);
    try {
      const calculo = await calcularPerdaDesdeAno(valor, ano);
      setResultado(calculo);
    } catch {
      // Nunca mostra um número parcial: se a API oficial falhar (fora do
      // ar, bloqueada por rede, série vazia), só o erro aparece.
      setResultado(null);
      setErro(text.errorService);
    } finally {
      setPending(false);
    }
  }

  // Simulação visual: nenhum email é enviado nem gravado. Fica para quando a
  // Edge Function dedicada (espelhando o padrão de supabase/functions/contact)
  // for aprovada e implementada.
  function enviarEmailSimulado(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!consentCore) return;
    setEmailState("sending");
    window.setTimeout(() => setEmailState("sent"), 900);
  }

  return (
    <section
      aria-labelledby="calculadora-title"
      className="mx-auto max-w-2xl border-t border-border pt-12 text-left"
    >
      <span className="font-mono text-xs text-accent tracking-widest uppercase">{text.kicker}</span>
      <h2 id="calculadora-title" className="type-h2 mt-3">{text.title}</h2>
      <p className="mt-4 font-mono text-base leading-relaxed text-foreground/80">{text.subtitle}</p>

      <form onSubmit={calcular} className="mt-7 space-y-5" aria-busy={pending}>
        <fieldset disabled={pending} className="min-w-0 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block type-label text-foreground" htmlFor={valorId}>
              {text.valueLabel}
              <Input
                id={valorId}
                name="valor"
                type="number"
                inputMode="decimal"
                min={1}
                step="0.01"
                required
                className="mt-2 h-12 rounded-none text-base normal-case tracking-normal"
              />
            </label>
            <label className="block type-label text-foreground" htmlFor={anoId}>
              {text.yearLabel}
              <Input
                id={anoId}
                name="ano"
                type="number"
                inputMode="numeric"
                min={PRIMEIRO_ANO_REAL}
                max={currentYear}
                required
                className="mt-2 h-12 rounded-none text-base normal-case tracking-normal"
              />
              <span className="mt-1 block font-mono text-xs text-foreground/70 normal-case tracking-normal">{text.yearHelp}</span>
            </label>
          </div>
        </fieldset>
        <Button type="submit" variant="outline" disabled={pending} className="min-h-12 w-full rounded-none font-mono text-xs uppercase tracking-widest whitespace-normal">
          {pending ? <LoaderCircle className="motion-safe:animate-spin" aria-hidden="true" /> : <Calculator aria-hidden="true" />}
          {pending ? text.calculating : text.submit}
        </Button>
        <div aria-live="polite" aria-atomic="true">
          {erro && <p role="alert" className="border-l-2 border-accent pl-3 font-mono text-sm leading-relaxed text-foreground">{erro}</p>}
        </div>
      </form>

      {resultado && (
        <div className="mt-10 border border-accent/30 bg-card/40 p-6" aria-live="polite">
          <p className="font-sans text-2xl sm:text-3xl font-bold tracking-wide text-foreground">
            {text.resultIntro(formatarMoeda(resultado.valorNecessarioHoje, language), formatarMesAno(resultado.anoInicial, language, resultado.mesInicial))}
          </p>
          <p className="mt-3 font-mono text-sm text-accent">
            {text.resultLoss(formatarPercentual(resultado.perdaPercentual, language))}
          </p>
          <p className="mt-6 font-mono text-sm leading-relaxed text-foreground/80">{text.pivot}</p>

          {emailState !== "sent" ? (
            <form onSubmit={enviarEmailSimulado} className="mt-6 space-y-4">
              <label className="block type-label text-foreground" htmlFor={emailId}>
                {text.emailLabel}
                <Input
                  id={emailId}
                  name="email"
                  type="email"
                  required
                  placeholder={text.emailPlaceholder}
                  className="mt-2 h-12 rounded-none text-base normal-case tracking-normal"
                />
              </label>

              <label className="flex items-start gap-3 font-mono text-xs leading-relaxed text-foreground/80">
                <Checkbox checked={consentCore} onCheckedChange={(v) => setConsentCore(v === true)} className="mt-0.5" />
                {text.consentCore}
              </label>
              <label className="flex items-start gap-3 font-mono text-xs leading-relaxed text-foreground/80">
                <Checkbox checked={consentOptIn} onCheckedChange={(v) => setConsentOptIn(v === true)} className="mt-0.5" />
                {text.consentOptIn}
              </label>

              <Button
                type="submit"
                variant="outline"
                disabled={!consentCore || emailState === "sending"}
                className="min-h-12 w-full rounded-none font-mono text-xs uppercase tracking-widest whitespace-normal"
              >
                {emailState === "sending" ? <LoaderCircle className="motion-safe:animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
                {emailState === "sending" ? text.sending : text.sendCta}
              </Button>

              <p className="font-mono text-xs leading-relaxed text-foreground/70">
                <Link to={language === "en" ? "/privacidade?lang=en" : "/privacidade"} className="text-foreground underline underline-offset-4 hover:text-accent">
                  {text.privacy}
                </Link>
              </p>
            </form>
          ) : (
            <div className="mt-6 border-l-2 border-accent pl-3" role="status">
              <p className="font-mono text-sm text-foreground">{text.sentTitle}</p>
              <p className="mt-1 font-mono text-xs text-foreground/70">{text.sentBody}</p>
            </div>
          )}

          <a
            href={EBOOK_CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-block font-sans text-xs sm:text-sm tracking-widest uppercase text-accent hover:text-accent-foreground hover:bg-accent border border-accent/60 px-6 py-3 hover:border-accent transition-colors duration-300"
          >
            {text.checkoutDirect}
          </a>
        </div>
      )}
    </section>
  );
}

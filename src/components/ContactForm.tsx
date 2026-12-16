import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { LoaderCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";
import { contactSchema } from "@/lib/contact";

const copy = {
  pt: {
    title: "Contato", intro: "Uma mensagem para O Verme Passeia.", name: "Nome", email: "Email",
    subject: "Assunto", optional: "opcional", message: "Mensagem", send: "Enviar mensagem", sending: "Enviando…",
    invalid: "Confira os campos. Preencha nome, email válido e mensagem, respeitando os limites indicados.",
    failure: "Não foi possível guardar sua mensagem. Tente novamente.",
    limit: "Limite de mensagens atingido. Aguarde uma hora antes de tentar novamente.",
    success: "Mensagem recebida.", saved: "Mensagem recebida e guardada. A notificação por email não foi enviada, mas não é necessário reenviar.",
    privacy: "Seus dados são guardados de forma privada para responder ao contato. O envio não inscreve você em nenhuma lista.",
    policy: "Política de Privacidade", trap: "Deixe este campo vazio",
  },
  en: {
    title: "Contact", intro: "A message to The Walking Worm.", name: "Name", email: "Email",
    subject: "Subject", optional: "optional", message: "Message", send: "Send message", sending: "Sending…",
    invalid: "Check the fields. Enter your name, a valid email and a message within the indicated limits.",
    failure: "Your message could not be saved. Please try again.",
    limit: "Message limit reached. Please wait an hour before trying again.",
    success: "Message received.", saved: "Message received and saved. The email notification was not sent, but you do not need to resend it.",
    privacy: "Your details are stored privately to reply to your message. Submitting does not subscribe you to any list.",
    policy: "Privacy Policy", trap: "Leave this field empty",
  },
};

export default function ContactForm() {
  const { language } = useLanguage();
  const text = copy[language];
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ error: boolean; message: string } | null>(null);
  const requestId = useRef<string>();
  const sending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    const values = new FormData(form);
    const id = requestId.current ?? crypto.randomUUID();
    const parsed = contactSchema.safeParse({
      id, name: values.get("name"), email: values.get("email"), subject: values.get("subject"),
      message: values.get("message"), trap: values.get("trap"), pageUrl: window.location.href,
    });
    if (!parsed.success) {
      setFeedback({ error: true, message: text.invalid });
      return;
    }
    requestId.current = id;
    sending.current = true;
    setPending(true);
    setFeedback(null);
    try {
      const { data, error } = await supabase.functions.invoke("contact", { body: parsed.data });
      if (error || !data?.ok) {
        const status = error && "context" in error ? error.context?.status : undefined;
        setFeedback({ error: true, message: status === 429 || data?.error === "RATE_LIMIT" ? text.limit : text.failure });
        return;
      }
      form.reset();
      requestId.current = undefined;
      setFeedback({ error: false, message: data.notified === false ? text.saved : text.success });
    } catch {
      setFeedback({ error: true, message: text.failure });
    } finally {
      sending.current = false;
      setPending(false);
    }
  }

  return (
    <section id="contato" aria-labelledby="contact-title" className="mx-auto max-w-2xl border-t border-border pt-12 text-left">
      <h2 id="contact-title" className="type-h2">{text.title}</h2>
      <p className="mt-4 font-mono text-base leading-relaxed text-foreground/80">{text.intro}</p>
      <form onSubmit={submit} onChange={() => { if (!sending.current) requestId.current = undefined; }} className="mt-7 space-y-5" aria-busy={pending}>
        <fieldset disabled={pending} className="min-w-0 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block type-label text-foreground" htmlFor="contact-name">
              {text.name}
              <Input id="contact-name" name="name" required autoComplete="name" maxLength={100} className="mt-2 h-12 rounded-none text-base normal-case tracking-normal" />
            </label>
            <label className="block type-label text-foreground" htmlFor="contact-email">
              {text.email}
              <Input id="contact-email" name="email" type="email" required autoComplete="email" maxLength={255} className="mt-2 h-12 rounded-none text-base normal-case tracking-normal" />
            </label>
          </div>
          <label className="block type-label text-foreground" htmlFor="contact-subject">
            {text.subject} <span className="text-foreground/70">({text.optional})</span>
            <Input id="contact-subject" name="subject" maxLength={150} className="mt-2 h-12 rounded-none text-base normal-case tracking-normal" />
          </label>
          <label className="block type-label text-foreground" htmlFor="contact-message">
            {text.message}
            <Textarea id="contact-message" name="message" required maxLength={2000} rows={6} className="mt-2 resize-y rounded-none text-base leading-relaxed normal-case tracking-normal" aria-describedby="contact-message-limit" />
          </label>
          <p id="contact-message-limit" className="font-mono text-xs text-foreground/70">{language === "en" ? "Up to 2,000 characters." : "Até 2.000 caracteres."}</p>
          <div className="sr-only" aria-hidden="true">
            <label>{text.trap}<input name="trap" type="text" tabIndex={-1} autoComplete="off" /></label>
          </div>
        </fieldset>
        <Button type="submit" variant="outline" disabled={pending} className="min-h-12 w-full rounded-none font-mono text-xs uppercase tracking-widest whitespace-normal">
          {pending ? <LoaderCircle className="motion-safe:animate-spin" aria-hidden="true" /> : <Send aria-hidden="true" />}
          {pending ? text.sending : text.send}
        </Button>
        <div aria-live="polite" aria-atomic="true">
          {feedback && <p role={feedback.error ? "alert" : "status"} className="border-l-2 border-accent pl-3 font-mono text-sm leading-relaxed text-foreground">{feedback.message}</p>}
        </div>
      </form>
      <p className="mt-5 font-mono text-xs leading-relaxed text-foreground/70">
        {text.privacy}{" "}<Link to={language === "en" ? "/privacidade?lang=en" : "/privacidade"} className="text-foreground underline underline-offset-4 hover:text-accent">{text.policy}</Link>
      </p>
    </section>
  );
}
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Mail, CheckCircle, Loader2 } from 'lucide-react';
import { z } from 'zod';

// Schema de validação
const emailSchema = z.string().email('Email inválido').max(255, 'Email muito longo');

interface NewsletterFormProps {
  className?: string;
}

const NewsletterForm = ({ className = '' }: NewsletterFormProps) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Validar email
    const result = emailSchema.safeParse(email.trim());
    if (!result.success) {
      setErrorMessage(result.error.errors[0].message);
      return;
    }

    setStatus('loading');

    // Simular envio (sem backend conectado ainda)
    // Quando Cloud for habilitado, substituir por chamada real
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Salvar no localStorage temporariamente
    const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
    if (!subscribers.includes(email.trim().toLowerCase())) {
      subscribers.push(email.trim().toLowerCase());
      localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
    }

    setStatus('success');
    setEmail('');
  };

  if (status === 'success') {
    return (
      <div className={`flex flex-col items-center gap-4 ${className}`}>
        <div className="flex items-center gap-3 text-accent">
          <CheckCircle className="h-6 w-6" />
          <span className="font-mono text-sm sm:text-base tracking-wider">
            Inscrito com sucesso!
          </span>
        </div>
        <p className="font-mono text-xs sm:text-sm text-muted-foreground/70 text-center max-w-md">
          Você será o primeiro a saber quando o e-book estiver disponível.
        </p>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setStatus('idle')}
          className="font-mono text-xs text-muted-foreground hover:text-foreground"
        >
          Inscrever outro email
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col items-center gap-4 w-full max-w-md ${className}`}>
      <div className="flex flex-col sm:flex-row gap-3 w-full">
        <div className="relative flex-1">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Seu melhor email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrorMessage('');
            }}
            className="pl-10 bg-card/50 border-border/30 text-foreground placeholder:text-muted-foreground/50 font-mono text-sm h-12"
            disabled={status === 'loading'}
            aria-label="Email para newsletter"
            required
          />
        </div>
        <Button
          type="submit"
          disabled={status === 'loading' || !email.trim()}
          className="font-sans text-sm tracking-wider uppercase px-6 h-12 bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 disabled:opacity-50"
        >
          {status === 'loading' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            'Inscrever-se'
          )}
        </Button>
      </div>
      
      {errorMessage && (
        <p className="font-mono text-xs text-destructive" role="alert">
          {errorMessage}
        </p>
      )}
      
      <p className="font-mono text-[10px] sm:text-xs text-muted-foreground/50 text-center">
        Nenhum spam. Apenas atualizações sobre o lançamento.
      </p>
    </form>
  );
};

export default NewsletterForm;

import { useState, useEffect } from 'react';

interface CountdownTimerProps {
  targetDate: Date;
  className?: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = ({ targetDate, className = '' }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate.getTime() - new Date().getTime();
      
      if (difference <= 0) {
        setIsExpired(true);
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }

      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    };

    // Calcular imediatamente
    setTimeLeft(calculateTimeLeft());

    // Atualizar a cada segundo
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  if (isExpired) {
    return (
      <div className={`font-mono text-accent text-lg tracking-wider ${className}`}>
        Lançamento disponível!
      </div>
    );
  }

  const TimeBlock = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-card/50 border border-border/30 px-3 py-2 sm:px-4 sm:py-3 min-w-[60px] sm:min-w-[70px]">
        <span className="font-mono text-xl sm:text-2xl md:text-3xl font-bold text-foreground tabular-nums">
          {value.toString().padStart(2, '0')}
        </span>
      </div>
      <span className="font-mono text-[10px] sm:text-xs text-muted-foreground uppercase tracking-widest mt-1 sm:mt-2">
        {label}
      </span>
    </div>
  );

  return (
    <div className={`flex items-center justify-center gap-2 sm:gap-3 md:gap-4 ${className}`}>
      <TimeBlock value={timeLeft.days} label="Dias" />
      <span className="font-mono text-xl sm:text-2xl text-muted-foreground/50 self-start mt-2 sm:mt-3">:</span>
      <TimeBlock value={timeLeft.hours} label="Horas" />
      <span className="font-mono text-xl sm:text-2xl text-muted-foreground/50 self-start mt-2 sm:mt-3">:</span>
      <TimeBlock value={timeLeft.minutes} label="Min" />
      <span className="font-mono text-xl sm:text-2xl text-muted-foreground/50 self-start mt-2 sm:mt-3">:</span>
      <TimeBlock value={timeLeft.seconds} label="Seg" />
    </div>
  );
};

export default CountdownTimer;

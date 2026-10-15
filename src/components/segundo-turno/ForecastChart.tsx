import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLanguage } from "@/contexts/LanguageContext";
import { forecastStages, formatForecastPercent } from "@/data/segundoTurno2026";

const ForecastChart = () => {
  const { language } = useLanguage();
  const points = forecastStages.map((stage, index) => ({
    step: index + 1,
    label: stage.label[language],
    flavio: stage.probability * 100,
    lula: (1 - stage.probability) * 100,
  }));

  return (
    <figure className="space-y-6" aria-labelledby="forecast-chart-caption">
      <figcaption id="forecast-chart-caption" className="font-mono text-sm text-foreground/80 leading-relaxed">
        {language === "en"
          ? "Changes in model assumptions, not a timeline of opinion polls. Solid line: Flávio Bolsonaro. Dashed line: Lula."
          : "Mudanças nas premissas do modelo, não uma série temporal de pesquisas. Linha contínua: Flávio Bolsonaro. Linha tracejada: Lula."}
      </figcaption>
      <div className="h-64 md:h-80 w-full min-w-0" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={points} margin={{ top: 16, right: 16, bottom: 8, left: 12 }}>
            <CartesianGrid stroke="hsl(var(--border))" vertical={false} />
            <XAxis dataKey="step" stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} width={42} tickFormatter={(v: number) => `${v}%`} stroke="hsl(var(--muted-foreground))" tickLine={false} axisLine={false} />
            <Tooltip
              content={({ active, payload }) => {
                const point = payload?.[0]?.payload as (typeof points)[number] | undefined;
                if (!active || !point) return null;
                return <div className="border border-border bg-background p-3 font-mono text-xs text-foreground space-y-2 max-w-60">
                  <p>{point.label}</p>
                  <p className="text-candidate-flavio">Flávio Bolsonaro: {formatForecastPercent(point.flavio / 100, language)}</p>
                  <p className="text-candidate-lula">Lula: {formatForecastPercent(point.lula / 100, language)}</p>
                </div>;
              }}
            />
            <Line name="Flávio Bolsonaro" type="linear" dataKey="flavio" stroke="hsl(var(--candidate-flavio))" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(var(--candidate-flavio))" }} isAnimationActive={false} />
            <Line name="Lula" type="linear" dataKey="lula" stroke="hsl(var(--candidate-lula))" strokeWidth={2} strokeDasharray="6 4" dot={{ r: 3, fill: "hsl(var(--candidate-lula))" }} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4 font-mono text-xs text-foreground/80">
        {forecastStages.map((stage, index) => (
          <li key={stage.label.pt} className="border-t border-border/40 pt-3 space-y-2">
            <p className="text-foreground">{String(index + 1).padStart(2, "0")} · {stage.label[language]}</p>
            <p className="text-candidate-flavio">Flávio Bolsonaro {formatForecastPercent(stage.probability, language)}</p>
            <p className="text-candidate-lula">Lula {formatForecastPercent(1 - stage.probability, language)}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
};

export default ForecastChart;
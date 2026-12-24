import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronRight, Pause, Play, Zap } from 'lucide-react';
import { FUNNEL_STEPS, type ComparisonItem, type FunnelLayer, type OptionItem, type WhenCondition } from './data/steps';
import { buildCheckoutHref, captureIncomingQuery } from './lib/checkout';
import {
  type AnswersMap,
  interpolateText,
  isStepBlocked,
  matchesWhen,
  sanitizeHtml,
  slugifyCta,
  stripHtml,
} from './lib/funnelUtils';

interface FunnelContextValue {
  answers: AnswersMap;
  setAnswer: (name: string, value: string | number | string[]) => void;
  goTo: (stepId?: string) => void;
  goNext: () => void;
  goBack: () => void;
  canGoBack: boolean;
}

const FunnelContext = createContext<FunnelContextValue | null>(null);

function useFunnel() {
  const ctx = useContext(FunnelContext);
  if (!ctx) {
    throw new Error('useFunnel deve ser usado dentro do FunnelContext');
  }
  return ctx;
}

function RichText({ html, className = '' }: { html?: string; className?: string }) {
  const { answers } = useFunnel();
  const safeHtml = sanitizeHtml(interpolateText(html, answers));
  return (
    <div
      className={`funnel-prose ${className}`.trim()}
      dangerouslySetInnerHTML={{ __html: safeHtml }}
    />
  );
}

function AlertBlock({ html, when }: { html?: string; when?: WhenCondition[][] }) {
  const { answers } = useFunnel();
  if (!matchesWhen(when, answers)) return null;
  return (
    <div className="rounded-2xl border-l-4 border-primary bg-primary/10 p-4 break-words [word-break:normal]">
      <RichText html={html} />
    </div>
  );
}

function ImageBlock({ src, width, height }: { src?: string; width?: number; height?: number }) {
  if (!src) return null;
  const isCover = src === '/assets/capa-kenji-bullets3.webp';
  return (
    <div className="flex w-full justify-center">
      <img
        src={src}
        alt=""
        width={width}
        height={height}
        loading={isCover ? 'eager' : 'lazy'}
        fetchPriority={isCover ? 'high' : undefined}
        decoding="async"
        className="h-auto w-full rounded-2xl object-contain"
      />
    </div>
  );
}

function OptionCheck({ active }: { active: boolean }) {
  return (
    <span
      className={`flex size-6 shrink-0 items-center justify-center rounded-full border ${
        active
          ? 'border-primary bg-primary text-primary-foreground'
          : 'border-border bg-background'
      }`}
    >
      {active && <Check className="size-4" />}
    </span>
  );
}

function OptionsBlock({
  name = '',
  multiple,
  cols,
  icon,
  iconPosition,
  transparentImage,
  options = [],
}: {
  name?: string;
  multiple?: boolean;
  cols?: string;
  icon?: string;
  iconPosition?: string;
  transparentImage?: boolean;
  options?: OptionItem[];
}) {
  const { answers, setAnswer, goTo } = useFunnel();
  const [flashValue, setFlashValue] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const isMulti = !!multiple;
  const isTwoCols = (cols || 'grid-cols-1').includes('grid-cols-2');
  const current = answers[name];
  const currentList = Array.isArray(current) ? current : [];

  const isActive = (val: string) =>
    isMulti ? currentList.includes(val) : current === val || flashValue === val;

  const handleSelect = (opt: OptionItem) => {
    const val = stripHtml(interpolateText(opt.label, answers));
    if (isMulti) {
      const next = currentList.includes(val)
        ? currentList.filter((item) => item !== val)
        : [...currentList, val];
      setAnswer(name, next);
      return;
    }
    setAnswer(name, val);
    setFlashValue(val);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setFlashValue(null);
      goTo(opt.to);
    }, 250);
  };

  return (
    <div
      className={`grid w-full gap-3 [overflow-wrap:normal] [word-break:normal] [hyphens:none] ${
        isTwoCols ? 'grid-cols-2' : 'grid-cols-1'
      }`}
    >
      {options.map((opt, idx) => {
        const val = stripHtml(interpolateText(opt.label, answers));
        const active = isActive(val);
        const stackedImg = !!opt.image && isTwoCols;
        const safeLabelHtml = sanitizeHtml(interpolateText(opt.label, answers));

        return (
          <button
            key={`${name}-${idx}`}
            type="button"
            onClick={() => handleSelect(opt)}
            className={`flex min-h-14 w-full cursor-pointer items-center rounded-2xl border bg-card p-3 text-left transition-colors ${
              isTwoCols ? 'gap-2' : 'gap-3'
            } ${stackedImg ? 'flex-col items-stretch' : ''} ${
              active
                ? 'border-primary bg-primary/10'
                : 'border-border hover:border-primary/40'
            }`}
          >
            {isMulti && iconPosition === 'start' && <OptionCheck active={active} />}
            {opt.image ? (
              <img
                src={opt.image}
                alt=""
                loading="lazy"
                style={stackedImg ? undefined : { width: '84px', height: '84px' }}
                className={`${
                  stackedImg
                    ? 'h-auto w-full rounded-xl object-cover'
                    : 'h-12 w-12 shrink-0 rounded-xl object-cover'
                } ${transparentImage ? 'bg-transparent object-contain' : ''}`}
              />
            ) : opt.emoji ? (
              <span className={`shrink-0 leading-none ${isTwoCols ? 'text-2xl' : 'text-[28px]'}`}>
                {opt.emoji}
              </span>
            ) : null}
            <span
              className="funnel-option-label min-w-0 flex-1"
              dangerouslySetInnerHTML={{ __html: safeLabelHtml }}
            />
            {isMulti ? (
              iconPosition === 'start' ? null : (
                <OptionCheck active={active} />
              )
            ) : icon === 'right' ? (
              <ChevronRight className="size-5 shrink-0 text-muted-foreground" />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

function FieldBlock({
  name = '',
  label,
  placeholder,
}: {
  name?: string;
  label?: string;
  placeholder?: string;
}) {
  const { answers, setAnswer } = useFunnel();
  const value = typeof answers[name] === 'string' ? (answers[name] as string) : '';

  return (
    <div className="w-full space-y-2">
      {label && (
        <label htmlFor={`field-${name}`} className="text-sm font-medium text-foreground">
          {label}
        </label>
      )}
      <input
        id={`field-${name}`}
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => setAnswer(name, e.target.value)}
        className="h-14 w-full rounded-2xl border border-border bg-card px-4 text-base text-foreground outline-none placeholder:text-muted-foreground focus:border-primary"
      />
    </div>
  );
}

function RulerSliderBlock({
  name = '',
  initialValue,
  min,
  max,
  unit,
}: {
  name?: string;
  initialValue: number;
  min: number;
  max: number;
  unit: string;
}) {
  const { answers, setAnswer } = useFunnel();
  const current = typeof answers[name] === 'number' ? (answers[name] as number) : initialValue;

  useEffect(() => {
    if (name && typeof answers[name] !== 'number') {
      setAnswer(name, initialValue);
    }
  }, [name, initialValue, answers, setAnswer]);

  const percent = ((current - min) / (max - min)) * 100;

  return (
    <div className="w-full space-y-4 rounded-2xl border border-border bg-card p-4">
      <div className="text-center">
        <span className="text-5xl font-bold text-foreground">{current}</span>
        <span className="ml-1 text-xl font-semibold text-muted-foreground">{unit}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={1}
        value={current}
        onChange={(e) => setAnswer(name, Number(e.target.value))}
        className="funnel-range"
        style={{
          background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${percent}%, var(--muted) ${percent}%, var(--muted) 100%)`,
        }}
        aria-label={`${current} ${unit}`}
      />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>
          {min} {unit}
        </span>
        <span>
          {max} {unit}
        </span>
      </div>
    </div>
  );
}

function VideoBlock({ playerId, accountId }: { playerId?: string; accountId?: string }) {
  const validPlayer =
    playerId === '6b28815e29914b66875802ee' || playerId === '6b288189727d2f1c1b2df609';
  const account = accountId || 'eb7cb402-c96c-4733-ac91-b49168006070';

  useEffect(() => {
    if (!validPlayer || !playerId) return;
    const src = `https://scripts.converteai.net/${account}/players/${playerId}/v4/player.js`;
    if (document.querySelector(`script[src="${src}"]`)) return;
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    document.head.appendChild(script);
  }, [validPlayer, playerId, account]);

  if (!playerId) return null;

  return validPlayer ? (
    React.createElement(
      'vturb-smartplayer',
      {
        id: `vid-${playerId}`,
        style: { display: 'block', margin: '0 auto', width: '100%', maxWidth: '400px' },
      },
      <div
        className="vturb-player-placeholder"
        style={{
          position: 'relative',
          width: '100%',
          padding: '178.21782178217822% 0 0',
          zIndex: 0,
          backgroundColor: 'black',
        }}
      />,
    )
  ) : (
    <div
      id={`vid-${playerId}`}
      aria-hidden="true"
      className="mx-auto block w-full max-w-[400px]"
    >
      <div
        className="relative z-0 w-full overflow-hidden rounded-2xl"
        style={{ padding: '177.77777777777777% 0 0', backgroundColor: '#111111' }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white/15">
            <Play className="ml-1 size-8 fill-white text-white" />
          </div>
        </div>
      </div>
    </div>
  );
}

function formatTime(sec: number): string {
  if (!Number.isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

function AudioBlock({ src, cover }: { src?: string; cover?: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    const onTime = () => setCurrentTime(el.currentTime);
    const onMeta = () => setDuration(el.duration);
    const onEnded = () => setPlaying(false);
    el.addEventListener('timeupdate', onTime);
    el.addEventListener('loadedmetadata', onMeta);
    el.addEventListener('ended', onEnded);
    return () => {
      el.removeEventListener('timeupdate', onTime);
      el.removeEventListener('loadedmetadata', onMeta);
      el.removeEventListener('ended', onEnded);
    };
  }, []);

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      void el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  const pct = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-3">
      {cover && (
        <img src={cover} alt="" loading="lazy" className="size-12 rounded-full object-cover" />
      )}
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Pausar' : 'Reproduzir'}
        className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-primary text-primary-foreground"
      >
        {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
      </button>
      <div className="min-w-0 flex-1">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-1 text-xs text-muted-foreground">
          {formatTime(currentTime)} / {formatTime(duration)}
        </div>
      </div>
      <audio ref={audioRef} src={src} preload="metadata" className="hidden" />
    </div>
  );
}

function LoadingBlock({
  title,
  html,
  seconds,
  to,
  showTitle = true,
  showPercent = true,
  showProgress = true,
}: {
  title?: string;
  html?: string;
  seconds?: number;
  to?: string;
  showTitle?: boolean;
  showPercent?: boolean;
  showProgress?: boolean;
}) {
  const { goTo } = useFunnel();
  const [progress, setProgress] = useState(0);
  const totalMs = Math.max(seconds || 1, 0.1) * 1000;

  useEffect(() => {
    const start = Date.now();
    const id = window.setInterval(() => {
      const next = Math.min(100, ((Date.now() - start) / totalMs) * 100);
      setProgress(next);
      if (next >= 100) {
        window.clearInterval(id);
        goTo(to);
      }
    }, 50);
    return () => window.clearInterval(id);
  }, [totalMs, to, goTo]);

  return (
    <div className="flex w-full flex-col items-center gap-4 py-6">
      {showTitle && title && (
        <h2 className="text-center text-2xl font-bold text-foreground">{title}</h2>
      )}
      {html && <RichText html={html} className="text-center" />}
      {showProgress && (
        <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-[width] duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}
      {showPercent && (
        <span className="text-3xl font-bold text-primary">{Math.round(progress)}%</span>
      )}
    </div>
  );
}

const METRIC_SEGMENTS = [
  'bg-[linear-gradient(to_right,#14b8a6,#a5c368)]',
  'bg-[linear-gradient(to_right,#a5c368,#facc14)]',
  'bg-[linear-gradient(to_right,#facc14,#facc14)]',
  'bg-[linear-gradient(to_right,#facc14,#e96827)]',
  'bg-[linear-gradient(to_right,#e96827,#dc2626)]',
];

function MetricBar({
  title,
  subtitle,
  percent,
  legends,
  color,
  showDot = true,
  showPercent = false,
  variant = 'default',
}: {
  title?: string;
  subtitle?: string;
  percent?: number;
  legends?: string[];
  color?: string;
  showDot?: boolean;
  showPercent?: boolean;
  variant?: string;
}) {
  const target = Math.min(100, Math.max(0, Number(percent) || 0));
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const id = window.setTimeout(() => setShown(target), 1000);
    return () => window.clearTimeout(id);
  }, [target]);

  const fillColor = color === 'bg-red-500' ? 'bg-red-500' : color === 'bg-green-500' ? 'bg-green-500' : '';

  return (
    <div className="w-full p-1">
      <div className="flex items-end justify-between gap-3 pb-2 text-sm">
        <div className="min-w-0">
          {title && <div className="font-semibold text-title">{title}</div>}
          {subtitle && (
            <div className="metric-subtitle">
              <RichText html={subtitle} className="font-normal" />
            </div>
          )}
        </div>
        {showPercent && <span className="shrink-0 font-semibold text-title">{percent}%</span>}
      </div>
      <div className="relative flex h-2 items-center rounded-lg bg-muted">
        {variant === 'dotted' ? (
          <div className="-mx-[0.1rem] flex w-full items-center gap-2">
            {METRIC_SEGMENTS.map((cls) => (
              <span key={cls} className={`h-2 w-full rounded-2xl ${cls}`} />
            ))}
          </div>
        ) : (
          <div
            className={`h-2 rounded-lg transition-[width] duration-1000 ease-out ${fillColor}`}
            style={{ width: `${shown}%` }}
          />
        )}
        {showDot && (
          <div
            className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 bg-card p-[0.4rem] transition-[left] duration-1000 ease-out ${
              variant === 'dotted' ? 'border-primary' : 'border-muted'
            }`}
            style={{ left: `${shown}%` }}
          />
        )}
      </div>
      {legends && legends.length > 0 && (
        <div className="flex justify-between gap-1 pt-1 text-sm font-semibold text-foreground">
          {legends.map((leg, i) => (
            <span key={i} className="flex-1 text-center first:text-left last:text-right">
              {leg}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function MetricBlock(props: {
  title?: string;
  subtitle?: string;
  percent?: number;
  legends?: string[];
  color?: string;
  showDot?: boolean;
  showPercent?: boolean;
  variant?: string;
  when?: WhenCondition[][];
}) {
  const { answers } = useFunnel();
  if (!matchesWhen(props.when, answers)) return null;
  return <MetricBar {...props} />;
}

function ComparisonBlock({ items = [] }: { items?: ComparisonItem[] }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setReady(true), 100);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="comparison-grid">
      {items.map((item, idx) => {
        const bars = item.bars || [{ p: item.percent }];
        return (
          <section
            key={item.label}
            className={`comparison-column ${idx === 0 ? 'comparison-before' : 'comparison-goal'}`}
          >
            <img className="comparison-photo" src={item.image} alt={item.label} />
            <h3 className="comparison-label">{item.label}</h3>
            <div className="comparison-description">
              <RichText html={item.description} />
            </div>
            {bars.map((bar, bIdx) => (
              <div key={bIdx}>
                {bar.n ? (
                  <div style={{ fontSize: '13px', fontWeight: 700, margin: '8px 0 -4px', textAlign: 'left' }}>
                    {bar.n}
                  </div>
                ) : null}
                <div className="comparison-meter">
                  <div
                    className="comparison-track"
                    role="progressbar"
                    aria-label={item.label}
                    aria-valuenow={bar.p}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="comparison-fill"
                      style={{ width: `${ready ? bar.p : 0}%` }}
                    />
                    <span
                      className="comparison-dot"
                      style={{ left: `${ready ? bar.p : 0}%` }}
                    />
                  </div>
                  <span className="comparison-percent">{bar.p}%</span>
                </div>
              </div>
            ))}
            <div className="comparison-callout">
              <Zap aria-hidden="true" />
              <RichText html={item.callout} />
            </div>
          </section>
        );
      })}
    </div>
  );
}

const CTA_BASE_CLASS =
  'flex h-14 w-full items-center justify-center rounded-2xl bg-primary px-4 text-center text-base font-semibold text-primary-foreground no-underline transition-opacity whitespace-normal hover:bg-primary hover:text-primary-foreground gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring';

function ButtonBlock({
  label,
  to,
  url,
  pulse,
  delay,
  disabled,
}: {
  label?: string;
  to?: string;
  url?: string;
  pulse?: boolean;
  delay?: number;
  disabled?: boolean;
}) {
  const { answers, goTo } = useFunnel();
  const [visible, setVisible] = useState(!delay || delay <= 0);

  useEffect(() => {
    if (!delay || delay <= 0) {
      setVisible(true);
      return;
    }
    setVisible(false);
    const id = window.setTimeout(() => setVisible(true), delay * 1000);
    return () => window.clearTimeout(id);
  }, [delay]);

  if (!visible) return null;

  const text = stripHtml(interpolateText(label, answers)) || 'Continuar';

  if (url) {
    const href = buildCheckoutHref(url);
    return (
      <a
        href={href}
        id={`cta-${slugifyCta(text)}`}
        target="_top"
        rel="noopener noreferrer"
        aria-disabled={disabled ? true : undefined}
        tabIndex={disabled ? -1 : undefined}
        className={`${CTA_BASE_CLASS} funnel-cta-link relative z-30 touch-manipulation select-none ${
          disabled ? 'pointer-events-none cursor-not-allowed opacity-50' : ''
        } ${pulse && !disabled ? 'animate-soft-pulse' : ''}`}
        style={{ WebkitTapHighlightColor: 'transparent' }}
        onClick={(e) => {
          if (disabled) {
            e.preventDefault();
          }
        }}
      >
        {text}
      </a>
    );
  }

  return (
    <button
      type="button"
      id={`step-${slugifyCta(text)}`}
      disabled={disabled}
      onClick={() => goTo(to)}
      className={`${CTA_BASE_CLASS} funnel-cta-button disabled:cursor-not-allowed disabled:opacity-50 ${
        pulse && !disabled ? 'animate-soft-pulse' : ''
      }`}
    >
      {text}
    </button>
  );
}

function LayerRenderer({ layer, blocked }: { layer: FunnelLayer; blocked: boolean }) {
  switch (layer.type) {
    case 'comparison':
      return <ComparisonBlock items={layer.items} />;
    case 'text':
      return <RichText html={layer.html} />;
    case 'alert':
      return <AlertBlock html={layer.html} when={layer.when} />;
    case 'image':
      return <ImageBlock src={layer.src} width={layer.width} height={layer.height} />;
    case 'button':
      return (
        <ButtonBlock
          label={layer.label}
          to={layer.to}
          url={layer.url}
          pulse={layer.pulse}
          delay={layer.delay}
          disabled={blocked}
        />
      );
    case 'options':
      return (
        <OptionsBlock
          name={layer.name}
          multiple={layer.multiple}
          cols={layer.cols}
          icon={layer.icon}
          iconPosition={layer.iconPosition}
          transparentImage={layer.transparentImage}
          options={layer.options}
        />
      );
    case 'field':
      return (
        <FieldBlock
          name={layer.name}
          label={layer.label}
          placeholder={layer.placeholder}
        />
      );
    case 'weight':
      return (
        <RulerSliderBlock
          name={layer.name}
          initialValue={layer.value ?? 90}
          min={30}
          max={200}
          unit="kg"
        />
      );
    case 'height':
      return (
        <RulerSliderBlock
          name={layer.name}
          initialValue={layer.value ?? 175}
          min={120}
          max={220}
          unit="cm"
        />
      );
    case 'video':
      return <VideoBlock playerId={layer.playerId} accountId={layer.accountId} />;
    case 'audio':
      return <AudioBlock src={layer.src} cover={layer.cover} />;
    case 'loading':
      return (
        <LoadingBlock
          title={layer.title}
          html={layer.html}
          seconds={layer.seconds}
          to={layer.to}
          showTitle={layer.showTitle}
          showPercent={layer.showPercent}
          showProgress={layer.showProgress}
        />
      );
    case 'metric':
      return (
        <MetricBlock
          title={layer.title}
          subtitle={layer.subtitle}
          percent={layer.percent}
          legends={layer.legends}
          color={layer.color}
          showDot={layer.showDot}
          showPercent={layer.showPercent}
          variant={layer.variant}
          when={layer.when}
        />
      );
    default:
      return null;
  }
}

export default function App() {
  const steps = FUNNEL_STEPS;
  const firstStepId = steps[0]?.id ?? '';
  const [history, setHistory] = useState<string[]>(firstStepId ? [firstStepId] : []);
  const [answers, setAnswers] = useState<AnswersMap>({});

  useEffect(() => {
    captureIncomingQuery();
  }, []);

  const currentId = history[history.length - 1] ?? firstStepId;
  const currentIndex = Math.max(
    0,
    steps.findIndex((s) => s.id === currentId),
  );
  const currentStep = steps[currentIndex];

  const setAnswer = useCallback((name: string, value: string | number | string[]) => {
    setAnswers((prev) => ({ ...prev, [name]: value }));
  }, []);

  const goTo = useCallback(
    (targetId?: string) => {
      const nextId =
        targetId && steps.some((s) => s.id === targetId)
          ? targetId
          : steps[currentIndex + 1]?.id;
      if (nextId) {
        setHistory((prev) => [...prev, nextId]);
        window.scrollTo({ top: 0 });
      }
    },
    [currentIndex, steps],
  );

  const goNext = useCallback(() => goTo(undefined), [goTo]);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
    window.scrollTo({ top: 0 });
  }, []);

  const blocked = useMemo(
    () => isStepBlocked(currentStep, answers),
    [currentStep, answers],
  );

  const contextValue = useMemo<FunnelContextValue>(
    () => ({
      answers,
      setAnswer,
      goTo,
      goNext,
      goBack,
      canGoBack: history.length > 1,
    }),
    [answers, setAnswer, goTo, goNext, goBack, history.length],
  );

  if (!currentStep) return null;

  const progressPct = Math.min(100, ((currentStep.n || currentIndex + 1) / steps.length) * 100);
  const showProgress = currentStep.showProgress !== false;

  return (
    <FunnelContext.Provider value={contextValue}>
      <main className="min-h-screen bg-background">
        <div className="sticky top-0 z-20 bg-background">
          <div className="h-1 w-full bg-muted">
            {showProgress && (
              <div
                className="h-full bg-primary transition-[width] duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            )}
          </div>
          <div className="mx-auto h-10 w-full max-w-[34rem] px-4" />
        </div>

        <div className="mx-auto w-full max-w-[34rem] px-4 py-6">
          <div className="flex flex-wrap items-start gap-4">
            {currentStep.layers.map((layer, idx) => {
              const basisNum = Number(layer.basis);
              const splitBasis =
                layer.basis && Number.isFinite(basisNum) && basisNum < 100
                  ? `${basisNum}%`
                  : undefined;

              return (
                <div
                  key={`${currentStep.id}-${idx}`}
                  className="min-w-0"
                  style={
                    splitBasis
                      ? {
                          flexBasis: `calc(${splitBasis} - 0.5rem)`,
                          maxWidth: `calc(${splitBasis} - 0.5rem)`,
                        }
                      : { flexBasis: '100%', maxWidth: '100%' }
                  }
                >
                  <LayerRenderer layer={layer} blocked={blocked} />
                </div>
              );
            })}
          </div>
        </div>
      </main>
    </FunnelContext.Provider>
  );
}

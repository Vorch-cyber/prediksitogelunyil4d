import { Check, Copy } from 'lucide-react';
import { useState } from 'react';
import {
  formatPredictionForClipboard,
  getNumbersForShio,
  MarketPrediction,
} from '../data/shioAndPredictions';

interface MarketCardProps {
  prediction: MarketPrediction;
  accentColor: string;
}

export default function MarketCard({ prediction, accentColor }: MarketCardProps) {
  const [copied, setCopied] = useState(false);
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);

  const shioNumberSet = new Set(getNumbersForShio(prediction.shio));

  const copyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
  };

  const handleCopyCard = async () => {
    await copyText(formatPredictionForClipboard(prediction));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCopyNumber = async (num: string) => {
    await copyText(num);
    setCopiedNumber(num);
    setTimeout(() => setCopiedNumber(null), 1200);
  };

  return (
    <article className="group relative flex flex-col justify-between overflow-hidden rounded-[22px] border border-purple-300/35 bg-[#1B0930]/78 p-6 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_1px_12px_rgba(255,255,255,0.12)] transition-all duration-200 hover:border-purple-300/70 hover:bg-[#220B3D]/85">
      {/* Subtle top edge violet-cyan shimmer */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-purple-400/40 via-[#58ABBA]/70 to-purple-400/40"
        aria-hidden="true"
      />

      <div>
        {/* Card Header: Market Name + Inline Metadata + Copy Action */}
        <div className="flex items-start justify-between gap-4 border-b border-purple-300/20 pt-1 pb-4">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span
                className="inline-block h-2.5 w-2.5 shrink-0 rounded-full ring-2 ring-white/25"
                style={{ backgroundColor: accentColor }}
                aria-hidden="true"
              />
              <h3 className="truncate font-display text-xl font-bold tracking-tight text-white">
                PREDIKSI TOGEL {prediction.marketName}
              </h3>
            </div>
            <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs font-medium text-purple-200/80 tabular-nums">
              <span>{prediction.dateStrId}</span>
              <span aria-hidden="true">·</span>
              <span>Jam Result {prediction.drawTimeWib}</span>
            </p>
          </div>

          <button
            type="button"
            onClick={handleCopyCard}
            className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-xl border border-purple-300/35 bg-purple-500/20 px-3 py-1.5 text-xs font-semibold text-purple-100 transition-colors hover:border-purple-200 hover:bg-purple-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
            aria-label={`Salin prediksi ${prediction.marketName}`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-300" />
                <span className="whitespace-nowrap text-emerald-200">Tersalin</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span className="whitespace-nowrap">Salin</span>
              </>
            )}
          </button>
        </div>

        {/* Structured Prediction Rows Table */}
        <div className="mt-4 divide-y divide-purple-300/15 rounded-2xl border border-purple-300/20 bg-[#120622]/70">
          {/* Row 1: Angka Main */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <span className="text-xs font-bold tracking-wider text-purple-200/90">
              ANGKA MAIN
            </span>
            <div className="flex items-center gap-2">
              {prediction.angkaMain.map((digit, idx) => (
                <div
                  key={`${digit}-${idx}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D5A04D]/85 bg-[#2A0E49] shadow-[0_0_12px_rgba(213,160,77,0.22)]"
                >
                  <span className="font-mono text-base font-bold text-[#FDE68A] tabular-nums">
                    {digit}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Colok Bebas */}
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="text-xs font-bold tracking-wider text-purple-200/90">
              COLOK BEBAS
            </span>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#58ABBA]/80 bg-[#58ABBA]/15 font-mono text-base font-bold text-[#A5F3FC] tabular-nums">
                {prediction.colokBebas[0]}
              </div>
              <span className="font-mono text-sm font-bold text-purple-300/60">/</span>
              <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#58ABBA]/80 bg-[#58ABBA]/15 font-mono text-base font-bold text-[#A5F3FC] tabular-nums">
                {prediction.colokBebas[1]}
              </div>
            </div>
          </div>

          {/* Row 3: Angka Panas */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <span className="text-xs font-bold tracking-wider text-purple-200/90">
              ANGKA PANAS
            </span>
            <div className="flex items-center gap-2">
              {prediction.angkaPanas.map((num, idx) => (
                <button
                  key={`${num}-${idx}`}
                  type="button"
                  onClick={() => handleCopyNumber(num)}
                  title={`Klik untuk salin ${num}`}
                  className="inline-flex min-h-[34px] items-center justify-center rounded-lg border border-rose-400/50 bg-rose-500/20 px-2.5 py-1 font-mono text-sm font-bold text-rose-200 tabular-nums transition-colors hover:border-rose-300 hover:bg-rose-500 hover:text-white focus-visible:outline-2 focus-visible:outline-purple-400"
                >
                  {copiedNumber === num ? 'OK' : num}
                </button>
              ))}
            </div>
          </div>

          {/* Row 4: Shio */}
          <div className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="text-xs font-bold tracking-wider text-purple-200/90">
              SHIO
            </span>
            <span className="inline-flex min-h-[34px] items-center rounded-lg border border-purple-300/40 bg-purple-600/40 px-3.5 py-1 font-display text-xs font-bold tracking-wider text-white">
              {prediction.shio}
            </span>
          </div>
        </div>
      </div>

      {/* TOP 2D Crisp Table Grid */}
      <div className="mt-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold tracking-wider text-purple-200/90">
            TOP 2D
          </span>
          <span className="text-xs font-medium text-purple-200/75">
            {copiedNumber ? `Tersalin: ${copiedNumber}` : 'Klik angka untuk salin'}
          </span>
        </div>

        <div className="mt-2.5 grid grid-cols-3 overflow-hidden rounded-2xl border border-purple-300/30 bg-[#120622]/75">
          {prediction.top2D.map((num, idx) => {
            const matchesMarketShio = shioNumberSet.has(num);
            return (
              <button
                key={`${num}-${idx}`}
                type="button"
                onClick={() => handleCopyNumber(num)}
                title={`Klik untuk salin ${num}`}
                className={`flex min-h-[46px] items-center justify-center border-purple-300/20 font-mono text-base font-bold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-purple-400 ${
                  idx % 3 !== 2 ? 'border-r' : ''
                } ${idx < 6 ? 'border-b' : ''} ${
                  matchesMarketShio
                    ? 'bg-purple-600/45 text-[#FDE68A] hover:bg-purple-500 hover:text-white'
                    : 'bg-transparent text-white hover:bg-purple-500/25'
                }`}
              >
                {copiedNumber === num ? 'OK' : num}
              </button>
            );
          })}
        </div>
      </div>
    </article>
  );
}

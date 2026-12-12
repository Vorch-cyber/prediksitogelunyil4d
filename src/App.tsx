import { Clock, ExternalLink, Lock, MessageCircle, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import MarketCard from './components/MarketCard';
import SpaceBackground from './components/SpaceBackground';
import {
  formatDateKeyIndonesianUpper,
  getDayNameFromDateKey,
  getPredictionsForDate,
  getWibClockState,
  MarketId,
  MARKETS,
  WibClockState,
} from './data/shioAndPredictions';

const LOGO_URL = 'https://unyil4dwon.com/images/logoweb.png';
const LOGIN_URL = 'https://unyil4d01a.com';
const BANNER_LINK = 'https://gifyu.com/image/bgn7G';
const BANNER_IMG = 'https://s15.gifyu.com/images/bgn7G.webp';
const WA_URL = 'https://routeops.click/@whatsappunyil4d';

export default function App() {
  const [wibClock, setWibClock] = useState<WibClockState>(() => getWibClockState());
  const [marketFilter, setMarketFilter] = useState<'ALL' | MarketId>('ALL');

  const [logoError, setLogoError] = useState(false);
  const [bannerError, setBannerError] = useState(false);
  const [showLockNotice, setShowLockNotice] = useState(false);

  // Live 1-second WIB clock + automatic rollover at 00:00:00 WIB
  useEffect(() => {
    const timer = window.setInterval(() => {
      setWibClock(getWibClockState(new Date()));
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  // Lock page source / inspect shortcuts (Ctrl+U, F12, Ctrl+Shift+I/J/C, Right-Click)
  // and immediately show "LOGIN DI UNYIL4D" notice overlay
  useEffect(() => {
    const triggerLockNotice = () => {
      setShowLockNotice(true);
    };

    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      triggerLockNotice();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const isCtrlOrMeta = e.ctrlKey || e.metaKey;

      const isBlockedShortcut =
        e.key === 'F12' ||
        (isCtrlOrMeta && key === 'u') ||
        (isCtrlOrMeta && key === 's') ||
        (isCtrlOrMeta && e.shiftKey && (key === 'i' || key === 'j' || key === 'c')) ||
        (e.metaKey && e.altKey && (key === 'i' || key === 'j' || key === 'u' || key === 'c'));

      if (isBlockedShortcut) {
        e.preventDefault();
        e.stopPropagation();
        triggerLockNotice();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown, true);
    };
  }, []);

  const activeDateKey = wibClock.dateKey;

  const predictions = useMemo(
    () => getPredictionsForDate(activeDateKey),
    [activeDateKey]
  );

  const filteredPredictions = useMemo(() => {
    if (marketFilter === 'ALL') return predictions;
    return predictions.filter((p) => p.marketId === marketFilter);
  }, [predictions, marketFilter]);

  const activeDateUpper = formatDateKeyIndonesianUpper(activeDateKey);
  const activeDayName = getDayNameFromDateKey(activeDateKey);

  return (
    <div className="relative min-h-screen select-none text-white">
      {/* Flying Astronauts + Waving Flags + Slow Twinkling Starlight */}
      <SpaceBackground />

      {/* Top Navigation Bar (Strict 3-Zone Contract) */}
      <header className="sticky top-0 z-30 border-b border-purple-400/25 bg-[#0D0B18]/90 backdrop-blur-md shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-3 sm:px-6">
          {/* Zone 1: Brand Lockup */}
          <a
            href="#top"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-purple-400"
          >
            {!logoError ? (
              <img
                src={LOGO_URL}
                alt="UNYIL4D"
                draggable={false}
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-9 w-auto max-w-[170px] object-contain"
              />
            ) : (
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                UNYIL4D
              </span>
            )}
          </a>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-200">
            <a
              href="#pasaran"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-purple-300"
            >
              Pasaran
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap shrink-0 transition-colors hover:text-emerald-300"
            >
              WhatsApp
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <a
              href={LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2 text-sm font-bold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors hover:bg-[#6D28D9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
            >
              <span>LOGIN</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10 mx-auto max-w-[1200px] px-4 pt-8 pb-20 sm:px-6 sm:pt-10">
        {/* Balanced Hero + Full Undistorted Banner */}
        <section className="mb-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Hero Title, Schedule & Actions */}
          <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-[24px] border border-purple-300/35 bg-[#1B0930]/78 p-6 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.45),inset_0_1px_12px_rgba(255,255,255,0.12)] sm:p-8 lg:col-span-7">
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-purple-400/40 via-[#58ABBA]/70 to-purple-400/40"
              aria-hidden="true"
            />
            <div className="pt-1">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-purple-200 tabular-nums sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#58ABBA]" />
                  <span>{wibClock.timeStr} WIB</span>
                </span>
                <span aria-hidden="true" className="text-purple-400/50">·</span>
                <span>
                  {wibClock.dayName}, {wibClock.formattedDateUpper}
                </span>
              </div>

              <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12] [text-wrap:balance]">
                PREDIKSI TOGEL HARIAN UNYIL4D
              </h1>

              {/* Compact 6-Market Result Schedule Grid */}
              <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {MARKETS.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      setMarketFilter(m.id);
                      document.getElementById('pasaran')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="flex flex-col items-start rounded-xl border border-purple-300/25 bg-[#120622]/70 px-3.5 py-2.5 text-left transition-colors hover:border-purple-300/60 hover:bg-purple-600/30"
                  >
                    <span className="flex items-center gap-1.5 font-display text-xs font-bold text-white">
                      <span
                        className="inline-block h-2 w-2 rounded-full"
                        style={{ backgroundColor: m.accentColor }}
                        aria-hidden="true"
                      />
                      <span>{m.name}</span>
                    </span>
                    <span className="mt-1 font-mono text-xs font-semibold text-[#A5F3FC] tabular-nums">
                      {m.drawTimeWib}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-7 py-2.5 text-sm font-bold text-white whitespace-nowrap shadow-sm transition-colors hover:from-[#6D28D9] hover:to-[#9333EA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
              >
                <span>LOGIN</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-emerald-400/50 bg-emerald-600 px-6 py-2.5 text-sm font-bold text-white whitespace-nowrap shadow-sm transition-colors hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Resmi</span>
              </a>
            </div>
          </div>

          {/* Right: Crisp Full Banner (Zero Distortion, Zero Cropping) */}
          <div className="lg:col-span-5">
            <a
              href={BANNER_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-full w-full items-center justify-center overflow-hidden rounded-[24px] border-2 border-[#C4B5FD] bg-[#1E0A33] shadow-[0_12px_36px_rgba(124,58,237,0.22)] transition-all duration-200 hover:border-[#8B5CF6] focus-visible:outline-2 focus-visible:outline-[#7C3AED]"
            >
              {!bannerError ? (
                <img
                  src={BANNER_IMG}
                  alt="Banner Promo Resmi UNYIL4D"
                  draggable={false}
                  referrerPolicy="no-referrer"
                  onError={() => setBannerError(true)}
                  className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
              ) : (
                <div className="flex min-h-[300px] w-full flex-col items-center justify-center bg-gradient-to-r from-[#5B21B6] via-[#7C3AED] to-[#A855F7] p-8 text-center">
                  <span className="font-display text-3xl font-extrabold tracking-tight text-white">
                    UNYIL4D OFFICIAL
                  </span>
                </div>
              )}
            </a>
          </div>
        </section>

        {/* Markets Cards Section */}
        <section id="pasaran" className="scroll-mt-24 pt-10">
          <div className="border-b border-white/15 pb-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Prediksi Pasaran · {activeDayName}, {activeDateUpper}
            </h2>
          </div>

          {/* Segmented Filter Control for 6 Markets */}
          <div
            className="mt-5 flex flex-wrap items-center gap-1.5 rounded-2xl border border-purple-300/35 bg-[#1B0930]/78 p-1.5 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
            role="tablist"
            aria-label="Filter pasaran togel"
          >
            <button
              type="button"
              role="tab"
              aria-selected={marketFilter === 'ALL'}
              onClick={() => setMarketFilter('ALL')}
              className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                marketFilter === 'ALL'
                  ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-xs'
                  : 'text-purple-100/90 hover:bg-purple-500/25 hover:text-white'
              }`}
            >
              Semua Pasaran (6)
            </button>
            {MARKETS.map((m) => (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={marketFilter === m.id}
                onClick={() => setMarketFilter(m.id)}
                className={`min-h-[38px] rounded-xl px-3.5 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                  marketFilter === m.id
                    ? 'bg-gradient-to-r from-[#7C3AED] to-[#A855F7] text-white shadow-xs'
                    : 'text-purple-100/90 hover:bg-purple-500/25 hover:text-white'
                }`}
              >
                {m.name}
              </button>
            ))}
          </div>

          {/* Prediction Cards Grid */}
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredPredictions.map((prediction) => {
              const meta = MARKETS.find((m) => m.id === prediction.marketId);
              return (
                <MarketCard
                  key={`${activeDateKey}-${prediction.marketId}`}
                  prediction={prediction}
                  accentColor={meta?.accentColor ?? '#7C3AED'}
                />
              );
            })}
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-10 border-t border-purple-400/25 bg-[#0D0B18]/90 py-8 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="text-sm font-bold text-white">
            UNYIL4D
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-semibold">
            <a
              href={LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-300 hover:text-white whitespace-nowrap"
            >
              LOGIN
            </a>
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:text-emerald-300 whitespace-nowrap"
            >
              WhatsApp UNYIL4D
            </a>
          </div>
        </div>
      </footer>

      {/* Protection Modal when Inspect / Ctrl+U / Right-Click is triggered */}
      {showLockNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#090612]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lock-notice-title"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-purple-300/45 bg-[#1B0930]/95 p-7 text-center shadow-2xl backdrop-blur-md">
            <button
              type="button"
              onClick={() => setShowLockNotice(false)}
              aria-label="Tutup pemberitahuan"
              className="absolute top-3.5 right-3.5 rounded-lg p-1.5 text-purple-200 transition-colors hover:bg-purple-500/25 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-purple-600/35 text-purple-200 ring-1 ring-purple-300/40">
              <Lock className="h-7 w-7" />
            </div>

            <h2
              id="lock-notice-title"
              className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white"
            >
              LOGIN DI UNYIL4D
            </h2>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <a
                href={LOGIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#A855F7] px-6 py-2.5 text-sm font-bold text-white transition-colors hover:from-[#6D28D9] hover:to-[#9333EA]"
              >
                <span>LOGIN</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => setShowLockNotice(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-purple-300/35 bg-purple-500/20 px-5 py-2.5 text-sm font-semibold text-purple-100 transition-colors hover:bg-purple-500/35"
              >
                Kembali
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

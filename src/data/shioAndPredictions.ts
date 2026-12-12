export type ShioName =
  | 'ULAR'
  | 'NAGA'
  | 'KELINCI'
  | 'HARIMAU'
  | 'KERBAU'
  | 'TIKUS'
  | 'BABI'
  | 'ANJING'
  | 'AYAM'
  | 'MONYET'
  | 'KAMBING'
  | 'KUDA';

export interface ShioEntry {
  name: ShioName;
  numbers: string[];
}

export const SHIO_TABLE: ShioEntry[] = [
  { name: 'ULAR', numbers: ['01', '13', '25', '37', '49', '61', '73', '85', '97'] },
  { name: 'NAGA', numbers: ['02', '14', '26', '38', '50', '62', '74', '86', '98'] },
  { name: 'KELINCI', numbers: ['03', '15', '27', '39', '51', '63', '75', '87', '99'] },
  { name: 'HARIMAU', numbers: ['04', '16', '28', '40', '52', '64', '76', '88', '00'] },
  { name: 'KERBAU', numbers: ['05', '17', '29', '41', '53', '65', '77', '89'] },
  { name: 'TIKUS', numbers: ['06', '18', '30', '42', '54', '66', '78', '90'] },
  { name: 'BABI', numbers: ['07', '19', '31', '43', '55', '67', '79', '91'] },
  { name: 'ANJING', numbers: ['08', '20', '32', '44', '56', '68', '80', '92'] },
  { name: 'AYAM', numbers: ['09', '21', '33', '45', '57', '69', '81', '93'] },
  { name: 'MONYET', numbers: ['10', '22', '34', '46', '58', '70', '82', '94'] },
  { name: 'KAMBING', numbers: ['11', '23', '35', '47', '59', '71', '83', '95'] },
  { name: 'KUDA', numbers: ['12', '24', '36', '48', '60', '72', '84', '96'] },
];

export const SHIO_BY_NUMBER: Record<string, ShioName> = SHIO_TABLE.reduce(
  (acc, entry) => {
    for (const num of entry.numbers) {
      acc[num] = entry.name;
    }
    return acc;
  },
  {} as Record<string, ShioName>
);

export function getShioByNumber(twoDigit: string): ShioName | null {
  const padded = twoDigit.trim().padStart(2, '0').slice(-2);
  return SHIO_BY_NUMBER[padded] ?? null;
}

export function getNumbersForShio(shio: ShioName): string[] {
  return SHIO_TABLE.find((s) => s.name === shio)?.numbers ?? [];
}

export type MarketId =
  | 'SIDNEY'
  | 'SINGAPORE'
  | 'MALAYSIA'
  | 'MACAU'
  | 'HONGKONG'
  | 'HK_SIANG';

export interface MarketMeta {
  id: MarketId;
  name: string;
  label: string;
  drawTimeWib: string;
  accentColor: string;
}

export const MARKETS: MarketMeta[] = [
  { id: 'SIDNEY', name: 'SIDNEY', label: 'Pasaran Sidney', drawTimeWib: '13:50 WIB', accentColor: '#F59E0B' },
  { id: 'SINGAPORE', name: 'SINGAPORE', label: 'Pasaran Singapore', drawTimeWib: '17:45 WIB', accentColor: '#10B981' },
  { id: 'MALAYSIA', name: 'MALAYSIA', label: 'Pasaran Malaysia', drawTimeWib: '19:00 WIB', accentColor: '#38BDF8' },
  { id: 'MACAU', name: 'MACAU', label: 'Pasaran Macau', drawTimeWib: '22:00 WIB', accentColor: '#F43F5E' },
  { id: 'HONGKONG', name: 'HONGKONG', label: 'Pasaran Hongkong', drawTimeWib: '23:00 WIB', accentColor: '#A855F7' },
  { id: 'HK_SIANG', name: 'HK SIANG', label: 'Pasaran HK Siang', drawTimeWib: '11:00 WIB', accentColor: '#FB923C' },
];

export interface MarketPrediction {
  marketId: MarketId;
  marketName: string;
  drawTimeWib: string;
  dateStrId: string;
  angkaMain: string[];
  colokBebas: [string, string];
  angkaPanas: [string, string, string];
  shio: ShioName;
  top2D: string[]; // 9 numbers (3 rows x 3 cols)
}

const INDONESIAN_MONTHS = [
  'JANUARI',
  'FEBRUARI',
  'MARET',
  'APRIL',
  'MEI',
  'JUNI',
  'JULI',
  'AGUSTUS',
  'SEPTEMBER',
  'OKTOBER',
  'NOVEMBER',
  'DESEMBER',
];

const INDONESIAN_DAYS = [
  'Minggu',
  'Senin',
  'Selasa',
  'Rabu',
  'Kamis',
  'Jumat',
  'Sabtu',
];

export interface WibClockState {
  dateKey: string; // YYYY-MM-DD in Asia/Jakarta
  formattedDateUpper: string; // e.g. 12 DESEMBER 2026
  dayName: string; // e.g. Sabtu
  timeStr: string; // HH:MM:SS
  secondsToMidnight: number;
  countdownStr: string; // HH:MM:SS
}

export function getWibClockState(now: Date = new Date()): WibClockState {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const getPart = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((p) => p.type === type)?.value ?? '00';

  const year = Number(getPart('year'));
  const month = Number(getPart('month'));
  const day = Number(getPart('day'));
  let hour = Number(getPart('hour'));
  if (hour === 24) hour = 0;
  const minute = Number(getPart('minute'));
  const second = Number(getPart('second'));

  const dateKey = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const formattedDateUpper = `${day} ${INDONESIAN_MONTHS[month - 1]} ${year}`;
  const timeStr = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}`;

  // Calculate weekday reliably for the Jakarta calendar date
  const utcCalendar = new Date(Date.UTC(year, month - 1, day));
  const dayName = INDONESIAN_DAYS[utcCalendar.getUTCDay()];

  const elapsedSecondsToday = hour * 3600 + minute * 60 + second;
  const secondsToMidnight = Math.max(0, 86400 - elapsedSecondsToday);
  const ch = Math.floor(secondsToMidnight / 3600);
  const cm = Math.floor((secondsToMidnight % 3600) / 60);
  const cs = secondsToMidnight % 60;
  const countdownStr = `${String(ch).padStart(2, '0')}:${String(cm).padStart(2, '0')}:${String(cs).padStart(2, '0')}`;

  return {
    dateKey,
    formattedDateUpper,
    dayName,
    timeStr,
    secondsToMidnight,
    countdownStr,
  };
}

export function shiftDateKey(dateKey: string, deltaDays: number): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const ny = dt.getUTCFullYear();
  const nm = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const nd = String(dt.getUTCDate()).padStart(2, '0');
  return `${ny}-${nm}-${nd}`;
}

export function formatDateKeyIndonesianUpper(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  return `${d} ${INDONESIAN_MONTHS[m - 1]} ${y}`;
}

export function getDayNameFromDateKey(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return INDONESIAN_DAYS[dt.getUTCDay()];
}

// Exact seed data for 12 DESEMBER 2026 (2026-12-12)
const SEED_2026_12_12: Record<MarketId, Omit<MarketPrediction, 'dateStrId' | 'drawTimeWib'>> = {
  SIDNEY: {
    marketId: 'SIDNEY',
    marketName: 'SIDNEY',
    angkaMain: ['0', '9', '4', '7'],
    colokBebas: ['9', '7'],
    angkaPanas: ['70', '40', '94'],
    shio: 'KAMBING',
    top2D: ['47', '36', '29', '40', '54', '70', '20', '23', '73'],
  },
  SINGAPORE: {
    marketId: 'SINGAPORE',
    marketName: 'SINGAPORE',
    angkaMain: ['4', '3', '6', '0'],
    colokBebas: ['0', '3'],
    angkaPanas: ['30', '64', '43'],
    shio: 'KUDA',
    top2D: ['37', '84', '48', '66', '30', '83', '90', '79', '84'],
  },
  MALAYSIA: {
    marketId: 'MALAYSIA',
    marketName: 'MALAYSIA',
    angkaMain: ['6', '3', '1', '9'],
    colokBebas: ['3', '9'],
    angkaPanas: ['39', '63', '13'],
    shio: 'BABI',
    top2D: ['90', '23', '98', '41', '97', '06', '07', '16', '13'],
  },
  MACAU: {
    marketId: 'MACAU',
    marketName: 'MACAU',
    angkaMain: ['8', '6', '5', '1'],
    colokBebas: ['5', '8'],
    angkaPanas: ['61', '58', '56'],
    shio: 'KELINCI',
    top2D: ['87', '29', '13', '73', '53', '48', '81', '36', '94'],
  },
  HONGKONG: {
    marketId: 'HONGKONG',
    marketName: 'HONGKONG',
    angkaMain: ['7', '5', '8', '2'],
    colokBebas: ['8', '2'],
    angkaPanas: ['58', '28', '72'],
    shio: 'MONYET',
    top2D: ['04', '23', '55', '88', '79', '87', '32', '86', '54'],
  },
  HK_SIANG: {
    marketId: 'HK_SIANG',
    marketName: 'HK SIANG',
    angkaMain: ['4', '0', '6', '8'],
    colokBebas: ['6', '4'],
    angkaPanas: ['80', '46', '60'],
    shio: 'ANJING',
    top2D: ['09', '54', '86', '83', '64', '74', '82', '02', '47'],
  },
};

// Deterministic FNV-1a + Mulberry32 PRNG so each WIB date produces consistent,
// unique predictions per market, synchronized with the Shio table.
function hashSeed(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createPrng(seed: number) {
  let a = seed >>> 0;
  return function next(): number {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffleWithPrng<T>(items: T[], rand: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function getPredictionsForDate(dateKey: string): MarketPrediction[] {
  const dateStrId = formatDateKeyIndonesianUpper(dateKey);

  if (dateKey === '2026-12-12') {
    return MARKETS.map((meta) => {
      const seed = SEED_2026_12_12[meta.id];
      return {
        ...seed,
        drawTimeWib: meta.drawTimeWib,
        dateStrId,
      };
    });
  }

  // Deterministic rotation for any other WIB calendar date
  const dayRand = createPrng(hashSeed(`UNYIL4D_DAY_${dateKey}`));
  const rotatedShios = shuffleWithPrng(
    SHIO_TABLE.map((s) => s.name),
    dayRand
  );

  return MARKETS.map((meta, marketIdx) => {
    const rand = createPrng(hashSeed(`UNYIL4D_${dateKey}_${meta.id}`));

    // Pick a distinct Shio for this market from the daily shuffled pool
    const shio = rotatedShios[marketIdx % rotatedShios.length];
    const shioNumbers = getNumbersForShio(shio);

    // Pick 1 anchor 2D number from today's Shio so its digits influence Angka Main
    const anchorShioNum = shioNumbers[Math.floor(rand() * shioNumbers.length)];
    const anchorDigits = [anchorShioNum[0], anchorShioNum[1]];

    // Build 4 distinct digits for Angka Main including at least one anchor digit
    const allDigits = shuffleWithPrng(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'], rand);
    const mainSet: string[] = [];
    for (const d of anchorDigits) {
      if (!mainSet.includes(d)) mainSet.push(d);
    }
    for (const d of allDigits) {
      if (mainSet.length >= 4) break;
      if (!mainSet.includes(d)) mainSet.push(d);
    }
    const angkaMain = shuffleWithPrng(mainSet, rand);

    // Colok Bebas: 2 distinct digits taken from Angka Main
    const cbPick = shuffleWithPrng(angkaMain, rand);
    const colokBebas: [string, string] = [cbPick[0], cbPick[1]];

    // Angka Panas: 3 strong 2D combinations (1 from Shio + 2 formed from Angka Main pairs)
    const panasPool: string[] = [];
    const shioFromMain = shioNumbers.find(
      (n) => angkaMain.includes(n[0]) || angkaMain.includes(n[1])
    );
    panasPool.push(shioFromMain ?? anchorShioNum);

    const digitPairs: string[] = [];
    for (let i = 0; i < angkaMain.length; i++) {
      for (let j = 0; j < angkaMain.length; j++) {
        if (i !== j) {
          digitPairs.push(`${angkaMain[i]}${angkaMain[j]}`);
        }
      }
    }
    for (const pair of shuffleWithPrng(digitPairs, rand)) {
      if (panasPool.length >= 3) break;
      if (!panasPool.includes(pair)) panasPool.push(pair);
    }
    const angkaPanas: [string, string, string] = [panasPool[0], panasPool[1], panasPool[2]];

    // TOP 2D: 9 distinct 2D numbers, with 3 guaranteed directly from the active Shio table
    // and 6 built from Angka Main combinations / strong 2D pool
    const top2DSet: string[] = [];
    const pickedShioNums = shuffleWithPrng(shioNumbers, rand).slice(0, 3);
    for (const n of pickedShioNums) {
      if (!top2DSet.includes(n)) top2DSet.push(n);
    }

    for (const pair of shuffleWithPrng(digitPairs, rand)) {
      if (top2DSet.length >= 7) break;
      if (!top2DSet.includes(pair)) top2DSet.push(pair);
    }

    // Fill remaining slots with distinct 2D numbers (00-99)
    while (top2DSet.length < 9) {
      const candidate = String(Math.floor(rand() * 100)).padStart(2, '0');
      if (!top2DSet.includes(candidate)) {
        top2DSet.push(candidate);
      }
    }

    const top2D = shuffleWithPrng(top2DSet, rand);

    return {
      marketId: meta.id,
      marketName: meta.name,
      drawTimeWib: meta.drawTimeWib,
      dateStrId,
      angkaMain,
      colokBebas,
      angkaPanas,
      shio,
      top2D,
    };
  });
}

export function formatPredictionForClipboard(p: MarketPrediction): string {
  return [
    `PREDIKSI TOGEL ${p.marketName} ${p.dateStrId}`,
    ``,
    `ANGKA MAIN : ${p.angkaMain.join(' ')}`,
    `COLOK BEBAS : ${p.colokBebas[0]} / ${p.colokBebas[1]}`,
    `ANGKA PANAS : ${p.angkaPanas.join(' ')}`,
    `SHIO : ${p.shio}`,
    ``,
    `TOP 2D`,
    `${p.top2D.slice(0, 3).join(' ')}`,
    `${p.top2D.slice(3, 6).join(' ')}`,
    `${p.top2D.slice(6, 9).join(' ')}`,
  ].join('\n');
}

import { createWorker } from "tesseract.js";

const TESSERACT_VERSION = "7.0.0";
const CORE_PATH = `https://cdn.jsdelivr.net/npm/tesseract.js-core@${TESSERACT_VERSION}/`;
const WORKER_PATH = `https://cdn.jsdelivr.net/npm/tesseract.js@v${TESSERACT_VERSION}/dist/worker.min.js`;
const LANG_PATH = "https://cdn.jsdelivr.net/npm/@tesseract.js-data/ara/4.0.0_best_int";

export interface GuardianIdentityInput {
  firstName: string;
  lastName: string;
  cin: string;
}

export interface GuardianIdentityMatch {
  firstName: boolean;
  lastName: boolean;
  cin: boolean | null;
}

export async function recognizeIdCardText(image: File): Promise<string> {
  const worker = await createWorker(["ara", "fra"], 1, {
    workerPath: WORKER_PATH,
    corePath: CORE_PATH,
    langPath: LANG_PATH,
  });
  try {
    const { data } = await worker.recognize(image);
    return data.text;
  } finally {
    await worker.terminate();
  }
}

export function normalizeForComparison(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670]/g, "")
    .replace(/[\u0660-\u0669]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
    .replace(/[\u06f0-\u06f9]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .toLowerCase();
}

function levenshtein(a: string, b: string): number {
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    let previous = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const current = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));
      previous = current;
    }
  }
  return row[b.length];
}

function allowedDistance(word: string): number {
  if (word.length <= 3) return 0;
  if (word.length <= 6) return 1;
  return 2;
}

function nameMatches(text: string, name: string): boolean {
  const tokens = normalizeForComparison(text).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  const words = normalizeForComparison(name).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  if (words.length === 0) return false;

  return words.every((word) =>
    tokens.some((token) => levenshtein(token, word) <= allowedDistance(word)),
  );
}

function cinMatches(text: string, cin: string): boolean {
  const compact = (value: string) => normalizeForComparison(value).replace(/[^\p{L}\p{N}]/gu, "").toUpperCase();
  const expected = compact(cin);
  return expected.length > 0 && compact(text).includes(expected);
}

export function compareGuardianIdentity(text: string, input: GuardianIdentityInput): GuardianIdentityMatch {
  return {
    firstName: nameMatches(text, input.firstName),
    lastName: nameMatches(text, input.lastName),
    cin: input.cin.trim() ? cinMatches(text, input.cin) : null,
  };
}

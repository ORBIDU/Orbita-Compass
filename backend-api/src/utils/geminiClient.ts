import axios from 'axios';

export interface GeminiCallOptions {
  model?: string;
  timeoutMs?: number;
}

const PLACEHOLDER_KEYS = new Set(['your_gemini_api_key_here']);
const DEFAULT_GEMINI_MODELS = ['gemini-3.5-flash-lite', 'gemini-3.6-flash', 'gemini-3.8-flash'];
const RATE_LIMIT_COOLDOWN_MS = 60_000; // 1 menit
const INVALID_KEY_COOLDOWN_MS = 10 * 60_000; // 10 menit

// State in-memory (best-effort untuk serverless warm instance).
let nextStartIndex = 0;
const keyCooldownUntil = new Map<string, number>();

function parseKeyList(raw: string | undefined): string[] {
  if (!raw) return [];
  return raw
    .split(/[\s,;]+/)
    .map((item) => item.trim().replace(/^["']|["']$/g, ''))
    .filter((item) => item.length > 0 && !PLACEHOLDER_KEYS.has(item));
}

/**
 * Mengambil daftar API key Gemini unik dari env:
 * - `GEMINI_API_KEYS` (dipisah koma / spasi / baris baru)
 * - `GEMINI_API_KEY` (mendukung 1 key atau dipisah koma)
 * - `GOOGLE_API_KEY` (fallback, mendukung 1 key atau dipisah koma)
 */
export function getGeminiApiKeys(): string[] {
  const combined = [
    ...parseKeyList(process.env.GEMINI_API_KEYS),
    ...parseKeyList(process.env.GEMINI_API_KEY),
    ...parseKeyList(process.env.GOOGLE_API_KEY),
  ];
  return Array.from(new Set(combined));
}

export function hasGeminiApiKey(): boolean {
  return getGeminiApiKeys().length > 0;
}

export function getGeminiModels(override?: string): string[] {
  const envModels = parseKeyList(process.env.GEMINI_MODELS);
  const combined = [
    ...(override ? [override.trim()] : []),
    ...(process.env.GEMINI_MODEL ? [process.env.GEMINI_MODEL.trim()] : []),
    ...envModels,
    ...DEFAULT_GEMINI_MODELS,
  ].filter(Boolean);
  return Array.from(new Set(combined));
}

export function getGeminiModel(override?: string): string {
  return getGeminiModels(override)[0];
}

function getOrderedCandidates(keys: string[]): { key: string; index: number }[] {
  const now = Date.now();
  const start = nextStartIndex % keys.length;
  nextStartIndex = (start + 1) % keys.length;

  const rotated = keys.map((_, offset) => {
    const index = (start + offset) % keys.length;
    return { key: keys[index], index };
  });

  const active = rotated.filter(({ key }) => (keyCooldownUntil.get(key) ?? 0) <= now);
  const cooling = rotated.filter(({ key }) => (keyCooldownUntil.get(key) ?? 0) > now);
  // Dahulukan key aktif; key yang sedang cooldown tetap dicoba terakhir bila semua sedang cooldown.
  return [...active, ...cooling];
}

export function isGeminiKeyError(error: any): boolean {
  const status = error?.response?.status;
  const msg = String(error?.response?.data?.error?.message || '').toLowerCase();
  return status === 401 || status === 403 || msg.includes('api key') || msg.includes('api_key');
}

function shouldFailover(error: any): boolean {
  const status = error?.response?.status;
  if (isGeminiKeyError(error)) return true;
  if (status === 429) return true;
  if (typeof status === 'number' && status >= 500) return true;
  // Error jaringan / timeout tanpa respons HTTP dari Google.
  if (!error?.response) return true;
  return false;
}

/**
 * Memanggil endpoint Gemini `generateContent` dengan rotasi round-robin dan
 * failover otomatis antar API key. Key selalu dikirim lewat header
 * `x-goog-api-key` dan tidak pernah dicetak ke log.
 */
export async function callGeminiGenerateContent(body: Record<string, any>, options: GeminiCallOptions = {}) {
  const keys = getGeminiApiKeys();
  if (keys.length === 0) {
    const err: any = new Error('GEMINI_API_KEY tidak tersedia');
    err.code = 'GEMINI_NOT_CONFIGURED';
    throw err;
  }

  const models = getGeminiModels(options.model);
  const timeout = options.timeoutMs ?? 20_000;
  const maxTotalMs = Math.max(timeout, 30_000);
  const deadline = Date.now() + maxTotalMs;
  const baseUrl = (process.env.GEMINI_API_BASE_URL || 'https://generativelanguage.googleapis.com').replace(/\/+$/, '');
  const candidates = getOrderedCandidates(keys);

  let lastError: any = null;
  for (let mIdx = 0; mIdx < models.length; mIdx++) {
    const model = models[mIdx];
    const url = `${baseUrl}/v1beta/models/${model}:generateContent`;
    let modelNotFound = false;

    for (let attempt = 0; attempt < candidates.length; attempt++) {
      const remaining = deadline - Date.now();
      if (attempt > 0 && remaining < 3_000) break;

      const { key, index } = candidates[attempt];
      try {
        const response = await axios.post(url, body, {
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
          timeout: Math.max(3_000, Math.min(timeout, remaining)),
        });
        keyCooldownUntil.delete(key);
        return response;
      } catch (error: any) {
        lastError = error;
        const status = error?.response?.status;
        const code = isGeminiKeyError(error) ? 'INVALID_API_KEY' : status || error?.code || 'unknown';

        if (status === 404) {
          modelNotFound = true;
          if (mIdx < models.length - 1) {
            console.warn(`Gemini model fallback: '${model}' tidak tersedia (404), mencoba '${models[mIdx + 1]}'.`);
            break;
          }
          throw error;
        }

        if (isGeminiKeyError(error)) {
          keyCooldownUntil.set(key, Date.now() + INVALID_KEY_COOLDOWN_MS);
        } else if (status === 429) {
          keyCooldownUntil.set(key, Date.now() + RATE_LIMIT_COOLDOWN_MS);
        }

        if (attempt < candidates.length - 1 && shouldFailover(error)) {
          console.warn(`Gemini failover: key #${index + 1}/${keys.length} gagal (${code}), mencoba key berikutnya.`);
          continue;
        }
        throw error;
      }
    }

    if (!modelNotFound) break;
  }

  throw lastError;
}

/** Hanya untuk pengujian unit: mereset status cooldown dan indeks rotasi. */
export function __resetGeminiClientStateForTest() {
  nextStartIndex = 0;
  keyCooldownUntil.clear();
}

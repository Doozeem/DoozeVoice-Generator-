/**
 * Konfigurasi Global Aplikasi
 * 
 * API Key diambil dari environment variable (process.env.API_KEY).
 * Jangan menyimpan API Key secara hardcoded di sini jika kode akan dipublikasikan ke repo publik.
 */

export const GEMINI_API_KEY = process.env.API_KEY;

if (!GEMINI_API_KEY) {
  console.warn("Peringatan: API Key Gemini tidak ditemukan. Pastikan process.env.API_KEY telah diatur.");
}

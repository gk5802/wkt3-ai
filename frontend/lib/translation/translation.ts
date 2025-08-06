export const languages = [
  "en",
  "es",
  "fr",
  "de",
  "zh",
  "hi",
  "ar",
  "ru",
  "pt",
  "ja",
];

export function translate(text: string, lang: string): string {
  // 🔧 Editable: Add real translation logic later
  return `[${lang}] ${text}`;
}

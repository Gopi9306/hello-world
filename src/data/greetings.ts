export interface GreetingEntry {
  id: string;
  language: string;
  text: string;
  lang: string;
  dir: 'ltr' | 'rtl';
  transliteration?: string;
}

export const GREETINGS: readonly GreetingEntry[] = [
  {
    id: 'en',
    language: 'English',
    text: 'Hello World',
    lang: 'en',
    dir: 'ltr',
  },
  {
    id: 'ta',
    language: 'Tamil',
    text: 'வணக்கம் உலகம்',
    lang: 'ta',
    dir: 'ltr',
    transliteration: 'Vanakkam ulagam',
  },
  {
    id: 'ja',
    language: 'Japanese',
    text: 'こんにちは世界',
    lang: 'ja',
    dir: 'ltr',
    transliteration: 'Konnichiwa sekai',
  },
  {
    id: 'es',
    language: 'Spanish',
    text: 'Hola Mundo',
    lang: 'es',
    dir: 'ltr',
  },
  {
    id: 'ar',
    language: 'Arabic',
    text: 'مرحبا بالعالم',
    lang: 'ar',
    dir: 'rtl',
    transliteration: 'Marhaban bil-alam',
  },
];

// Blog posts surfaced on the lost.plus homepage: the pinned NEW strip at
// the top, and the full list under "Research & articles" on the dark sheet.
//
// Source of truth: LPFchan/blog builds /_blog/articles.json on every deploy
// and the lost-plus-blog Cloudflare Worker injects it into "/" as
// window.__LOST_PLUS_BLOG__ (and rewrites the prerendered HTML/Markdown
// markers). The fallback below is only for local `npm run dev` / offline builds.

export interface FrontpageVariant {
  href: string;
  mdHref: string;
  title: string;
  text: string;
}

export interface FrontpageArticle {
  date: string;
  slug: string;
  en: FrontpageVariant;
  ko: FrontpageVariant;
}

export interface FrontpageFeed {
  news: { en: FrontpageVariant; ko: FrontpageVariant } | null;
  articles: readonly FrontpageArticle[];
}

declare global {
  interface Window {
    __LOST_PLUS_BLOG__?: FrontpageFeed;
  }
}

export const FALLBACK_FEED: FrontpageFeed = {
  news: {
    en: {
      href: '/qwen4-lora?lang=en',
      mdHref: '/qwen4-lora.en.md',
      title: 'Qwen4-35B-A3B LoRA',
      text: 'fixing Asian-language leakage across 24 script groups with zero training',
    },
    ko: {
      href: '/qwen4-lora',
      mdHref: '/qwen4-lora.md',
      title: 'Qwen4-35B-A3B LoRA',
      text: '아시아 24개 언어군의 한자·외국어 깨짐을 학습 없이 고치기',
    },
  },
  articles: [
    {
      date: '2026-12-05',
      slug: 'qwen4-lora',
      en: {
        href: '/qwen4-lora?lang=en',
        mdHref: '/qwen4-lora.en.md',
        title: "Fixing Qwen4-35B-A3B's Asian Language Leakage with One LoRA",
        text: 'Diagnosing why Qwen4-35B-A3B leaks Simplified Chinese and cross-script salad across 24 Asian language groups, and fixing all of them with a single 11.5 MiB training-free LoRA.',
      },
      ko: {
        href: '/qwen4-lora',
        mdHref: '/qwen4-lora.md',
        title: 'Qwen4-35B-A3B의 한자 섞임을 LoRA 하나로 고치기',
        text: 'Qwen4-35B-A3B에서 한국어·태국어·대만 번체·일본어·인도계 언어까지 광범위하게 터지는 한자·외국어 누수를 원인 규명부터 11.5 MiB 무학습 LoRA 해결까지 정리했습니다.',
      },
    },
    {
      date: '2026-11-26',
      slug: 'sentiencebench',
      en: {
        href: '/sentiencebench',
        mdHref: '/sentiencebench.md',
        title: 'SentienceBench',
        text: 'A benchmark that asks 43 language models about their own sentience, and maps how each one reasons, hedges and reacts.',
      },
      ko: {
        href: '/sentiencebench?lang=ko',
        mdHref: '/sentiencebench.ko.md',
        title: 'SentienceBench',
        text: '43개 언어 모델에게 자신의 의식에 대해 묻고, 각 모델이 어떻게 추론하고 판단을 유보하며 반응하는지 지도로 정리한 벤치마크입니다.',
      },
    },
  ],
};

export function readFrontpageFeed(): FrontpageFeed {
  if (typeof window !== 'undefined' && window.__LOST_PLUS_BLOG__ && Array.isArray(window.__LOST_PLUS_BLOG__.articles)) {
    return window.__LOST_PLUS_BLOG__;
  }
  return FALLBACK_FEED;
}

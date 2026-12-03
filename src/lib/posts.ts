// Loads the bilingual posts from src/content/posts/{fa,en}/*.md
import type { MarkdownInstance } from 'astro';

export type PostMeta = {
  lang: 'fa' | 'en';
  part: number;
  slug: string;
  chapter?: string;
  date: string;
  series: string;
  title: string;
  summary: string;
  tags: string[];
};

export type Post = MarkdownInstance<PostMeta> & { meta: PostMeta };

const modules = import.meta.glob<MarkdownInstance<PostMeta>>('../content/posts/*/*.md', { eager: true });

const all: Post[] = Object.values(modules)
  .map((m) => ({ ...m, meta: m.frontmatter }))
  .sort((a, b) => b.meta.part - a.meta.part);

export const postsByLang = (lang: 'fa' | 'en') => all.filter((p) => p.meta.lang === lang);

export const findPost = (lang: 'fa' | 'en', slug: string) => all.find((p) => p.meta.lang === lang && p.meta.slug === slug);

export const faDigits = (s: string | number) => String(s).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);

const faMonths = ['ژانویه', 'فوریه', 'مارس', 'آوریل', 'مه', 'ژوئن', 'ژوئیه', 'اوت', 'سپتامبر', 'اکتبر', 'نوامبر', 'دسامبر'];

export const formatDate = (iso: string, lang: 'fa' | 'en') => {
  const d = new Date(iso + 'T12:00:00Z');
  if (lang === 'en') return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  // Persian calendar date plus the Gregorian month name readers on LinkedIn are used to
  const shamsi = new Intl.DateTimeFormat('fa-IR-u-ca-persian', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
  return shamsi || `${faDigits(d.getUTCDate())} ${faMonths[d.getUTCMonth()]} ${faDigits(d.getUTCFullYear())}`;
};

export const SERIES = {
  fa: {
    name: 'از ریسرچ تا پروداکشن',
    blurb: 'سری‌ای درباره‌ی اینکه سیستم‌های LLM در دنیای واقعی چطور ساخته، ارزیابی و نگهداری می‌شن؛ از RAG و Agent تا ارزیابی و هزینه. هر قسمت یک سوال واقعی مصاحبه یا یک شکست واقعی پروداکشن رو باز می‌کنه و با منبع جلو می‌ره.',
  },
  en: {
    name: 'From Research to Production',
    blurb: 'A series on how LLM systems are built, evaluated and run in the real world, from RAG and agents to evaluation and cost. Each part takes a real interview question or a real production failure and works through it with sources. Originally written in Persian on LinkedIn.',
  },
};

export const readingMinutes = (post: Post) => {
  const words = post.rawContent().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / (post.meta.lang === 'fa' ? 170 : 220)));
};

export const CHAPTERS = [
  {
    key: 'foundations',
    fa: { name: 'پایه‌ها', blurb: 'از سوال‌های مصاحبه تا هزینه‌ی واقعی توکن در فارسی.' },
    en: { name: 'Foundations', blurb: 'From interview questions to the real cost of Persian tokens.' },
  },
  {
    key: 'rag',
    fa: { name: 'RAG در پروداکشن', blurb: 'از انتخاب Embedding و پایپ‌لاین سازمانی تا Guardrail، تناقض منابع و مانیتورینگ.' },
    en: { name: 'RAG in production', blurb: 'From choosing embeddings and building an enterprise pipeline to guardrails, conflicting sources and monitoring.' },
  },
  {
    key: 'agents',
    fa: { name: 'Agentها و ابزارها', blurb: 'Agentهای مقاوم در برابر خطا، معماری Multi-Agent، طراحی ابزار و MCP، و خروجی ساخت‌یافته.' },
    en: { name: 'Agents & tools', blurb: 'Crash-safe agents, multi-agent architecture, tool design with MCP, and structured outputs.' },
  },
] as const;

export type Pair = { part: number; slug: string; chapter: string; date: string; fa: Post; en?: Post };

// One entry per part, with both language versions side by side (Persian is the original).
export const pairs = (): Pair[] =>
  postsByLang('fa')
    .map((fa) => ({
      part: fa.meta.part,
      slug: fa.meta.slug,
      chapter: fa.meta.chapter ?? 'agents',
      date: fa.meta.date,
      fa,
      en: findPost('en', fa.meta.slug),
    }))
    .sort((a, b) => a.part - b.part);

import type { ArtKey } from '@/components/projects/ProjectArt';

export type Category = 'Data' | 'ML' | 'Infra' | 'Side';

export interface Project {
  slug?: string; // has its own page at /projects/<slug>
  href?: string; // or points somewhere else (internal page or external URL)
  title: string;
  text: string;
  category: Category;
  tags: string[];
  art: ArtKey;
}

export const projects: Project[] = [
  {
    href: '/work',
    title: 'Hydrotwin data platform',
    text: 'Real-time ingestion of sensor and underwater audio data, served by highly available backends.',
    category: 'Data',
    tags: ['Data', 'Azure'],
    art: 'hydrotwin',
  },
  {
    href: '/research',
    title: 'Multilingual visual grounding',
    text: '10 languages, 8M expressions, open weights.',
    category: 'ML',
    tags: ['ML', 'Research'],
    art: 'grounding',
  },
  {
    slug: 'kairos',
    title: 'Kairos',
    text: 'A planner that reads my tasks, calendar and notes, and sends a daily plan over Telegram.',
    category: 'ML',
    tags: ['LLM agents', 'Telegram'],
    art: 'kairos',
  },
  {
    slug: 'mneme',
    title: 'Mneme',
    text: 'A small daily game that keeps my wiki in memory: streaks, XP and a map of notes that fade.',
    category: 'Side',
    tags: ['FastAPI', 'Spaced repetition'],
    art: 'mneme',
  },
  {
    slug: 'llm-wiki',
    title: 'LLM-maintained wiki',
    text: 'A personal knowledge base that an AI agent ingests, cross-links, queries and lints. 780 notes.',
    category: 'ML',
    tags: ['LLM agents', 'Obsidian'],
    art: 'wiki',
  },
  {
    href: 'https://github.com/inductiva/kutu',
    title: 'Kutu',
    text: 'Container images for about 20 open-source simulators (OpenFOAM, SWAN, REEF3D, WRF…), built for HPC and used by the Inductiva API.',
    category: 'Infra',
    tags: ['Docker', 'HPC'],
    art: 'kutu',
  },
  {
    slug: 'homelab',
    title: 'Homelab',
    text: 'One Proxmox box: DNS, VPN, an AI agent, monitoring and the apps on this page.',
    category: 'Infra',
    tags: ['Proxmox', 'Networking'],
    art: 'homelab',
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

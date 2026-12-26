import { StatusState } from './site-config.data';

export interface ProjectScreenshot {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly caption?: string;
}

export interface ProjectDemoVideo {
  readonly src: string;
  readonly poster?: string;
  readonly title: string;
  readonly caption?: string;
  readonly captionsTrackSrc?: string;
}

export interface ProjectStorySection {
  readonly heading?: string;
  readonly paragraphs: readonly string[];
}

export interface ProjectModule {
  readonly catalogId: string;
  readonly slug: string;
  readonly name: string;
  readonly summary: string;
  readonly status: StatusState;
  readonly statusLabel: string;
  readonly platforms: readonly string[];
  readonly liveUrl: string;
  readonly repoUrl: string;
  readonly repoLabel: string;
  readonly highlights: readonly string[];
  readonly story: readonly ProjectStorySection[];
  readonly screenshots?: readonly ProjectScreenshot[];
  readonly demoVideo?: ProjectDemoVideo;
  readonly relatedNoteSlugs: readonly string[];
}

export const PROJECT_MODULES: readonly ProjectModule[] = [
  {
    catalogId: 'LAB-01',
    slug: 'vireo',
    name: 'Vireo',
    summary:
      'Local-first job tracker built for organizing applications, interview stages, and follow-ups without spreadsheet sprawl or cloud friction.',
    status: 'live',
    statusLabel: 'Live',
    platforms: ['Job Tracker', 'Local-First', 'PWA'],
    liveUrl: 'https://job-tracker-nu-seven-98.vercel.app',
    repoUrl: 'https://github.com/daveteply/job-tracker',
    repoLabel: 'daveteply/job-tracker',
    highlights: [
      'Tracks job applications, statuses, notes, and follow-up milestones in one focused workspace.',
      'Designed around fast, local-first interactions so updates feel instant on desktop or mobile.',
      'Hosted on Vercel and open-sourced under daveteply/job-tracker.',
    ],
    story: [
      {
        heading: 'Why I built Vireo',
        paragraphs: [
          'Job searches quickly turn into messy tabs, half-updated spreadsheets, and forgotten follow-ups. Vireo started as a lightweight, local-first tracker focused on keeping active applications, interview loops, and notes easy to scan without signing up for another heavy SaaS tool.',
          'This page will grow into a fuller walkthrough with interface screenshots, a quick demo clip, and notes on the design tradeoffs behind the tracker.',
        ],
      },
    ],
    relatedNoteSlugs: ['local-first-angular-notes'],
  },
  {
    catalogId: 'LAB-02',
    slug: 'rikkle',
    name: 'Rikkle',
    summary:
      'Cylindrical match-3 tile puzzle with procedurally generated levels, chained combos, and tight move-budget strategy.',
    status: 'live',
    statusLabel: 'Live',
    platforms: ['WebGL', 'Mobile-First', 'Web Game'],
    liveUrl: 'https://rikkle.vercel.app',
    repoUrl: 'https://github.com/daveteply/web-games',
    repoLabel: 'daveteply/web-games',
    highlights: [
      'Wraps classic match-3 mechanics around a 3D cylindrical board you rotate to uncover wrap-around matches.',
      'Procedurally generated boards with chained combos and deliberate move budgets.',
      'Built and maintained in the daveteply/web-games repository and deployed live on Vercel.',
    ],
    story: [
      {
        heading: 'About the game',
        paragraphs: [
          'Rikkle takes familiar match-3 rules and bends the grid into a continuous cylinder, turning edge tiles into wrap-around combo opportunities. Each level balances quick readability with move-budget planning.',
          'Screenshots, gameplay demo captures, and behind-the-scenes build stories will live here as the web version evolves.',
        ],
      },
    ],
    relatedNoteSlugs: ['practical-ai-dev-workflows', 'ffmpeg-trim-scripts-and-bench-fixes'],
  },
  {
    catalogId: 'LAB-03',
    slug: 'winkdrop',
    name: 'Winkdrop',
    summary:
      'Relaxing grid-based match-3 puzzle with freshly randomized tile sets every run and a tactical hint system.',
    status: 'live',
    statusLabel: 'Live',
    platforms: ['PWA', 'Mobile-First', 'Web Game'],
    liveUrl: 'https://winkdrop.vercel.app',
    repoUrl: 'https://github.com/daveteply/web-games',
    repoLabel: 'daveteply/web-games',
    highlights: [
      'Freshly randomized tile sets every run for short, replayable puzzle sessions.',
      'Built-in tactical hint system to keep the pace relaxed without getting stuck.',
      'Maintained alongside Rikkle in daveteply/web-games and deployed live on Vercel.',
    ],
    story: [
      {
        heading: 'About the game',
        paragraphs: [
          'Winkdrop is built for low-friction puzzle sessions—open the browser, jump straight into a newly shuffled grid, and chase clean clears at your own pace.',
          'Check back here for gameplay screenshots, short demo clips, and dev commentary on tuning the board generator and hint system.',
        ],
      },
    ],
    relatedNoteSlugs: ['practical-ai-dev-workflows'],
  },
];

export function getProjectBySlug(slug: string): ProjectModule | undefined {
  return PROJECT_MODULES.find((project) => project.slug === slug);
}

export function getProjectsForNoteSlug(noteSlug: string): readonly ProjectModule[] {
  return PROJECT_MODULES.filter((project) => project.relatedNoteSlugs.includes(noteSlug));
}

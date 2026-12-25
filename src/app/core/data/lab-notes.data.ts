export type LabNoteCategory = 'Engineering' | 'Workflow' | 'Workshop';

export interface LabNoteSection {
  readonly heading?: string;
  readonly paragraphs: readonly string[];
  readonly code?: {
    readonly label: string;
    readonly content: string;
  };
}

export interface LabNote {
  readonly slug: string;
  readonly entryId: string;
  readonly title: string;
  readonly summary: string;
  readonly publishedAt: string;
  readonly readingTimeMinutes: number;
  readonly category: LabNoteCategory;
  readonly tags: readonly string[];
  readonly sections: readonly LabNoteSection[];
}

export const LAB_NOTES: readonly LabNote[] = [
  {
    slug: 'local-first-angular-notes',
    entryId: 'LOG-003',
    title: 'Local-First Architecture Notes with Angular Signals',
    summary:
      'Patterns from prototyping Vireo: keeping UI state reactive, persisting edits offline first, and avoiding unnecessary sync plumbing.',
    publishedAt: '2026-12-18',
    readingTimeMinutes: 4,
    category: 'Engineering',
    tags: ['Angular', 'Local-First', 'PWA'],
    sections: [
      {
        paragraphs: [
          'Most personal tools do not need a multi-region backend on day one. What they need is zero-latency interaction on a phone with spotty reception and predictable persistence when the browser tab closes.',
          'While sketching Vireo, framing every write as a local state update first made the entire Angular architecture smaller. Signals own the in-memory view, IndexedDB or localStorage handles durability, and network sync becomes an optional background concern rather than a blocker.',
        ],
      },
      {
        heading: 'Keep persistence boundaries thin',
        paragraphs: [
          'Instead of scattering storage reads across components, isolate persistence inside a single focused service with readonly signal getters. That makes unit tests deterministic and keeps UI components purely declarative.',
        ],
        code: {
          label: 'persistence-boundary.ts',
          content: `private readonly entriesState = signal<readonly Entry[]>(this.loadInitial());\nreadonly entries = this.entriesState.asReadonly();\n\naddEntry(entry: Entry): void {\n  this.entriesState.update((list) => [entry, ...list]);\n  this.persist(this.entriesState());\n}`,
        },
      },
      {
        heading: 'What comes next',
        paragraphs: [
          'Next up on the bench is conflict-safe export/import snapshots so data stays portable across devices without forcing an account wall.',
        ],
      },
    ],
  },
  {
    slug: 'practical-ai-dev-workflows',
    entryId: 'LOG-002',
    title: 'Guardrails for AI-Assisted Side Project Sprints',
    summary:
      'How small vertical slices, explicit design tokens, and strict lint/test gates keep late-night coding sessions fast without turning a repo into a junk drawer.',
    publishedAt: '2026-12-09',
    readingTimeMinutes: 3,
    category: 'Workflow',
    tags: ['AI Dev Workflows', 'Angular', 'Tooling'],
    sections: [
      {
        paragraphs: [
          'When you only have an hour after kids are asleep to tinker on an indie app or puzzle game, momentum matters—but unchecked code generation can create more cleanup work than it saves.',
          'The trick that has paid off most across teplylabs.dev and puzzle prototypes like Rikkle and Winkdrop is establishing tight constraints up front: a small token palette, strict TypeScript/ESLint rules, and Playwright smoke tests wired into CI before feature work begins.',
        ],
      },
      {
        heading: 'Treat prompts like mini design docs',
        paragraphs: [
          'Short, opinionated specs beat sprawling wishlists. Naming the exact user-facing behavior, accessibility floor, and file boundaries gives both humans and coding agents a crisp target to verify against.',
        ],
      },
    ],
  },
  {
    slug: 'ffmpeg-trim-scripts-and-bench-fixes',
    entryId: 'LOG-001',
    title: 'Quick FFmpeg Cut Scripts & Weekend Workshop Fixes',
    summary:
      'A tiny lossless clip-trimming script for demo captures alongside a few notes from repairing a sticky garage door sensor on a Saturday afternoon.',
    publishedAt: '2026-11-28',
    readingTimeMinutes: 3,
    category: 'Workshop',
    tags: ['DIY', 'Video Scripts', 'Automation'],
    sections: [
      {
        paragraphs: [
          'Not every lab note needs to be a deep dive into frontend frameworks. Half the fun of a personal logbook is jotting down the tiny utility scripts and weekend fixes you would otherwise forget six months later.',
          'Whenever I capture gameplay loops for Rikkle or quick hardware clips, firing up a full NLE just to snip ten seconds off the front feels absurd. A one-line stream copy keeps original quality and finishes in under a second.',
        ],
        code: {
          label: 'trim-clip.sh',
          content: `ffmpeg -ss 00:00:04 -to 00:00:22 -i raw-capture.mov -c copy trimmed-demo.mov`,
        },
      },
      {
        heading: 'Garage door sensor alignment note',
        paragraphs: [
          'Also logged for future me: when the safety beam flickers only on cold mornings, check the bracket wingnut and wire splice before blaming the opener logic board. Five minutes with a screwdriver and fresh electrical tape beat ordering replacement parts.',
        ],
      },
    ],
  },
];

export const LAB_NOTE_CATEGORIES: readonly LabNoteCategory[] = [
  'Engineering',
  'Workflow',
  'Workshop',
];

export function getLabNoteBySlug(slug: string): LabNote | undefined {
  return LAB_NOTES.find((note) => note.slug === slug);
}

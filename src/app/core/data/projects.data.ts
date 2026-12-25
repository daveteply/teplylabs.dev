import { StatusState } from './site-config.data';

export type ProjectActionKind = 'external' | 'internal';

export interface ProjectAction {
  readonly label: 'LAUNCH' | 'READ NOTES';
  readonly kind: ProjectActionKind;
  readonly target: string;
}

export interface ProjectModule {
  readonly catalogId: string;
  readonly slug: string;
  readonly name: string;
  readonly summary: string;
  readonly status: StatusState;
  readonly statusLabel: string;
  readonly platforms: readonly string[];
  readonly action: ProjectAction;
}

export const PROJECT_MODULES: readonly ProjectModule[] = [
  {
    catalogId: 'LAB-01',
    slug: 'vireo',
    name: 'Vireo',
    summary:
      'Local-first personal utility built for fast, offline-capable daily workflows without cloud friction or heavy client state.',
    status: 'active',
    statusLabel: 'In Progress',
    platforms: ['PWA', 'Local-First', 'Mobile-First'],
    action: {
      label: 'READ NOTES',
      kind: 'internal',
      target: '/notes/local-first-angular-notes',
    },
  },
  {
    catalogId: 'LAB-02',
    slug: 'rikkle',
    name: 'Rikkle',
    summary:
      'Cylindrical match-3 tile puzzle with procedurally generated levels, chained combos, and tight move-budget strategy.',
    status: 'active',
    statusLabel: 'In Progress',
    platforms: ['WebGL', 'Mobile-First'],
    action: {
      label: 'LAUNCH',
      kind: 'external',
      target: 'https://apps.apple.com/us/app/rikkle/id1636669515',
    },
  },
  {
    catalogId: 'LAB-03',
    slug: 'winkdrop',
    name: 'Winkdrop',
    summary:
      'Relaxing grid-based match-3 puzzle with freshly randomized tile sets every run and a tactical hint system.',
    status: 'live',
    statusLabel: 'Live',
    platforms: ['PWA', 'Mobile-First'],
    action: {
      label: 'READ NOTES',
      kind: 'internal',
      target: '/notes/practical-ai-dev-workflows',
    },
  },
];

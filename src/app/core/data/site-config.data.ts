export type StatusState = 'active' | 'live';

export interface SiteStatusConfig {
  readonly label: string;
  readonly state: StatusState;
}

export interface SiteHeroConfig {
  readonly rackId: string;
  readonly name: string;
  readonly tagline: string;
  readonly status: SiteStatusConfig;
}

export const SITE_HERO: SiteHeroConfig = {
  rackId: 'BENCH-00 // STATUS',
  name: 'David Teply',
  tagline: 'Frontend Engineering Manager by day, indie app & 3D web tinkerer by night.',
  status: {
    label: 'Currently building: Rikkle',
    state: 'active',
  },
};

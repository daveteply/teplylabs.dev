export interface Credit {
  order: number;
  desc: string;
  title: string;
  href: string;
  usedBy?: string[];
}

export const Credits: Credit[] = [
  {
    order: 1,
    desc: 'Web development platform',
    title: 'Angular',
    href: 'https://angular.io/',
    usedBy: ['rikkle', 'griddin'],
  },
  {
    order: 2,
    desc: 'WebGL abstraction library',
    title: 'three.js',
    href: 'https://threejs.org/',
    usedBy: ['rikkle'],
  },
  {
    order: 3,
    desc: 'Component library',
    title: 'Angular Material',
    href: 'https://material.angular.io/',
    usedBy: ['rikkle', 'griddin'],
  },
  {
    order: 4,
    desc: 'Cross-platform native runtime',
    title: 'capacitor',
    href: 'https://capacitorjs.com/',
    usedBy: ['rikkle', 'griddin'],
  },
  {
    order: 5,
    desc: 'Touch/Interaction',
    title: 'HAMMER.js',
    href: 'https://hammerjs.github.io/',
    usedBy: ['rikkle', 'griddin'],
  },
  {
    order: 6,
    desc: 'Web Audio library',
    title: 'HOWLER.js',
    href: 'https://howlerjs.com/',
    usedBy: ['rikkle', 'griddin'],
  },
  {
    order: 7,
    desc: 'Tween library',
    title: 'tween.js',
    href: 'https://github.com/tweenjs/tween.js/',
    usedBy: ['rikkle'],
  },
  {
    order: 8,
    desc: 'Color scheme',
    title: 'color-scheme.js',
    href: 'https://www.npmjs.com/package/color-scheme',
    usedBy: ['rikkle', 'griddin'],
  },
  {
    order: 9,
    desc: 'Color sorter',
    title: 'color-sort.js',
    href: 'https://www.npmjs.com/package/color-sort',
    usedBy: ['rikkle', 'griddin'],
  },
  {
    order: 10,
    desc: 'Emoji data',
    title: 'Emoji Charts',
    href: 'https://unicode.org/emoji/charts/index.html',
    usedBy: ['rikkle', 'griddin'],
  },

  {
    order: 98,
    desc: 'Sound effects',
    title: 'mixkit',
    href: 'https://mixkit.co/',
    usedBy: ['rikkle', 'griddin'],
  },
  {
    order: 99,
    desc: 'Music',
    title: 'Audionautix',
    href: 'https://audionautix.com/',
  },
];

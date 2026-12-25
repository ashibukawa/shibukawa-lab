/** Researcher profile links displayed beneath the faculty in People. */
export type ResearcherLink = { label: string; url: string };
export const researcherLinks: Record<string, ResearcherLink[]> = {
  shibukawa: [
    { label: 'researchmap', url: 'https://researchmap.jp/meta' },
    { label: 'Google Scholar', url: 'https://scholar.google.com/citations?user=_gwnzKUAAAAJ&hl=en' },
  ],
  maeda: [
    { label: 'researchmap', url: 'https://researchmap.jp/optnet_maeda' },
    { label: 'Personal website', url: 'https://sites.google.com/view/t-maeda/%E3%83%9B%E3%83%BC%E3%83%A0' },
  ],
};

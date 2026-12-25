/**
 * Research-grant banner images on Home only (no extra navigation tab).
 * The grant logos and labels were provided by the lab.
 * The four images are user-provided grant logos.
 * Each logo resides under public/grants/.
 * To add a grant, put its image under public/grants/ and add a record here.
 */
export type GrantBanner = {
  id: string;
  name: { en: string; ja: string };
  image: string;
};
export const grants: GrantBanner[] = [
  { id: 'jka', name: { en: 'JKA Research Grant', ja: 'JKA研究補助事業' }, image: 'jka.webp' },
  { id: 'telecom', name: { en: 'Telecommunications Advancement Foundation', ja: '電気通信普及財団' }, image: 'telecom.webp' },

  { id: 'osawa', name: { en: 'Osawa Foundation', ja: '大澤科学技術振興財団' }, image: 'osawa.webp' },
  { id: 'souhatsu', name: { en: 'SOHATSU', ja: '創発' }, image: 'souhatsu.webp' },
];

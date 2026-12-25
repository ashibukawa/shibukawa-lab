/**
 * Shibukawa Lab photo gallery / 写真ページ
 * 1. Upload approved photos to public/photos/
 * 2. Add one record per photo below. The first value is the date (YYYY-MM-DD).
 * 3. Use filenames without spaces, e.g. lab-event-2027-04.jpg
 * Do not publish photos of people without obtaining appropriate consent.
 */
export type LabPhoto = {
  id: string;
  file: string;
  date: string;
  title: {en: string; ja: string};
  alt: {en: string; ja: string};
};

export const photos: LabPhoto[] = [
  // Example (remove the leading // on each line only when an approved image exists):
  // {id:'lab-event-01',file:'lab-event-01.jpg',date:'2027-04-01',
  //  title:{en:'Lab event',ja:'研究室イベント'},
  //  alt:{en:'Group photo from the lab event',ja:'研究室イベントの集合写真'}},
];

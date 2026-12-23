export type Locale = 'en' | 'ja';
export type PageName = 'home' | 'research' | 'publications' | 'people' | 'news' | 'opportunities' | 'contact';
export const pages: PageName[] = ['home', 'research', 'publications', 'people', 'news', 'opportunities', 'contact'];
export const navTitles: Record<Locale, Record<PageName,string>> = {
  en: {home:'Home',research:'Research',publications:'Publications',people:'People',news:'News',opportunities:'Opportunities',contact:'Contact'},
  ja: {home:'ホーム',research:'研究',publications:'研究業績',people:'メンバー',news:'ニュース',opportunities:'学生募集',contact:'お問い合わせ'},
};
export function localUrl(base:string,lang:Locale,section:PageName='home') {
  const prefix=base.endsWith('/')?base:`${base}/`;
  return `${prefix}${lang}/${section==='home'?'':section+'/'}`;
}
export const common = {
  en:{unit:'Wavefront Engineering Unit, Tokushima University',mission:'Wavefront Engineering for Advanced Optical Imaging and Manipulation',subtitle:'From controlling light to expanding what we can see—and what we can do.',explore:'Explore research',viewAll:'View all',readMore:'Discover more',latest:'Latest updates',selected:'Selected publications',members:'Our people',recruit:'Join our lab',contact:'Get in touch',homeLink:'Back to home',language:'Language',current:'Current members',research:'Our research',featured:'Featured work'},
  ja:{unit:'徳島大学 フォトニクス健康フロンティア研究院 光波エンジニアリングユニット',mission:'先端光イメージングと光操作を拓く波面エンジニアリング',subtitle:'光を自在に操り、観察と操作の新しい可能性を広げる。',explore:'研究を見る',viewAll:'一覧を見る',readMore:'詳しく見る',latest:'最近のお知らせ',selected:'主な論文',members:'研究室メンバー',recruit:'研究室に参加する',contact:'お問い合わせ',homeLink:'トップへ戻る',language:'言語',current:'現在のメンバー',research:'研究分野',featured:'代表的な研究'},
};
export const research = [
 {key:'high-speed',en:{name:'High-Speed Wavefront Shaping',short:'Controlling light at unprecedented speeds.',body:'We develop high-speed wavefront shaping technologies to enable rapid and flexible control of light, with applications in holography, adaptive optics, and dynamic optical systems.'},ja:{name:'高速波面制御',short:'光の波面を高速かつ柔軟に制御する。',body:'ホログラフィー、適応光学、動的光制御への応用を目指し、光の波面を高速かつ柔軟に制御する技術を研究しています。'}},
 {key:'large-fov',en:{name:'Large-FOV Optical Imaging',short:'Beyond the limits of field of view.',body:'We develop advanced optical imaging systems that combine large fields of view with high spatial resolution, aiming to overcome conventional limitations in optical microscopy.'},ja:{name:'広視野光イメージング',short:'広い視野と高い空間分解能を両立する。',body:'従来の光学顕微鏡の制約を超えるため、広い観察視野と高い空間分解能を両立する先端光イメージング技術を開発しています。'}},
 {key:'remapping',en:{name:'Coherent Spatial Remapping',short:'Reimagining how optical information is arranged.',body:'We explore coherent spatial remapping as a new approach to manipulating spatial optical information, enabling innovative architectures for high-speed light modulation and imaging.'},ja:{name:'コヒーレント空間リマッピング',short:'光の空間情報を再配置する。',body:'光のコヒーレンスを利用して空間情報を再配置し、高速光変調やイメージングの新しいシステム構成を探究しています。'}},
 {key:'deep-tissue',en:{name:'Deep-Tissue Imaging',short:'Seeing beyond scattering and aberrations.',body:'We investigate optical imaging techniques to overcome scattering and aberrations in biological tissues, with the goal of improving imaging capabilities in complex biological environments.'},ja:{name:'深部組織イメージング',short:'散乱や収差を越えて生体内部を観察する。',body:'生体組織内の光散乱や収差による画質低下を克服し、複雑な生体環境における光学イメージングを前進させる技術を研究しています。'}},
];
export type NewsItem={id:string;date:string;dateLabel:{en:string;ja:string};category:string;title:{en:string;ja:string};text:{en:string;ja:string}};
export const news:NewsItem[]=[
 {id:'lab-launch-2026',date:'2026-04',dateLabel:{en:'APR 2026',ja:'2026年4月'},category:'LAB',title:{en:'Shibukawa Lab begins at Tokushima University',ja:'徳島大学に渋川研究室が発足しました'},text:{en:'Shibukawa Lab was established at Tokushima University in April 2026.',ja:'2026年4月、徳島大学で渋川研究室がスタートしました。'}},
 {id:'new-students-2026',date:'2026-04',dateLabel:{en:'APR 2026',ja:'2026年4月'},category:'PEOPLE',title:{en:'Three undergraduate students join Shibukawa Lab',ja:'立部さん、米澤さん、森山さんが研究室に加わりました'},text:{en:'Three undergraduate students joined our lab in April 2026. We look forward to researching and learning together.',ja:'2026年4月、立部さん、米澤さん、森山さんが研究室に加わりました。新しいメンバーとともに研究を進めていきます。'}},
  {id:'jst-forum-2025',date:'2025-12-19',dateLabel:{en:'DEC 2025',ja:'2025年12月'},category:'LAB',title:{en:'Participation in the JST FOREST research gathering',ja:'JST創発的研究支援事業の研究集会に参加しました'},text:{en:'Participated in the 6th JST FOREST research gathering (Tanaka Panel) in Osaka.',ja:'大阪で開催されたJST創発的研究事業の第6回創発の場（田中パネル）に参加しました。'}},
  {id:'opj2025-invited',date:'2025-12-09',dateLabel:{en:'DEC 2025',ja:'2025年12月'},category:'TALKS',title:{en:'Invited talk at Optics & Photonics Japan 2025',ja:'Optics & Photonics Japan 2025で招待講演を行いました'},text:{en:'An invited presentation was given at Optics & Photonics Japan 2025 in Tokushima.',ja:'徳島で開催されたOptics & Photonics Japan 2025で招待講演を行いました。'}},
  {id:'takayanagi2025',date:'2025-10-22',dateLabel:{en:'OCT 2025',ja:'2025年10月'},category:'AWARDS',title:{en:'Award lecture at the Takayanagi Memorial Symposium',ja:'高柳健次郎記念シンポジウムで受賞講演を行いました'},text:{en:'An award lecture was given at the Takayanagi Memorial Symposium 2025.',ja:'高柳健次郎記念シンポジウム2025で受賞講演を行いました。'}},
  {id:'apls2025',date:'2025-05-16',dateLabel:{en:'MAY 2025',ja:'2025年5月'},category:'TALKS',title:{en:'Invited talk at the Asia Pacific Laser Symposium',ja:'Asia Pacific Laser Symposiumで招待講演を行いました'},text:{en:'An invited talk was presented at the Asia Pacific Laser Symposium 2025 in Jeju.',ja:'済州島で開催されたAsia Pacific Laser Symposium 2025で招待講演を行いました。'}},
  {id:'jka2025',date:'2025-04-01',dateLabel:{en:'APR 2025',ja:'2025年4月'},category:'GRANTS',title:{en:'Research grant awarded by JKA',ja:'JKAの研究補助事業に採択されました'},text:{en:'A research project received support from the JKA research grant program.',ja:'JKAによる研究補助事業に採択されました。'}},
  {id:'telecom2025',date:'2025-03-05',dateLabel:{en:'MAR 2025',ja:'2025年3月'},category:'GRANTS',title:{en:'Research grant awarded by the Telecommunications Advancement Foundation',ja:'電気通信普及財団の研究調査助成に採択されました'},text:{en:'A research grant was awarded by the Telecommunications Advancement Foundation.',ja:'電気通信普及財団による研究調査助成に採択されました。'}},
  {id:'takayanagi2024',date:'2024-12-20',dateLabel:{en:'DEC 2024',ja:'2024年12月'},category:'AWARDS',title:{en:'Takayanagi Research Encouragement Award',ja:'高柳研究奨励賞を受賞しました'},text:{en:'Received the Takayanagi Research Encouragement Award from the Hamamatsu Electronic Engineering Promotion Society.',ja:'浜松電子工学奨励会の高柳研究奨励賞を受賞しました。'}},
  {id:'cleo2024',date:'2024-08-08',dateLabel:{en:'AUG 2024',ja:'2024年8月'},category:'TALKS',title:{en:'Invited talk at CLEO-PR 2024',ja:'CLEO-PR 2024で招待講演を行いました'},text:{en:'An invited talk was presented at CLEO-PR 2024 in Incheon, South Korea.',ja:'仁川で開催されたCLEO-PR 2024で招待講演を行いました。'}},
];
export const culture=[
 {en:{title:'Psychological Safety',body:'We believe that thoughtful research begins with an environment where people feel safe to ask questions, voice uncertainties, and propose ideas that may not yet be fully developed. We value everyday courtesy, appreciation, and mutual respect. Mistakes and unexpected results are opportunities for learning, not reasons to remain silent.'},ja:{title:'心理的安全性',body:'安心して研究室に通い、疑問や意見を率直に伝えられる環境を大切にします。日々の挨拶や感謝、互いへの敬意を基本に、未完成のアイデアや予想と異なる実験結果も前向きに議論します。失敗を恐れず、新しい挑戦を続けられる研究室を目指します。'}},
 {en:{title:'Open Discussion & Independent Thinking',body:'Scientific progress grows from questioning assumptions and testing new possibilities. We encourage students to think independently, discuss evidence openly, and challenge ideas—including those proposed by faculty. While responsibilities differ, everyone’s scientific perspectives deserve to be heard, and faculty members remain committed to their role as educators.'},ja:{title:'自由闊達な議論と主体性',body:'研究を前進させるために、既存の考え方を疑い、自分で仮説を立て、根拠に基づいて議論する姿勢を重視します。学生から教員への反論や新しい提案も歓迎します。役割の違いはあっても、研究上の議論では互いを尊重し、教員は教育者として学生の主体的な成長を支えます。'}},
 {en:{title:'International Research Environment',body:'We aim to connect everyday research with the wider scientific community. Through international collaborations, opportunities to present at conferences, and exchanges with researchers abroad, we encourage members to communicate their work across disciplines and borders. We hope students will develop both technical expertise and the confidence to engage internationally.'},ja:{title:'国際的な研究環境',body:'研究室での成果を国内だけでなく世界へ発信できる環境を目指しています。海外研究者との共同研究や交流、国際学会での発表、短期の海外研究滞在などを視野に入れ、専門性と発信力の両方を育みます。異なる分野・文化の研究者との対話を通して、新しい視点に触れる機会を大切にします。'}},
];
export const people=[
 {id:'shibukawa',name:{en:'Atsushi Shibukawa',ja:'渋川 敦史'},role:{en:'Principal Investigator',ja:'研究室主宰者（PI）'},group:'pi'},
 {id:'maeda',name:{en:'Tomohiro Maeda',ja:'前田 智弘'},role:{en:'Assistant Professor',ja:'助教'},group:'faculty'},
 {id:'tachibe',name:{en:'立部',ja:'立部'},role:{en:'Undergraduate Student',ja:'学部生'},group:'students'},
 {id:'yonezawa',name:{en:'米澤',ja:'米澤'},role:{en:'Undergraduate Student',ja:'学部生'},group:'students'},
 {id:'moriyama',name:{en:'森山',ja:'森山'},role:{en:'Undergraduate Student',ja:'学部生'},group:'students'},
];

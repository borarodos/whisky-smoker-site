/** Picks the language from the address: /tr/ is Turkish, everything else English. */
import { site } from './site';
import { siteTr } from './site.tr';

export type Lang = 'en' | 'tr';
export const langOf = (url: URL): Lang => (/^\/tr(\/|$)/.test(url.pathname) ? 'tr' : 'en');
export const siteFor = (url: URL) => (langOf(url) === 'tr' ? (siteTr as unknown as typeof site) : site);

const en = {
  home: '/',
  ritual: 'Ritual', machine: 'Machine', case: 'Case', aromas: 'Aromas', handbook: 'Handbook',
  sections: 'Sections', language: 'Language', top: 'Back to top', scroll: 'Scroll',
  jet: 'Private aviation', jetHref: '/private-jet/',
  play: 'Play the film',
  altCraft: 'Hands sanding a block of walnut',
  altMachine: 'Smoke filling the glass dome on the walnut smoker',
  altCase: 'The open carry case with the smoker, dome and wood chips',
  altLid: 'The logo laser-engraved on the case lid',
  altPlate: 'The signed wooden plate inside the case',
  altJar: (a: string) => `Jar of ${a} wood chips`,
};
const tr: typeof en = {
  home: '/tr/',
  ritual: 'Ritüel', machine: 'Cihaz', case: 'Çanta', aromas: 'Aromalar', handbook: 'Kılavuz',
  sections: 'Bölümler', language: 'Dil', top: 'Başa dön', scroll: 'Aşağı kaydır',
  jet: 'Özel jet', jetHref: '/ozel-jet/',
  play: 'Filmi oynat',
  altCraft: 'Ceviz bloğu zımparalayan eller',
  altMachine: 'Ceviz cihazın üzerindeki cam fanusu dolduran duman',
  altCase: 'Cihaz, fanus ve talaş kavanozlarıyla açık taşıma çantası',
  altLid: 'Çanta kapağına lazerle işlenmiş logo',
  altPlate: 'Çantanın içindeki imzalı ahşap plaka',
  altJar: (a: string) => `${a} talaşı kavanozu`,
};
export const uiFor = (url: URL) => (langOf(url) === 'tr' ? tr : en);

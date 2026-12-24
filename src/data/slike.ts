import bok from '../assets/slike/slep-stojanovic-kamion-bok.jpg';
import automobil from '../assets/slike/slep-stojanovic-prevoz-automobila.jpg';
import karavan from '../assets/slike/slep-stojanovic-slepovanje-karavana.jpg';
import havarija from '../assets/slike/slep-stojanovic-slepovanje-havarisanog-vozila.jpg';
import banovci from '../assets/slike/slep-stojanovic-kamion-stari-banovci.jpg';
import noviSad from '../assets/slike/slep-stojanovic-nocni-prevoz-indjija-novi-sad.jpg';
import nocna from '../assets/slike/slep-stojanovic-nocna-intervencija-karavan.jpg';
import platforma from '../assets/slike/slep-stojanovic-slep-vozilo-platforma.jpg';
import pazovaUtovar from '../assets/slike/slep-stojanovic-utovar-autoput-stara-pazova.jpg';
import noviPazarPrevoz from '../assets/slike/slep-stojanovic-prevoz-vozila-beograd-novi-pazar.jpg';
import noviPazarIstovar from '../assets/slike/slep-stojanovic-istovar-novi-pazar.jpg';
import nbg from '../assets/slike/slep-stojanovic-novi-beograd-blok-70.jpg';
import nbgUtovar from '../assets/slike/slep-stojanovic-novi-beograd-blok-70-utovar.jpg';
import kanal from '../assets/slike/slep-stojanovic-indjija-izvlacenje-iz-kanala-1.jpg';
import kanalUtovar from '../assets/slike/slep-stojanovic-indjija-izvuceno-vozilo-1.jpg';
import kombiUgrinovci from '../assets/slike/slep-stojanovic-ugrinovci-kombi.jpg';
import madjarska from '../assets/slike/slep-stojanovic-madjarska-zemun.jpg';
import zemunMetro from '../assets/slike/slep-stojanovic-zemun-metro-nova-pazova.jpg';
import zemunPrvomajska from '../assets/slike/slep-stojanovic-zemun-prvomajska-obrenovac.jpg';
import posejdon from '../assets/slike/slep-stojanovic-stari-banovci-posejdon.jpg';
import kombiIkarbus from '../assets/slike/slep-stojanovic-zemun-ikarbus-kombi.jpg';
import novaPazovaIstovar from '../assets/slike/slep-stojanovic-nova-pazova-istovar.jpg';
import plaviHorizonti from '../assets/slike/slep-stojanovic-zemun-polje-plavi-horizonti.jpg';
import batajnicaMehanicar from '../assets/slike/slep-stojanovic-batajnica-mehanicar-stari-banovci.jpg';
import noviBanovciKablar from '../assets/slike/slep-stojanovic-novi-banovci-kablar-mehanicar.jpg';
import kolicaUtovar from '../assets/slike/slep-stojanovic-utovar-hidraulicna-kolica-indjija.jpg';
import indjijaMehanicar from '../assets/slike/slep-stojanovic-indjija-kvar-mehanicar.jpg';
import noviBanovciKanal from '../assets/slike/slep-stojanovic-novi-banovci-izvlacenje-kombija-kanal.jpg';
import autoputIndjija from '../assets/slike/slep-stojanovic-autoput-indjija-zemun-polje.jpg';
import stariBanovciMehanicar from '../assets/slike/slep-stojanovic-stari-banovci-mehanicar-novi-banovci.jpg';
import noviBanovciMerdare from '../assets/slike/slep-stojanovic-novi-banovci-merdare.jpg';
import surcinBatajnica from '../assets/slike/slep-stojanovic-surcin-batajnica-ledena-kisa.jpg';
import autoputIndjijaGuma from '../assets/slike/slep-stojanovic-autoput-naplatna-indjija-guma.jpg';
import noviBanovciZvezdara from '../assets/slike/slep-stojanovic-novi-banovci-zvezdara-prevoz-vozila.jpg';
import autoputAltina from '../assets/slike/slep-stojanovic-autoput-novi-banovci-altina.jpg';
import staraPazovaElektricar from '../assets/slike/slep-stojanovic-stara-pazova-autoelektricar.jpg';
import stariBanovciUtovarPazova from '../assets/slike/slep-stojanovic-stari-banovci-utovar-stara-pazova.jpg';
import beogradStariBanovci from '../assets/slike/slep-stojanovic-beograd-stari-banovci-prevoz.jpg';
import noviBanovciPazovaSuv from '../assets/slike/slep-stojanovic-novi-banovci-stara-pazova-suv.jpg';
import logo from '../assets/slike/logo-slep-stojanovic.jpg';

type Slika = { src: ImageMetadata; alt: string; opis?: string };

export const slike = {
  bok: { src: bok, alt: 'Šlep vozilo Šlep Stojanović sa brojem telefona 063 55 85 81' },
  automobil: { src: automobil, alt: 'Prevoz automobila na platformi šlep vozila Šlep Stojanović' },
  karavan: { src: karavan, alt: 'Šlepanje belog karavana – Šlep Stojanović' },
  havarija: { src: havarija, alt: 'Šlepanje neispravnog automobila na platformi' },
  banovci: { src: banovci, alt: 'Šlep vozilo Šlep Stojanović u Starim Banovcima' },
  noviSad: {
    src: noviSad,
    alt: 'Noćni prevoz automobila u kvaru od Inđije do Novog Sada – Šlep Stojanović',
    opis: 'Noćna intervencija: kvar kod Inđije, vozilo prevezeno do Novog Sada.',
  },
  nocna: {
    src: nocna,
    alt: 'Noćno šlepanje karavana na platformi šlep vozila Šlep Stojanović',
    opis: 'Noćno šlepanje karavana – radimo 0–24h.',
  },
  platforma: {
    src: platforma,
    alt: 'Šlep vozilo sa platformom Šlep Stojanović iz Starih Banovaca',
    opis: 'Naše šlep vozilo sa platformom, Stari Banovci.',
  },
  pazovaUtovar: {
    src: pazovaUtovar,
    alt: 'Utovar Škode Yeti na šlep vozilo na autoputu kod Stare Pazove – Šlep Stojanović',
    opis: 'Utovar na autoputu kod Stare Pazove – vozilo ide za Novi Pazar.',
  },
  noviPazarPrevoz: {
    src: noviPazarPrevoz,
    alt: 'Međugradski prevoz vozila na relaciji Beograd – Novi Pazar, Šlep Stojanović',
    opis: 'Kod Stare Pazove → Novi Pazar: međugradski prevoz automobila.',
  },
  noviPazarIstovar: {
    src: noviPazarIstovar,
    alt: 'Istovar Škode Yeti u Novom Pazaru posle međugradskog prevoza – Šlep Stojanović',
    opis: 'Istovar u Novom Pazaru.',
  },
  nbg: {
    src: nbg,
    alt: 'Šlepanje automobila sa Novog Beograda, Blok 70, do Starih Banovaca – Šlep Stojanović',
    opis: 'Novi Beograd, Blok 70 → Stari Banovci.',
  },
  nbgUtovar: {
    src: nbgUtovar,
    alt: 'Automobil utovaren na platformu šlep vozila na Novom Beogradu – Šlep Stojanović',
    opis: 'Utovar na Novom Beogradu, uveče po kiši.',
  },
  kanal: {
    src: kanal,
    alt: 'Izvlačenje automobila iz kanala sa vodom u Inđiji – Šlep Stojanović',
    opis: 'Inđija: izvlačenje automobila iz kanala pod vodom, noću.',
  },
  kanalUtovar: {
    src: kanalUtovar,
    alt: 'Automobil izvučen iz kanala i utovaren na šlep vozilo u Inđiji – Šlep Stojanović',
    opis: 'Isto vozilo, izvučeno i utovareno na platformu.',
  },
  kombiUgrinovci: {
    src: kombiUgrinovci,
    alt: 'Šlepanje pokvarenog kombija od isključenja sa autoputa kod Ikarbusa do Ugrinovaca – Šlep Stojanović',
    opis: 'Kombi u kvaru: isključenje sa autoputa kod Ikarbusa → Ugrinovci.',
  },
  madjarska: {
    src: madjarska,
    alt: 'Prevoz automobila iz Mađarske (Segedin, kod Horgoša) do Zemuna – Šlep Stojanović',
    opis: 'Mađarska, kod Segedina → Zemun: noćni prevoz automobila iz inostranstva.',
  },
  zemunMetro: {
    src: zemunMetro,
    alt: 'Šlepanje automobila sa parkinga Metroa na Novosadskom putu u Zemunu do Nove Pazove – Šlep Stojanović',
    opis: 'Zemun, parking Metroa na Novosadskom putu → Nova Pazova: prevoz neispravnog automobila do kuće vlasnika.',
  },
  zemunPrvomajska: {
    src: zemunPrvomajska,
    alt: 'Noćno šlepanje automobila posle sudara u Prvomajskoj ulici u Zemunu do Obrenovca – Šlep Stojanović',
    opis: 'Zemun, Prvomajska ulica → Obrenovac: noćni prevoz automobila posle sudara.',
  },
  posejdon: {
    src: posejdon,
    alt: 'Šlepanje automobila od SRC Posejdon u Starim Banovcima do mehaničara u Novim Banovcima – Šlep Stojanović',
    opis: 'Stari Banovci, kod SRC „Posejdon“ → mehaničar u Novim Banovcima.',
  },
  kombiIkarbus: {
    src: kombiIkarbus,
    alt: 'Utovar pokvarenog kombija kod isključenja sa autoputa kod Ikarbusa u Zemunu – Šlep Stojanović',
    opis: 'Zemun, isključenje sa autoputa kod Ikarbusa: utovar kombija u kvaru.',
  },
  novaPazovaIstovar: {
    src: novaPazovaIstovar,
    alt: 'Istovar automobila ispred kuće vlasnika u Novoj Pazovi – Šlep Stojanović',
    opis: 'Nova Pazova: istovar automobila dovezenog sa parkinga Metroa u Zemunu.',
  },
  batajnicaMehanicar: {
    src: batajnicaMehanicar,
    alt: 'Šlepanje automobila u kvaru iz Batajnice do auto-mehaničara u Starim Banovcima – Šlep Stojanović',
    opis: 'Batajnica → auto-mehaničar u Starim Banovcima: automobil u kvaru.',
  },
  noviBanovciKablar: {
    src: noviBanovciKablar,
    alt: 'Šlepanje automobila iz Novih Banovaca, sa Kablara kod crkve, do auto-mehaničara u Starim Banovcima – Šlep Stojanović',
    opis: 'Novi Banovci, na Kablaru (kod crkve) → auto-mehaničar u Starim Banovcima.',
  },
  kolicaUtovar: {
    src: kolicaUtovar,
    alt: 'Utovar automobila sa oštećenim točkom na šlep pomoću hidrauličnih kolica, okolina Inđije – Šlep Stojanović',
    opis: 'Utovar vozila sa oštećenim točkom pomoću hidrauličnih kolica, okolina Inđije.',
  },
  indjijaMehanicar: {
    src: indjijaMehanicar,
    alt: 'Šlepanje automobila u kvaru u Inđiji do auto-mehaničara – Šlep Stojanović',
    opis: 'Inđija: automobil u kvaru odvezen do mehaničara.',
  },
  staraPazovaElektricar: {
    src: staraPazovaElektricar,
    alt: 'Istovar automobila sa šlep vozila kod auto-električara u Staroj Pazovi – Šlep Stojanović',
    opis: 'Stari Banovci → auto-električar u Staroj Pazovi.',
  },
  noviBanovciPazovaSuv: {
    src: noviBanovciPazovaSuv,
    alt: 'Prevoz SUV vozila na šlepu iz Novih Banovaca do auto-mehaničara u Staroj Pazovi – Šlep Stojanović',
    opis: 'Novi Banovci → mehaničar u Staroj Pazovi: prevoz SUV-a.',
  },
  beogradStariBanovci: {
    src: beogradStariBanovci,
    alt: 'Šlepanje automobila iz Beograda do Starih Banovaca zbog kvara hladnjaka – Šlep Stojanović',
    opis: 'Beograd → Stari Banovci: puklo crevo hladnjaka.',
  },
  stariBanovciUtovarPazova: {
    src: stariBanovciUtovarPazova,
    alt: 'Utovar automobila na šlep vozilo u Starim Banovcima za prevoz do majstora u Staroj Pazovi – Šlep Stojanović',
    opis: 'Utovar u Starim Banovcima, prevoz do majstora u Staroj Pazovi.',
  },
  autoputAltina: {
    src: autoputAltina,
    alt: 'Šlepanje automobila sa autoputa Beograd–Novi Sad kod Novih Banovaca do auto-mehaničara u Altini – Šlep Stojanović',
    opis: 'Autoput kod Novih Banovaca → majstor u Altini.',
  },
  noviBanovciZvezdara: {
    src: noviBanovciZvezdara,
    alt: 'Prevoz automobila na platformi šlep vozila iz Novih Banovaca do Zvezdare u Beogradu – Šlep Stojanović',
    opis: 'Novi Banovci → Zvezdara: prevoz vozila na platformi.',
  },
  autoputIndjijaGuma: {
    src: autoputIndjijaGuma,
    alt: 'Šlepanje automobila sa autoputa Beograd–Novi Sad kod naplatne rampe Inđija do vulkanizera u Inđiji – Šlep Stojanović',
    opis: 'Autoput kod naplatne rampe Inđija → vulkanizer u Inđiji (pukla guma).',
  },
  surcinBatajnica: {
    src: surcinBatajnica,
    alt: 'Šlepanje automobila iz Surčina do majstora u Batajnici – Šlep Stojanović',
    opis: 'Surčin → majstor u Batajnici, noć sa ledenom kišom.',
  },
  noviBanovciMerdare: {
    src: noviBanovciMerdare,
    alt: 'Prevoz vozila iz Novih Banovaca do Merdara na šlep vozilu – Šlep Stojanović',
    opis: 'Novi Banovci → Merdare: prevoz vozila na dužoj relaciji, kroz sneg.',
  },
  stariBanovciMehanicar: {
    src: stariBanovciMehanicar,
    alt: 'Šlepanje automobila iz Starih Banovaca do auto-mehaničara u Novim Banovcima – Šlep Stojanović',
    opis: 'Stari Banovci → auto-mehaničar u Novim Banovcima.',
  },
  autoputIndjija: {
    src: autoputIndjija,
    alt: 'Šlepanje automobila sa autoputa Beograd–Novi Sad kod Inđije do Zemun Polja – Šlep Stojanović',
    opis: 'Autoput Beograd–Novi Sad kod Inđije → Zemun Polje.',
  },
  noviBanovciKanal: {
    src: noviBanovciKanal,
    alt: 'Izvlačenje kombija iz kanala u Novim Banovcima – Šlep Stojanović',
    opis: 'Novi Banovci: izvlačenje kombija iz kanala.',
  },
  plaviHorizonti: {
    src: plaviHorizonti,
    alt: 'Noćno šlepanje automobila u kvaru iz naselja Plavi horizonti u Zemun Polju – Šlep Stojanović',
    opis: 'Zemun Polje, naselje Plavi horizonti: noćni utovar automobila u kvaru.',
  },
} satisfies Record<string, Slika>;

export type SlikaKljuc = keyof typeof slike;

export const logoSlika = logo;

export const galerija: Slika[] = [
  slike.noviBanovciPazovaSuv,
  slike.beogradStariBanovci,
  slike.stariBanovciUtovarPazova,
  slike.staraPazovaElektricar,
  slike.autoputAltina,
  slike.noviBanovciZvezdara,
  slike.autoputIndjijaGuma,
  slike.surcinBatajnica,
  slike.noviBanovciMerdare,
  slike.stariBanovciMehanicar,
  slike.autoputIndjija,
  slike.noviBanovciKanal,
  slike.kolicaUtovar,
  slike.batajnicaMehanicar,
  slike.noviBanovciKablar,
  slike.indjijaMehanicar,
  slike.noviPazarIstovar,
  slike.madjarska,
  slike.kanal,
  slike.zemunMetro,
  slike.kombiUgrinovci,
  slike.nbg,
  slike.pazovaUtovar,
  slike.kanalUtovar,
  slike.nbgUtovar,
  slike.noviSad,
  slike.noviPazarPrevoz,
  slike.nocna,
  slike.platforma,
  slike.automobil,
  slike.karavan,
  slike.havarija,
  slike.bok,
  slike.banovci,
];

// Svaka lokacija ima svoj, poseban tekst – ne kopirati isti tekst sa drugim imenom mesta.
import type { SlikaKljuc } from './slike';

export type Lokacija = {
  slug: string;
  mesto: string; // nominativ: "Stari Banovci"
  uMestu: string; // lokativ: "u Starim Banovcima"
  dolazak?: string; // vreme dolaska, prikazuje se u vrhu stranice
  title: string;
  description: string;
  tekst: string[];
  okolina: string[];
  grupa: 'Srem' | 'Beograd' | 'Autoput';
  slike?: SlikaKljuc[]; // slike sa stvarnih intervencija u tom mestu (prva je glavna)
};

export const lokacije: Lokacija[] = [
  {
    slug: 'stari-banovci',
    mesto: 'Stari Banovci',
    uMestu: 'u Starim Banovcima',
    dolazak: 'U Starim Banovcima smo za 5–10 min',
    title: 'Šlep služba Stari Banovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba i pomoć na putu u Starim Banovcima, 0–24h. Lokalna šlep služba sa sedištem u Banovcima. Pozovite 063 55 85 81.',
    tekst: [
      'Stari Banovci su naša baza – ovde živimo i odavde polazimo na svaku intervenciju. Za vas to znači da šlep ne dolazi iz Beograda, nego iz vašeg mesta.',
      'Šlepujemo vozila sa svih ulica u Banovcima, sa obale Dunava i vikend naselja, kao i sa puteva prema Novoj Pazovi i Batajnici.',
    ],
    okolina: ['Novi Banovci', 'Nova Pazova', 'Belegiš', 'Batajnica'],
    grupa: 'Srem',
    slike: ['stariBanovciUtovarPazova', 'stariBanovciMehanicar', 'posejdon'],
  },
  {
    slug: 'novi-banovci',
    mesto: 'Novi Banovci',
    uMestu: 'u Novim Banovcima',
    dolazak: 'Do Novih Banovaca stižemo za 5–10 min',
    title: 'Šlep služba Novi Banovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba u Novim Banovcima – šlepanje vozila i pomoć na putu 0–24h. Komšijska šlep služba iz Starih Banovaca: 063 55 85 81.',
    tekst: [
      'Novi Banovci su odmah do Starih Banovaca, gde nam je sedište – praktično smo komšije. Zato smo prvi izbor kada vam vozilo stane u Novim Banovcima.',
      'Prevozimo vozila do servisa u Banovcima, Pazovi, Batajnici ili Zemunu, ili do adrese koju vi odredite.',
    ],
    okolina: ['Stari Banovci', 'Nova Pazova', 'Batajnica'],
    slike: ['noviBanovciKanal', 'noviBanovciKablar'],
    grupa: 'Srem',
  },
  {
    slug: 'batajnica',
    mesto: 'Batajnica',
    uMestu: 'u Batajnici',
    dolazak: 'Do Batajnice stižemo za 15–20 min',
    title: 'Šlep služba Batajnica 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Batajnica – šlepanje vozila i pomoć na putu 0–24h, i na autoputu Beograd–Novi Sad. Pozovite Šlep Stojanović: 063 55 85 81.',
    tekst: [
      'Batajnica je prvo naselje Beograda na putu iz Banovaca, pa nam je ovaj deo grada stalno usput. Dolazimo u Batajnicu, Zemun Polje i industrijsku zonu.',
      'Pomažemo i na delu autoputa Beograd–Novi Sad kod Batajnice, gde se kvarovi često dešavaju u gustom saobraćaju.',
    ],
    okolina: ['Zemun', 'Novi Banovci', 'Stari Banovci', 'Nova Pazova'],
    slike: ['batajnicaMehanicar'],
    grupa: 'Beograd',
  },
  {
    slug: 'nova-pazova',
    mesto: 'Nova Pazova',
    uMestu: 'u Novoj Pazovi',
    dolazak: 'Do Nove Pazove stižemo za 10–15 min',
    title: 'Šlep služba Nova Pazova 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Nova Pazova – šlepanje automobila, kombija i motora, pomoć na putu 0–24h. Šlep Stojanović iz Banovaca: 063 55 85 81.',
    tekst: [
      'Nova Pazova je naš najbliži veći grad, a magistralni put i autoput prolaze tik uz nju. Šlepujemo vozila iz samog grada, iz industrijske zone i sa prilaznih puteva.',
      'Vozilo možemo odvesti do servisa u Pazovi, ili dalje – u Beograd, Novi Sad ili bilo gde u Srbiji.',
    ],
    okolina: ['Stara Pazova', 'Stari Banovci', 'Novi Banovci', 'Batajnica'],
    grupa: 'Srem',
    slike: ['novaPazovaIstovar'],
  },
  {
    slug: 'stara-pazova',
    mesto: 'Stara Pazova',
    uMestu: 'u Staroj Pazovi',
    dolazak: 'Brz dolazak na teren, 0–24h',
    title: 'Šlep služba Stara Pazova 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Stara Pazova 0–24h – brz dolazak na teren. Cena unapred, bez skrivenih troškova, plaćanje karticom. Pozovite 063 55 85 81.',
    tekst: [
      'Šlep u Staroj Pazovi – u centru grada, u industrijskoj zoni, na putu prema Inđiji i Novoj Pazovi ili kod petlje Stara Pazova na autoputu. Brzo izlazimo na teren, danju i noću.',
      'Vozimo do servisa, vulkanizera ili kuće u gradu, ili dalje gde vam treba. Cenu kažemo telefonom pre polaska i ona važi – bez skrivenih troškova.',
      'Plaćanje gotovinom ili karticom (Visa i Mastercard), uz fiskalni račun. Za firme izdajemo račun za plaćanje preko računa.',
      'Radimo u celoj opštini Stara Pazova – u gradu i u svim okolnim selima. Krećemo iz susednih Starih Banovaca, iz iste opštine.',
    ],
    okolina: ['Nova Pazova', 'Inđija', 'Stari Banovci', 'Belegiš', 'Vojka'],
    grupa: 'Srem',
    slike: ['staraPazovaElektricar', 'pazovaUtovar', 'noviBanovciPazovaSuv'],
  },
  {
    slug: 'indjija',
    mesto: 'Inđija',
    uMestu: 'u Inđiji',
    dolazak: 'Do Inđije stižemo za 15–20 min',
    title: 'Šlep služba Inđija 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Inđija – šlepanje vozila i pomoć na putu 0–24h: Inđija, Beška i autoput prema Novom Sadu. Šlep Stojanović: 063 55 85 81.',
    tekst: [
      'Inđija je na istom autoputu kao i Stari Banovci, pa do vas stižemo direktno autoputem – obično za 15–20 minuta. Radimo u Inđiji i okolnim selima.',
      'Ako vam vozilo stane na autoputu kod Inđije, pozovite nas – prevešćemo ga do servisa u Inđiji, Pazovi, Beogradu ili Novom Sadu.',
      'Pored same Inđije, brzo izlazimo na teren i u okolnim mestima – Beška (uključujući autoput i most kod Beške), Krčedin i Novi Karlovci. Dolazimo i u Maradik, Ljukovo, Čortanovce, Jarkovce i Slankamenačke Vinograde.',
    ],
    okolina: ['Stara Pazova', 'Nova Pazova', 'Stari Banovci', 'Slankamen'],
    grupa: 'Srem',
    slike: ['autoputIndjijaGuma', 'indjijaMehanicar', 'kanal'],
  },
  {
    slug: 'belegis-surduk-slankamen',
    mesto: 'Belegiš, Surduk i Slankamen',
    uMestu: 'u Belegišu, Surduku i Slankamenu',
    dolazak: 'Do Belegiša stižemo za 10 min, do Surduka i Slankamena za 15 min',
    title: 'Šlep služba Belegiš, Surduk, Slankamen 0–24h | Šlep Stojanović',
    description:
      'Šlep služba za Belegiš, Surduk, Stari i Novi Slankamen – šlepanje i pomoć na putu 0–24h. Šlep Stojanović iz Starih Banovaca: 063 55 85 81.',
    tekst: [
      'Podunavska sela uz Dunav – Belegiš, Surduk, Stari Slankamen i Novi Slankamen – nalaze se na putu koji ide iz Starih Banovaca uz reku. Zato do njih dolazimo direktno, bez obilaska kroz Beograd.',
      'Šlepujemo vozila iz sela, sa vikend naselja i sa puteva uz Dunav, i prevozimo ih do servisa u Pazovi, Inđiji ili Beogradu.',
    ],
    okolina: ['Stari Banovci', 'Stara Pazova', 'Inđija'],
    grupa: 'Srem',
  },
  {
    slug: 'zemun',
    mesto: 'Zemun',
    uMestu: 'u Zemunu',
    dolazak: 'Brz dolazak na teren, 0–24h',
    title: 'Šlep služba Zemun 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Zemun 0–24h – brz dolazak na teren. Cena unapred, bez skrivenih troškova, plaćanje karticom. Pozovite 063 55 85 81.',
    tekst: [
      'Šlep u Zemunu – u starom jezgru i Gornjem gradu, na Batajničkom drumu, u Ugrinovačkoj i Prvomajskoj ili na isključenju sa autoputa kod Ikarbusa. Brzo izlazimo na teren, danju i noću.',
      'Vozimo do servisa i ovlašćenih zastupnika u Zemunu i na Novom Beogradu, do kuće ili dalje – po Srbiji i iz inostranstva. Cenu kažemo telefonom pre polaska i ona važi – bez skrivenih troškova.',
      'Plaćanje gotovinom ili karticom (Visa i Mastercard), uz fiskalni račun. Za firme izdajemo račun za plaćanje preko računa.',
      'Radimo u celom Zemunu i okolini – Zemun Polje, Altina, Ugrinovci i Batajnica.',
    ],
    okolina: ['Novi Beograd', 'Batajnica', 'Zemun Polje', 'Ugrinovci', 'Beograd'],
    grupa: 'Beograd',
    slike: ['zemunPrvomajska', 'kombiIkarbus'],
  },
  {
    slug: 'novi-beograd',
    mesto: 'Novi Beograd',
    uMestu: 'na Novom Beogradu',
    dolazak: 'Do Novog Beograda stižemo za 20–30 min',
    title: 'Šlep služba Novi Beograd 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Novi Beograd – šlepanje automobila i pomoć na putu 0–24h. Šlep Stojanović: 063 55 85 81 (Viber, WhatsApp).',
    tekst: [
      'Na Novom Beogradu radimo u svim blokovima, na bulevarima i na auto-putu kroz grad. Šlepujemo vozila sa ulica, parkinga i iz garaža na otvorenom.',
      'Vozila sa Novog Beograda vozimo do servisa u Beogradu, ali i dalje – po Sremu, Srbiji i Evropi.',
    ],
    okolina: ['Zemun', 'Beograd', 'Batajnica'],
    grupa: 'Beograd',
    slike: ['nbg'],
  },
  {
    slug: 'beograd',
    mesto: 'Beograd',
    uMestu: 'u Beogradu',
    title: 'Šlep služba Beograd 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Beograd – šlepanje vozila, pomoć na putu i prevoz po Srbiji i Evropi, 0–24h. Šlep Stojanović: 063 55 85 81.',
    tekst: [
      'Pored Zemuna, Novog Beograda i Batajnice, dolazimo i u ostale delove Beograda. Pozovite nas i recite gde se nalazite.',
      'Iz Beograda prevozimo vozila i u druge gradove Srbije i u inostranstvo.',
    ],
    okolina: ['Zemun', 'Novi Beograd', 'Batajnica'],
    grupa: 'Beograd',
    slike: ['noviBanovciZvezdara', 'nbgUtovar'],
  },
  {
    slug: 'zemun-polje',
    mesto: 'Zemun Polje',
    uMestu: 'u Zemun Polju',
    dolazak: 'Do Zemun Polja stižemo za oko 20 min',
    title: 'Šlep služba Zemun Polje 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Zemun Polje – šlepanje vozila i pomoć na putu 0–24h, Zemun Polje, Altina i Kamendin. Šlep Stojanović: 063 55 85 81.',
    tekst: [
      'Zemun Polje je između Batajnice i Zemuna, na Batajničkom drumu kojim svakodnevno prolazimo ka Beogradu. Radimo u Zemun Polju, Altini, Kamendinu i Plavim horizontima.',
      'Neispravno vozilo vozimo do servisa u Zemun Polju, Zemunu ili Batajnici, ili do adrese koju vi odredite.',
    ],
    okolina: ['Batajnica', 'Zemun', 'Ugrinovci', 'Novi Beograd'],
    grupa: 'Beograd',
    slike: ['plaviHorizonti', 'zemunMetro'],
  },
  {
    slug: 'ugrinovci',
    mesto: 'Ugrinovci',
    uMestu: 'u Ugrinovcima',
    dolazak: 'Do Ugrinovaca stižemo za oko 20 min',
    title: 'Šlep služba Ugrinovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Ugrinovci – šlepanje vozila i pomoć na putu 0–24h u Ugrinovcima, Grmovcu i Busijama. Šlep Stojanović: 063 55 85 81.',
    tekst: [
      'Ugrinovci su prigradsko naselje Zemuna, između Batajnice i Dobanovaca. Dolazimo u Ugrinovce, Grmovac, Busije i okolna vikend naselja.',
      'Šlepujemo vozila sa ulica u naselju i sa puteva prema Batajnici, Dobanovcima i Novoj Pazovi.',
    ],
    okolina: ['Batajnica', 'Zemun Polje', 'Dobanovci', 'Nova Pazova'],
    grupa: 'Beograd',
    slike: ['kombiUgrinovci'],
  },
  {
    slug: 'surcin',
    mesto: 'Surčin',
    uMestu: 'u Surčinu',
    dolazak: 'Do Surčina stižemo za oko pola sata',
    title: 'Šlep služba Surčin 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Surčin – šlepanje vozila i pomoć na putu 0–24h u opštini Surčin i kod aerodroma Nikola Tesla. Šlep Stojanović: 063 55 85 81.',
    tekst: [
      'Radimo u celoj opštini Surčin – u samom Surčinu, Jakovu, Bečmenu, Boljevcima i Progaru, kao i na putevima oko aerodroma Nikola Tesla.',
      'Vozilo iz Surčina prevozimo do servisa na Novom Beogradu, u Zemunu ili Sremu, a po dogovoru i dalje po Srbiji.',
    ],
    okolina: ['Dobanovci', 'Pećinci i Šimanovci', 'Novi Beograd', 'Zemun', 'Ugrinovci'],
    slike: ['surcinBatajnica'],
    grupa: 'Beograd',
  },
  {
    slug: 'dobanovci',
    mesto: 'Dobanovci',
    uMestu: 'u Dobanovcima',
    dolazak: 'Do Dobanovaca stižemo za 20–30 min',
    title: 'Šlep služba Dobanovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Dobanovci – šlepanje vozila i pomoć na putu 0–24h, Dobanovci, industrijska zona i petlja. Šlep Stojanović: 063 55 85 81.',
    tekst: [
      'Dobanovci su na raskrsnici važnih puteva – kod petlje Dobanovci se spajaju autoput prema Šidu i obilaznica oko Beograda. Zato ovde često ima kvarova i zastoja.',
      'Šlepujemo vozila iz naselja, iz industrijske zone i sa prilaza petlji, i prevozimo ih do servisa u Surčinu, Zemunu, Beogradu ili Sremu.',
    ],
    okolina: ['Surčin', 'Ugrinovci', 'Pećinci i Šimanovci', 'Batajnica', 'Novi Beograd'],
    grupa: 'Beograd',
  },
  {
    slug: 'vojka',
    mesto: 'Vojka',
    uMestu: 'u Vojki',
    dolazak: 'Do Vojke stižemo za 15–20 min',
    title: 'Šlep služba Vojka 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Vojka – šlepanje vozila i pomoć na putu 0–24h u Vojki i okolini. Šlep Stojanović iz opštine Stara Pazova: 063 55 85 81.',
    tekst: [
      'Vojka je selo u našoj opštini Stara Pazova, zapadno od Nove Pazove. Iz Banovaca do vas stižemo bez obilaska kroz Beograd.',
      'Šlepujemo automobile, kombije i poljoprivredne mašine iz sela i sa puteva prema Novoj i Staroj Pazovi, i vozimo ih do servisa u Pazovi ili dalje.',
    ],
    okolina: ['Nova Pazova', 'Stara Pazova', 'Stari Banovci', 'Inđija'],
    grupa: 'Srem',
  },
  {
    slug: 'pecinci-simanovci',
    mesto: 'Pećinci i Šimanovci',
    uMestu: 'u Pećincima i Šimanovcima',
    dolazak: 'Do Šimanovaca stižemo za 20–30 min',
    title: 'Šlep služba Pećinci i Šimanovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Pećinci i Šimanovci – šlepanje vozila i pomoć na putu 0–24h, i na autoputu Beograd–Zagreb (E70). Pozovite 063 55 85 81.',
    tekst: [
      'Pokrivamo Šimanovce, Pećince, Popince i okolna mesta u opštini Pećinci, kao i deonicu autoputa Beograd–Zagreb (E70) od petlje Dobanovci do naplatne stanice Šimanovci i izlaza za Pećince.',
      'Šlepujemo vozila iz naselja, iz industrijske zone u Šimanovcima, sa magistralnog puta i sa autoputa, i prevozimo ih do servisa u Pećincima, Sremu ili Beogradu, ili do adrese koju vi odredite.',
    ],
    okolina: ['Dobanovci', 'Surčin', 'Ugrinovci', 'Vojka'],
    grupa: 'Srem',
  },
  {
    slug: 'autoput-beograd-novi-sad',
    mesto: 'Autoput Beograd–Novi Sad i Beograd–Zagreb',
    uMestu: 'na autoputu Beograd–Novi Sad i Beograd–Zagreb',
    dolazak: 'Na autoput izlazimo za 5 min',
    title: 'Šlep služba na autoputu BG–Novi Sad i BG–Zagreb 0–24h | Šlep Stojanović',
    description:
      'Kvar na autoputu? Šlep i pomoć na putu 0–24h na autoputu Beograd–Novi Sad i Beograd–Zagreb (E70), do Novog Sada, Rume i dalje. Pozovite 063 55 85 81.',
    tekst: [
      'Sedište nam je u Starim Banovcima, između dva autoputa. Na autoputu Beograd–Novi Sad najčešće intervenišemo na deonici od Beograda, preko Batajnice i Pazove, do Inđije, a dolazimo i dalje – do Novog Sada i po celoj Srbiji.',
      'Na autoputu Beograd–Zagreb (E70) najčešće radimo na deonici od Novog Beograda, preko petlje Dobanovci i Surčina, do naplatne stanice Šimanovci i izlaza za Pećince, a po potrebi i dalje ka Rumi i Sremskoj Mitrovici. Dolazimo i na obilaznicu oko Beograda.',
      'Ako vam vozilo stane na autoputu: uključite sva četiri pokazivača pravca, obucite prsluk, postavite trougao i sklonite se iza zaštitne ograde. Zatim nas pozovite i recite smer i približno mesto (najbliži izlaz ili kilometar).',
      'Treba vam šlep služba na autoputu ili u blizini? Radimo 0–24h, i noću, vikendom i praznikom – pozovite 063 55 85 81 ili pošaljite lokaciju preko Vibera ili WhatsApp-a.',
    ],
    okolina: ['Batajnica', 'Nova Pazova', 'Inđija', 'Dobanovci', 'Pećinci i Šimanovci'],
    grupa: 'Autoput',
    slike: ['autoputAltina', 'autoputIndjija', 'pazovaUtovar', 'madjarska'],
  },
];

export const nadjiLokaciju = (mesto: string) =>
  lokacije.find((l) => l.mesto === mesto) ?? lokacije.find((l) => l.mesto.includes(mesto));

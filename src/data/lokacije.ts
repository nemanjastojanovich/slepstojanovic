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
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Stari Banovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Stari Banovci 0–24h – lokalni šlep iz samih Banovaca. Brz izlazak na teren, povoljna cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Stari Banovci su naša baza – ovde živimo i odavde polazimo na svaku intervenciju. Šlep ne dolazi iz Beograda, nego iz vašeg mesta, pa na teren izlazimo odmah po pozivu – 0–24h, i vikendom i praznikom.',
      'Šlepujemo vozila sa svih ulica u Banovcima, sa obale Dunava i vikend naselja, kao i sa puteva prema Novoj Pazovi i Batajnici.',
      'Za lokalnu vožnju cena je povoljna i dogovara se unapred, bez skrivenih troškova. Plaćate gotovinom ili karticom (Visa i Mastercard), uz fiskalni račun.',
    ],
    okolina: ['Novi Banovci', 'Nova Pazova', 'Belegiš', 'Batajnica'],
    grupa: 'Srem',
    slike: ['stariBanovciUtovarPazova', 'stariBanovciMehanicar', 'posejdon'],
  },
  {
    slug: 'novi-banovci',
    mesto: 'Novi Banovci',
    uMestu: 'u Novim Banovcima',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Novi Banovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Novi Banovci 0–24h – komšijski šlep iz Starih Banovaca. Brz izlazak na teren, povoljna cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Šlep u Novim Banovcima – u naselju, na starom putu Beograd–Novi Sad koji prolazi kroz Nove Banovce i u delu prema Dunavu. Sedište nam je odmah do vas, u Starim Banovcima, pa na teren izlazimo odmah – danju i noću, i vikendom i praznikom.',
      'Prevozimo vozila do servisa u Banovcima, Pazovi, Batajnici ili Zemunu, ili do adrese koju vi odredite.',
      'Cena je povoljna jer smo vam komšije – nema dugog puta do vas. Kažemo je pre polaska i ona važi. Gotovina ili kartica, fiskalni račun, a za firme plaćanje preko računa.',
    ],
    okolina: ['Stari Banovci', 'Nova Pazova', 'Batajnica'],
    slike: ['noviBanovciKanal', 'noviBanovciKablar'],
    grupa: 'Srem',
  },
  {
    slug: 'batajnica',
    mesto: 'Batajnica',
    uMestu: 'u Batajnici',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Batajnica 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Batajnica 0–24h – brz izlazak na teren, i na autoputu kod Batajnice. Povoljna cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Šlep u Batajnici – na Batajničkom drumu, u industrijskoj zoni, u naseljima prema Zemun Polju i na autoputu Beograd–Novi Sad kod Batajnice. Na teren izlazimo brzo, danju i noću, i vikendom i praznikom.',
      'Na delu autoputa kod Batajnice kvarovi se često dešavaju u gustom saobraćaju – vozilo sklanjamo sa puta i vozimo do servisa u Batajnici, Zemunu ili do vaše adrese.',
      'Cena je povoljna i poznata pre polaska, bez skrivenih troškova. Možete platiti i karticom (Visa i Mastercard); izdajemo fiskalni račun, a firmama račun za plaćanje preko računa.',
    ],
    okolina: ['Zemun', 'Novi Banovci', 'Stari Banovci', 'Nova Pazova'],
    slike: ['batajnicaMehanicar'],
    grupa: 'Beograd',
  },
  {
    slug: 'nova-pazova',
    mesto: 'Nova Pazova',
    uMestu: 'u Novoj Pazovi',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Nova Pazova 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Nova Pazova 0–24h – brz izlazak na teren u gradu, industrijskoj zoni i na autoputu. Povoljna cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Šlep u Novoj Pazovi – u centru, u industrijskoj zoni, na magistralnom putu koji prolazi kroz grad i na autoputu tik uz Novu Pazovu. Na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Vozilo možemo odvesti do servisa u Pazovi, ili dalje – u Beograd, Novi Sad ili bilo gde u Srbiji.',
      'Cenu dogovaramo pre polaska – povoljno i bez iznenađenja. Plaćanje gotovinom ili karticom, uz fiskalni račun; za firme račun za plaćanje preko računa.',
      'Sedište nam je u susednim Starim Banovcima, u istoj opštini Stara Pazova.',
    ],
    okolina: ['Stara Pazova', 'Stari Banovci', 'Novi Banovci', 'Batajnica'],
    grupa: 'Srem',
    slike: ['novaPazovaIstovar'],
  },
  {
    slug: 'stara-pazova',
    mesto: 'Stara Pazova',
    uMestu: 'u Staroj Pazovi',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Stara Pazova 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Stara Pazova 0–24h – brz izlazak na teren. Povoljna cena unapred, bez skrivenih troškova, plaćanje karticom. Pozovite 063 55 85 81.',
    tekst: [
      'Šlep u Staroj Pazovi – u centru grada, u industrijskoj zoni, na putu prema Inđiji i Novoj Pazovi ili kod petlje Stara Pazova na autoputu. Brzo izlazimo na teren, 0–24h, i vikendom i praznikom.',
      'Vozimo do servisa, vulkanizera ili kuće u gradu, ili dalje gde vam treba. Cena je povoljna – kažemo je telefonom pre polaska i ona važi, bez skrivenih troškova.',
      'Plaćanje gotovinom ili karticom (Visa i Mastercard), uz fiskalni račun. Za firme izdajemo račun za plaćanje preko računa.',
      'Radimo u celoj opštini Stara Pazova – u gradu, u Golubincima, Krnješevcima, Vojki i ostalim selima opštine. Krećemo iz susednih Starih Banovaca, iz iste opštine.',
    ],
    okolina: ['Nova Pazova', 'Inđija', 'Stari Banovci', 'Belegiš', 'Vojka'],
    grupa: 'Srem',
    slike: ['staraPazovaElektricar', 'pazovaUtovar', 'noviBanovciPazovaSuv'],
  },
  {
    slug: 'indjija',
    mesto: 'Inđija',
    uMestu: 'u Inđiji',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Inđija 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Inđija 0–24h – brz izlazak na teren u Inđiji, Beški i na autoputu ka Novom Sadu. Povoljna cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Šlep u Inđiji – u gradu, u industrijskoj zoni i na autoputu Beograd–Novi Sad kod Inđije. Na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Ako vam vozilo stane na autoputu kod Inđije, pozovite nas – prevešćemo ga do servisa u Inđiji, Pazovi, Beogradu ili Novom Sadu.',
      'Pored same Inđije, brzo izlazimo na teren i u okolnim mestima – Beška (uključujući autoput i most kod Beške), Krčedin i Novi Karlovci. Dolazimo i u Maradik, Ljukovo, Čortanovce, Jarkovce i Slankamenačke Vinograde.',
      'Cena je povoljna i dogovara se pre polaska, bez skrivenih troškova. Plaćate gotovinom ili karticom (Visa i Mastercard), uz fiskalni račun.',
    ],
    okolina: ['Stara Pazova', 'Nova Pazova', 'Stari Banovci', 'Slankamen'],
    grupa: 'Srem',
    slike: ['autoputIndjijaGuma', 'indjijaMehanicar', 'kanal'],
  },
  {
    slug: 'belegis-surduk-slankamen',
    mesto: 'Belegiš, Surduk i Slankamen',
    uMestu: 'u Belegišu, Surduku i Slankamenu',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Belegiš, Surduk, Slankamen 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Belegiš, Surduk, Stari i Novi Slankamen 0–24h – brz izlazak na teren, i do vikend naselja uz Dunav. Povoljna cena unapred. 063 55 85 81.',
    tekst: [
      'Šlep za podunavska sela – Belegiš, Surduk, Stari i Novi Slankamen. Do vas dolazimo putem uz Dunav, direktno iz susednih Starih Banovaca, bez obilaska kroz Beograd – zato na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Šlepujemo vozila iz sela, sa vikend naselja i sa puteva uz Dunav, i prevozimo ih do servisa u Pazovi, Inđiji ili Beogradu.',
      'Cenu kažemo pre polaska i povoljna je, jer smo vam blizu. Možete platiti i karticom, uz fiskalni račun.',
    ],
    okolina: ['Stari Banovci', 'Stara Pazova', 'Inđija'],
    grupa: 'Srem',
  },
  {
    slug: 'zemun',
    mesto: 'Zemun',
    uMestu: 'u Zemunu',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Zemun 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Zemun 0–24h – brz izlazak na teren. Povoljna cena unapred, bez skrivenih troškova, plaćanje karticom. Pozovite 063 55 85 81.',
    tekst: [
      'Šlep u Zemunu – u starom jezgru i Gornjem gradu, na Batajničkom drumu, u Ugrinovačkoj i Prvomajskoj ili na isključenju sa autoputa kod Ikarbusa. Brzo izlazimo na teren, 0–24h, i vikendom i praznikom.',
      'Vozimo do servisa i ovlašćenih zastupnika u Zemunu i na Novom Beogradu, do kuće ili dalje – po Srbiji i iz inostranstva. Cena je povoljna – kažemo je telefonom pre polaska i ona važi, bez skrivenih troškova.',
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
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Novi Beograd 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Novi Beograd 0–24h – brz izlazak na teren u svim blokovima i na autoputu kroz grad. Povoljna cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Na Novom Beogradu radimo u svim blokovima, na bulevarima i na autoputu kroz grad. Šlepujemo vozila sa ulica, parkinga i iz garaža na otvorenom – na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Vozila sa Novog Beograda vozimo do servisa u Beogradu, ali i dalje – po Sremu, Srbiji i Evropi.',
      'Cenu kažemo pre polaska – povoljnu i bez skrivenih troškova. Plaćanje gotovinom ili karticom (Visa i Mastercard), uz fiskalni račun; firmama izdajemo račun.',
    ],
    okolina: ['Zemun', 'Beograd', 'Batajnica'],
    grupa: 'Beograd',
    slike: ['nbg'],
  },
  {
    slug: 'beograd',
    mesto: 'Beograd',
    uMestu: 'u Beogradu',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Beograd 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Beograd 0–24h – šlepanje vozila, pomoć na putu i prevoz po Srbiji i Evropi. Cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Pored Zemuna, Novog Beograda i Batajnice, dolazimo i u ostale delove Beograda – 0–24h, i vikendom i praznikom. Pozovite nas i recite gde se nalazite.',
      'Iz Beograda prevozimo vozila i u druge gradove Srbije i u inostranstvo.',
      'Cenu kažemo pre polaska i ona važi – bez skrivenih troškova. Možete platiti i karticom, uz fiskalni račun.',
    ],
    okolina: ['Zemun', 'Novi Beograd', 'Batajnica'],
    grupa: 'Beograd',
    slike: ['noviBanovciZvezdara', 'nbgUtovar'],
  },
  {
    slug: 'zemun-polje',
    mesto: 'Zemun Polje',
    uMestu: 'u Zemun Polju',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Zemun Polje 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Zemun Polje 0–24h – Zemun Polje, Altina, Kamendin. Brz izlazak na teren, povoljna cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Šlep u Zemun Polju – na Batajničkom drumu, u Altini, Kamendinu i Plavim horizontima. Na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Neispravno vozilo vozimo do servisa u Zemun Polju, Zemunu ili Batajnici, ili do adrese koju vi odredite.',
      'Cena je povoljna i poznata pre polaska, bez skrivenih troškova. Gotovina ili kartica (Visa i Mastercard), uz fiskalni račun.',
    ],
    okolina: ['Batajnica', 'Zemun', 'Ugrinovci', 'Novi Beograd'],
    grupa: 'Beograd',
    slike: ['plaviHorizonti', 'zemunMetro'],
  },
  {
    slug: 'ugrinovci',
    mesto: 'Ugrinovci',
    uMestu: 'u Ugrinovcima',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Ugrinovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Ugrinovci 0–24h – Ugrinovci, Grmovac, Busije. Brz izlazak na teren, povoljna cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Šlep u Ugrinovcima – u naselju, u Grmovcu, Busijama i okolnim vikend naseljima. Na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Šlepujemo vozila sa ulica u naselju i sa puteva prema Batajnici, Dobanovcima i Novoj Pazovi, a dolazimo i kad vam vozilo stane na autoputu u blizini.',
      'Cenu dogovaramo pre polaska – povoljno i bez skrivenih troškova. Plaćanje gotovinom ili karticom, uz fiskalni račun.',
    ],
    okolina: ['Batajnica', 'Zemun Polje', 'Dobanovci', 'Nova Pazova'],
    grupa: 'Beograd',
    slike: ['kombiUgrinovci'],
  },
  {
    slug: 'surcin',
    mesto: 'Surčin',
    uMestu: 'u Surčinu',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Surčin 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Surčin 0–24h – Surčin, Jakovo, Bečmen, Progar i okolina aerodroma. Brz izlazak na teren, cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Radimo u celoj opštini Surčin – u samom Surčinu, Jakovu, Bečmenu, Boljevcima i Progaru, kao i na putevima oko aerodroma Nikola Tesla. Na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Vozilo iz Surčina prevozimo do servisa na Novom Beogradu, u Zemunu ili Sremu, a po dogovoru i dalje po Srbiji.',
      'Cenu kažemo pre polaska i ona važi – povoljno, bez skrivenih troškova. Možete platiti i karticom (Visa i Mastercard), uz fiskalni račun.',
    ],
    okolina: ['Dobanovci', 'Pećinci i Šimanovci', 'Novi Beograd', 'Zemun', 'Ugrinovci'],
    slike: ['surcinBatajnica'],
    grupa: 'Beograd',
  },
  {
    slug: 'dobanovci',
    mesto: 'Dobanovci',
    uMestu: 'u Dobanovcima',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Dobanovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Dobanovci 0–24h – naselje, industrijska zona i petlja Dobanovci. Brz izlazak na teren, povoljna cena unapred. 063 55 85 81.',
    tekst: [
      'Dobanovci su na raskrsnici važnih puteva – kod petlje Dobanovci se spajaju autoput prema Šidu i obilaznica oko Beograda. Zato ovde često ima kvarova i zastoja, a mi na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Šlepujemo vozila iz naselja, iz industrijske zone i sa prilaza petlji, i prevozimo ih do servisa u Surčinu, Zemunu, Beogradu ili Sremu.',
      'Cena je povoljna i dogovara se pre polaska. Plaćanje gotovinom ili karticom, uz fiskalni račun; firmama izdajemo račun za plaćanje preko računa.',
    ],
    okolina: ['Surčin', 'Ugrinovci', 'Pećinci i Šimanovci', 'Batajnica', 'Novi Beograd'],
    grupa: 'Beograd',
  },
  {
    slug: 'vojka',
    mesto: 'Vojka',
    uMestu: 'u Vojki',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Vojka 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Vojka 0–24h – brz izlazak na teren u selu i na putevima prema Pazovi. Povoljna cena unapred, plaćanje karticom. 063 55 85 81.',
    tekst: [
      'Šlep u Vojki – u selu, na putevima prema Novoj i Staroj Pazovi i u ataru. Vojka je u našoj opštini Stara Pazova, pa na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Šlepujemo automobile, kombije i poljoprivredne mašine i vozimo ih do servisa u Pazovi ili dalje.',
      'Cenu kažemo pre polaska – povoljnu i bez iznenađenja. Možete platiti i karticom (Visa i Mastercard), uz fiskalni račun.',
    ],
    okolina: ['Nova Pazova', 'Stara Pazova', 'Stari Banovci', 'Inđija'],
    grupa: 'Srem',
  },
  {
    slug: 'pecinci-simanovci',
    mesto: 'Pećinci i Šimanovci',
    uMestu: 'u Pećincima i Šimanovcima',
    dolazak: 'Brz izlazak na teren · 0–24h, vikendom i praznikom',
    title: 'Šlep služba Pećinci i Šimanovci 0–24h | Šlep Stojanović',
    description:
      'Šlep služba Pećinci i Šimanovci 0–24h – i na autoputu Beograd–Zagreb (E70). Brz izlazak na teren, povoljna cena unapred. 063 55 85 81.',
    tekst: [
      'Pokrivamo Šimanovce, Pećince, Popince i okolna mesta u opštini Pećinci, kao i deonicu autoputa Beograd–Zagreb (E70) od petlje Dobanovci do naplatne stanice Šimanovci i izlaza za Pećince. Na teren izlazimo brzo, 0–24h, i vikendom i praznikom.',
      'Šlepujemo vozila iz naselja, iz industrijske zone u Šimanovcima, sa magistralnog puta i sa autoputa, i prevozimo ih do servisa u Pećincima, Sremu ili Beogradu, ili do adrese koju vi odredite.',
      'Cena je povoljna i poznata pre polaska, bez skrivenih troškova. Plaćanje gotovinom ili karticom, uz fiskalni račun; za firme račun preko računa.',
    ],
    okolina: ['Dobanovci', 'Surčin', 'Ugrinovci', 'Vojka'],
    grupa: 'Srem',
  },
  {
    slug: 'autoput-beograd-novi-sad',
    mesto: 'Autoput Beograd–Novi Sad i Beograd–Zagreb',
    uMestu: 'na autoputu Beograd–Novi Sad i Beograd–Zagreb',
    dolazak: 'Na autoput izlazimo za 5 min',
    title: 'Šlep služba autoput 0–24h – BG–Novi Sad i BG–Zagreb | Šlep Stojanović',
    description:
      'Šlep služba autoput 0–24h – kvar na autoputu Beograd–Novi Sad ili Beograd–Zagreb (E70)? Brz izlazak na teren, cena unapred. Pozovite 063 55 85 81.',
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

/* Miamol — Kolekcija igrica */
(function () {
  "use strict";

  var CATS = {
    arkada: "Arkada",
    slagalica: "Slagalica",
    drustvena: "Društvena",
    opustajuca: "Opuštajuća",
    novogodisnja: "Novogodišnja"
  };

  var BASE = "https://webglowstudio.github.io/";

  // date = datum objave (za sortiranje)
  var GAMES = [
    { repo: "SrecniVatromet", title: "Srećni vatromet", cat: "arkada", date: "2027-01-01", art: "vatromet",
      desc: "Nebo puno srećnih znakova: dodirni mesto gde ih ima najviše, pusti raketu i napravi lančani vatromet kroz svih 12 meseci 2027." },
    { repo: "KockicaSrece", title: "Kockica sreće", cat: "slagalica", date: "2026-12-31", art: "kockicesrece",
      desc: "Baci dve kockice i izaberi potez: zbir, razliku ili samo jednu kockicu. Pet nivoa u kojima biraš broj koji ti treba." },
    { repo: "CvetnaBasta", title: "Cvetna bašta", cat: "slagalica", date: "2026-12-31", art: "basta",
      desc: "Pusti cvet u žardinjeru, a dva ista cveta se spajaju u veći. Usput pomažu leptir i vetar, a bašta donosi zaradu." },
    { repo: "TihaNoc", title: "Tiha Noć", cat: "opustajuca", date: "2026-12-30", art: "tihanoc",
      desc: "Pet tihih nivoa za lagano uspavljivanje: ugasi osvetljene prozore, spoji zvezde i skloni oblake sa meseca. Bez tajmera, bez žurbe." },
    { repo: "MollySreca", title: "Molly & Srećni Skok", cat: "arkada", date: "2026-12-29", art: "mollysreca",
      desc: "Čarobna noćna avantura kroz 10 nivoa i sazvežđa: Molly trči i skače, skuplja zvezdice, pare i deteline, a mehurićima gasi vatru." },
    { repo: "MollyIKoske", title: "Molly i koske", cat: "arkada", date: "2026-12-29", art: "mollykoske",
      desc: "Molly trči i skače kroz nivoe pod novogodišnjim snegom i skuplja koske, dok je na putu čekaju golubovi, barice i usisivač." },
    { repo: "CarobniIrskiKutak", title: "Čarobni irski kutak", cat: "opustajuca", date: "2026-12-28", art: "irska",
      desc: "Irska noćna dolina: dodirni ugašene fenjere i prozore da dolina zasvetli, uhvati zvezdu padalicu i prati mapu tajnih koraka." },
    { repo: "UspavajGradic", title: "Uspavaj gradić", cat: "opustajuca", date: "2026-12-28", art: "gradic",
      desc: "Dodirni osvetljene prozore i ugasi svetla, ulicu po ulicu, od snežne ulice do zvezdane. Svaki ugašeni prozor donosi lepu misao." },
    { repo: "ZeleKula", title: "Žele kula", cat: "arkada", date: "2026-12-25", art: "zele",
      desc: "Žele sam skače, a ti ga prstom vodiš levo i desno uz kulu. Ako padne, balončić ga vrati gore. Bez žurbe." },
    { repo: "Zvezdanasoba", title: "Zvezdana soba", cat: "opustajuca", date: "2026-12-13", art: "soba",
      desc: "Mesto za mir, sreću i dobre poslove: složi sazvežđa u igri, uhvati zvezdu padalicu i zamisli želju, uz tarot, afirmacije i disanje." },
    { repo: "Kappokap", title: "Kap po kap", cat: "opustajuca", date: "2026-12-09", art: "kap",
      desc: "Pomeraj medu levo i desno i hvataj kapi kiše. Svaka uhvaćena kap donosi jednu lepu misao." },
    { repo: "Sazvezdjeparova", title: "Sazvežđe parova", cat: "opustajuca", date: "2026-12-09", art: "parovi",
      desc: "Mirna igra pamćenja pod zvezdama: pronađi parove karata. Nema tajmera, nema bodova i nema greške, samo ti, nebo i zvezde." },
    { repo: "Lavirintpara", title: "Lavirint para", cat: "slagalica", date: "2026-12-08", art: "lavirint",
      desc: "Pronađi put kroz lavirint i pokupi sve pare kroz 5 nivoa. Krećeš se strelicama ili dugmadima na telefonu i paziš na tri srca." },
    { repo: "Spojpare", title: "Spoji pare", cat: "slagalica", date: "2026-12-08", art: "spoj",
      desc: "Prevuci pločicu ili dodirni dve susedne i složi tri iste u nizu. Deset nivoa u kojima skupljaš pare u ograničenom broju poteza." },
    { repo: "Uhvatizvezdu", title: "Uhvati zvezdu", cat: "arkada", date: "2026-12-03", art: "uhvati",
      desc: "Igra refleksa: tapni tačno kad je zlatna zvezda u zelenoj zoni. Pogodi što više puta, ali pazi, posle tri promašaja je kraj." },
    { repo: "Tihosazvezdje", title: "Tiho sazvežđe", cat: "opustajuca", date: "2026-12-03", art: "tihosazv",
      desc: "Zvezde, dah, zahvalnost i malo maštanja. Dodirni nebo, prati krug disanja i sačuvaj zahvalnost kao zvezdu. Bez poena, bez žurbe." },
    { repo: "Zvezdanipoklon", title: "Zvezdana zarada", cat: "arkada", date: "2026-12-01", art: "zarada",
      desc: "Poveži zvezde u sazvežđa dodirujući ih redom i hvataj zlatnike koji padaju s neba. Kometa donosi duplu zaradu." },
    { repo: "Uspavanka", title: "Uhvati notu", cat: "arkada", date: "2026-12-01", art: "nota",
      desc: "Pomeraj gitaru prstom i hvataj crne note. Svaka uhvaćena nota svira sledeći ton pesmice, a budilnik, bubanj i trubu izbegavaj." },
    { repo: "Najglupljaigrica", title: "Najgluplja igrica na svetu", cat: "slagalica", date: "2026-11-29", art: "najgluplja",
      desc: "Deset nivoa namerno zbunjujućih zadataka: dugmad lažu, uputstva varaju, a ponekad je najbolje ne dirati baš ništa." },
    { repo: "Sjajkonakuli", title: "Sjajko na kuli", cat: "arkada", date: "2026-11-25", art: "sjajko",
      desc: "Trči levo-desno i skači uz kulu u stilu Icy Tower. Što brže trčiš, to viši skok, a nizom skokova praviš kombo. Samo nemoj da padneš!" },
    { repo: "Ugasikisu", title: "Ugasi kišu", cat: "arkada", date: "2026-11-24", art: "kisa",
      desc: "Ljuti oblaci hoće da poplave dvorište. Tapni ih ili prevuci prstom da se smire, uhvati zlatne kapi i vrati sunce." },
    { repo: "Kockica", title: "Kockica", cat: "drustvena", date: "2026-11-23", art: "kockica",
      desc: "Avantura za jednog igrača: izaberi lika, baci kocku sa dvadeset strana i kreni iz krčme, kroz šumu i tamnicu, sve do zmaja." },
    { repo: "Kuladoneba", title: "Kula do neba", cat: "arkada", date: "2026-11-23", art: "kula",
      desc: "Kran ljulja blok levo-desno: tapni da ga pustiš i ređaj zgradu što više. Savršeno poravnanje daje bonus, a promašaj odnosi jedno srce." },
    { repo: "Pernatainvazija", title: "Pernata invazija", cat: "arkada", date: "2026-11-22", art: "perje",
      desc: "Kokoške su krenule u napad! Pomeraj avion na sve strane, on puca sam, a ti pazi na municiju i izbegavaj jaja. Svaki peti nivo vodi gazdarica kokoška." },
    { repo: "Neljutisecovece", title: "Ne ljuti se čoveče", cat: "drustvena", date: "2026-11-21", art: "neljuti",
      desc: "Klasična društvena igra od početka do pobede: izaberi boju, broj figurica, broj igrača i težinu računara, pa baci kockicu." },
    { repo: "Igrica", title: "Sjajna staza", cat: "arkada", date: "2026-11-18", art: "staza",
      desc: "Mala sjajna avantura kroz 14 nivoa: skači, pokupi zvezdice, preskoči šiljke i pokretne daske i stigni do zastave." },
    { repo: "Memorija", title: "Memorija", cat: "slagalica", date: "2026-11-18", art: "memorija",
      desc: "Igrica pamćenja: otvori dve karte, a ako su iste, ostaju otvorene. Prođi svih šest nivoa i sakupi zvezdice." },
    { repo: "Webglowgames", title: "Glow Igraonica", cat: "drustvena", date: "2026-11-08", art: "igraonica",
      desc: "Šest igrica na jednom mestu: Zmija, 2048, Ponovi niz, Minolovac, Ne ljuti se čoveče i Kviz, sa čuvanjem rekorda." },
    { repo: "nocneigre1", title: "Noćna Arkada", cat: "drustvena", date: "2026-09-03", art: "nocna",
      desc: "Pet malih igrica za kasne sate: Iks-Oks, Memori, Kamen-Papir-Makaze, Brza meta i Brzi račun, sa praćenjem poena." },
    { repo: "trkakonja", title: "Trka konja", cat: "arkada", date: "2026-07-21", art: "konji",
      desc: "Izaberi svog konja, trči i skači preko prepreka i izdrži što duže možeš. Meri se vreme i najbolji rezultat." },
    { repo: "raznovrsnikviz", title: "Raznovrsni kviz", cat: "drustvena", date: "2026-07-17", art: "kviz",
      desc: "15 pitanja kroz 3 nivoa: geografija, nauka, istorija, sport, umetnost i još toga. Vreme za odgovor se skraćuje kako nivo raste." }
  ];


  var KINDS = { rodjendanska: "Rođendanska", novogodisnja: "Novogodišnja" };
  var CARDS = [
    { repo: "Patronus2027", title: "Expecto Patronum · Milica i Miloš", kind: "novogodisnja", art: "patronus",
      desc: "Novogodišnja čarolija za 2027: izgovori „Expecto Patronum“ i pojavi se Patronus pod mesečinom, uz čestitku za Milicu i Miloša." },
    { repo: "AIKreator2027", title: "Expecto Patronum · AI Kreator zajednica", kind: "novogodisnja", art: "aikreator",
      desc: "Novogodišnja čarolija za AI Kreator zajednicu: plavi Patronus, mozak satkan od svetlosti, donosi čestitku za 2027. godinu." },
    { repo: "MilicaRodjendan", title: "Srećan rođendan, Milice!", kind: "rodjendanska", art: "milica",
      desc: "Čarobna rođendanska čestitka: dodirni pismo da počne čarolija, uhvati leteća pisma i duni svećicu na Peronu 9¾." },
    { repo: "Pucniodsrece", title: "Pucni od sreće", kind: "rodjendanska", art: "pucni",
      desc: "Rođendanska čestitka-igra za 30. rođendan: skupljaj poljupce da napuniš srce, hvataj poklončiće i bombone, a kišu i limune zaobiđi." },
    { repo: "Zetovrodjendan", title: "Miloš hvata rođendan", kind: "rodjendanska", art: "milos",
      desc: "Rođendanska čestitka-igra: hvataj cigare, džojstike, poklončiće i viski sa ledom, a bombone zaobiđi jer se lepe. Svaki ulov svira notu pesme." },
    { repo: "Srecnanovagodina", title: "Okiti jelku · 2027", kind: "novogodisnja", art: "jelka",
      desc: "Novogodišnja čestitka za 2027: izaberi boju, prevuci ukrase na jelku i dodaj zvezdu na vrh, pa upali sijalice." },
    { repo: "Ljubimdapukne", title: "Ljubim da pukne", kind: "rodjendanska", art: "ljubim",
      desc: "Rođendanska čestitka-igra za 40. rođendan: skupljaj poljupce da napuniš srce, hvataj poklončiće i bombone i stigni do torte." }
  ];

  /* ---------- ilustracije ---------- */
  var GOLD = "#d9b36a", GOLD2 = "#f2d49c", CREAM = "#f6ecd9", INK = "#1a1410";

  function spark(x, y, s, fill) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-10C.6-3.2 3.2-.6 10 0 3.2.6.6 3.2 0 10-.6 3.2-3.2.6-10 0-3.2-.6-.6-3.2 0-10Z" fill="' + (fill || GOLD2) + '"/>';
  }
  function stars(seed, n, fill) {
    var out = "", s = seed * 9301 + 49297;
    for (var i = 0; i < n; i++) {
      s = (s * 9301 + 49297) % 233280; var x = 8 + (s / 233280) * 304;
      s = (s * 9301 + 49297) % 233280; var y = 8 + (s / 233280) * 120;
      s = (s * 9301 + 49297) % 233280; var r = 0.8 + (s / 233280) * 1.3;
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + r.toFixed(1) + '" fill="' + (fill || GOLD2) + '" opacity=".75"/>';
    }
    return out;
  }
  function bg(id, dark) {
    if (dark) return '<defs><linearGradient id="b' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b221b"/><stop offset="1" stop-color="#120e0b"/></linearGradient></defs><rect width="320" height="200" fill="url(#b' + id + ')"/>';
    return '<defs><linearGradient id="b' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f0e2"/><stop offset="1" stop-color="#eadcc4"/></linearGradient></defs><rect width="320" height="200" fill="url(#b' + id + ')"/>';
  }
  function dog(x, y, s, fur, dark) {
    // kovrdžavi lagoto iz profila: telo, glava, uvo, noge, rep
    var line = "#4a3522";
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="' + line + '" stroke-width="1.6" stroke-linejoin="round">' +
      '<path d="M4 30c-8 0-10-8-6-14 2-3 6-3 7 0" fill="' + fur + '" stroke-linecap="round"/>' +
      '<rect x="12" y="40" width="7" height="18" rx="3" fill="' + fur + '"/>' +
      '<rect x="40" y="40" width="7" height="18" rx="3" fill="' + fur + '"/>' +
      '<path d="M8 30c0-12 8-18 22-18h16c8 0 12 4 12 10v8c0 8-6 12-14 12H18c-7 0-10-5-10-12z" fill="' + fur + '"/>' +
      '<rect x="20" y="40" width="7" height="18" rx="3" fill="' + fur + '"/>' +
      '<rect x="48" y="40" width="7" height="18" rx="3" fill="' + fur + '"/>' +
      '<path d="M44 14c0-8 6-12 14-12 8 0 13 5 13 11 0 3 3 4 6 5 2 1 2 4 0 5l-6 1c-1 5-5 8-11 8-9 0-16-7-16-18z" fill="' + fur + '"/>' +
      '<path d="M50 8c-6 2-8 10-5 18 1 4 5 5 7 2 2-5 2-14-2-20z" fill="#d8c3a0"/>' +
      '<g fill="' + fur + '" stroke="' + line + '" stroke-width="1.2"><circle cx="50" cy="4" r="4"/><circle cx="57" cy="2" r="4"/><circle cx="64" cy="4" r="4"/><circle cx="46" cy="10" r="3.5"/><circle cx="69" cy="9" r="3.5"/></g>' +
      '<circle cx="62" cy="12" r="1.9" fill="#1a1410" stroke="none"/>' +
      '<ellipse cx="77" cy="20" rx="2.6" ry="2" fill="#1a1410" stroke="none"/>' +
      '<path d="M72 25c2 1.5 4 1.5 5 0" fill="none" stroke-linecap="round"/>' +
      '</g>';
  }
  function die(x, y, s, rot, face, fill, pip) {
    var pips = {
      1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]],
      4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
      6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]
    }[face] || [[0, 0]];
    var dots = pips.map(function (p) { return '<circle cx="' + p[0] * 11 + '" cy="' + p[1] * 11 + '" r="3.6" fill="' + pip + '"/>'; }).join("");
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')"><rect x="-22" y="-22" width="44" height="44" rx="9" fill="' + fill + '" stroke="' + GOLD + '" stroke-width="2"/>' + dots + '</g>';
  }

  var ART = {
    patronus: function (i) { return bg(i, true) + stars(30, 26) +
      '<circle cx="262" cy="44" r="20" fill="#f2d49c" opacity=".9"/><circle cx="270" cy="38" r="17" fill="#1d1712"/>' +
      '<g opacity=".95" fill="#cfe3f2" stroke="#eaf4fb" stroke-width="1.2" stroke-linejoin="round">' +
      '<path d="M96 118c-2-16 8-30 26-34l14-4c4-2 8-8 10-16l4-12 4 12 8-10-2 14c8 2 14 8 16 14l12 4c4 1 4 5 0 6l-12 2c-2 8-8 14-16 16l-2 34h-8l-2-30-14 2-2 28h-8l-2-28c-8 2-14 8-16 16l-2 12h-8l2-22c-4-2-6-2-6-4z"/>' +
      '<g fill="none" stroke="#cfe3f2" stroke-width="2.2" stroke-linecap="round"><path d="M149 56c-2-8-6-12-12-16M143 48c-5 0-8-3-9-7M140 43c-1-4 1-7 3-9M152 55c1-9 5-15 11-19M158 44c5-1 8-4 9-8M164 38c1-4 0-7-2-9"/></g>' +
      '<path d="M96 112c-12 2-20-6-18-18" fill="none" stroke="#cfe3f2" stroke-width="4" stroke-linecap="round"/>' +
      '</g>' +
      '<g fill="#cfe3f2" opacity=".14"><ellipse cx="140" cy="104" rx="78" ry="58"/></g>' +
      '<circle cx="170" cy="80" r="2" fill="#1d1712"/>' +
      spark(62, 56, 0.9, "#cfe3f2") + spark(236, 140, 0.7, "#cfe3f2") + spark(214, 70, 0.6) +
      '<path d="M0 172c70-10 150-8 320-4v32H0z" fill="#0e1a14"/>' +
      '<path d="M226 176l-5-20h26l-5 20z" fill="#3a2a1c" stroke="' + GOLD + '" stroke-width="1.2"/><ellipse cx="234" cy="150" rx="3" ry="6" fill="#f6c667"/>'; },
    aikreator: function (i) { return bg(i, true) + stars(31, 24) +
      '<g fill="#9cc6ea" opacity=".16"><ellipse cx="160" cy="98" rx="90" ry="64"/></g>' +
      '<g fill="#a9d0f0" fill-opacity=".22" stroke="#bfe0f7" stroke-width="2.2" stroke-linejoin="round">' +
      '<path d="M156 52c-12-8-30-4-34 8-12 0-18 12-12 22-8 8-4 22 6 26 2 12 16 18 26 12 4 4 10 4 14 0V52z"/>' +
      '<path d="M164 52c12-8 30-4 34 8 12 0 18 12 12 22 8 8 4 22-6 26-2 12-16 18-26 12-4 4-10 4-14 0V52z"/>' +
      '</g>' +
      '<path d="M160 54v66" stroke="#dff0fc" stroke-width="1.6" opacity=".8"/>' +
      '<g fill="none" stroke="#e6f3fc" stroke-width="1.8" stroke-linecap="round" opacity=".95"><path d="M126 76c10-4 16 4 12 12-4 6-12 4-12-2M146 104c-8 2-8 12 0 12M136 64c4 6 10 6 12 0"/><path d="M194 76c-10-4-16 4-12 12 4 6 12 4 12-2M174 104c8 2 8 12 0 12M184 64c-4 6-10 6-12 0"/></g>' +
      '<g stroke="#bfe0f7" stroke-width="1.2" opacity=".7"><path d="M118 132l-14 18M202 132l14 18M160 126v26"/></g>' +
      '<g fill="#dff0fc"><circle cx="104" cy="150" r="2.5"/><circle cx="216" cy="150" r="2.5"/><circle cx="160" cy="154" r="2.5"/></g>' +
      spark(66, 50, 0.9, "#cfe3f2") + spark(258, 56, 0.8, "#cfe3f2") +
      '<path d="M0 172c60-10 120-6 180-8s100-4 140 0v36H0z" fill="#0c0907"/>'; },
    vatromet: function (i) { return bg(i, true) + stars(1, 22) +
      '<g stroke-linecap="round">' +
      '<g stroke="' + GOLD2 + '" stroke-width="2">' + burst(110, 78, 40) + '</g>' +
      '<g stroke="' + GOLD + '" stroke-width="2">' + burst(222, 62, 30) + '</g>' +
      '<g stroke="#e9c98a" stroke-width="1.6">' + burst(170, 128, 22) + '</g></g>' +
      spark(110, 78, 0.9) + spark(222, 62, 0.7) +
      '<path d="M0 176c50-12 90-6 140-10s110-12 180-4v38H0z" fill="#0c0907"/>' +
      '<g fill="#1f1813" stroke="' + GOLD + '" stroke-width="1"><path d="M40 176v-26h22v26zM70 176v-40h18v40zM236 176v-34h20v34zM262 176v-22h18v22z"/></g>' +
      '<g fill="' + GOLD2 + '"><rect x="46" y="156" width="5" height="6"/><rect x="76" y="144" width="5" height="6"/><rect x="243" y="150" width="5" height="6"/></g>'; },
    kockicesrece: function (i) { return bg(i, false) +
      die(118, 108, 1.7, -14, 5, CREAM, INK) + die(206, 92, 1.5, 12, 3, INK, GOLD2) +
      spark(262, 150, 0.9, GOLD) + spark(62, 58, 0.7, GOLD) + spark(250, 44, 0.5, GOLD); },
    basta: function (i) { return bg(i, false) +
      '<g>' + flower(78, 92, 26, "#c9a25a", "#6e4e1c") + flower(160, 70, 34, "#e2c48a", "#8a6531") + flower(240, 96, 24, "#b98b45", "#5a3d16") + '</g>' +
      '<path d="M40 128h240l-14 52H54z" fill="#3a2a1c"/><path d="M34 120h252v12H34z" rx="4" fill="#5a4330"/>' +
      '<path d="M60 150h200" stroke="' + GOLD + '" stroke-width="2" opacity=".6"/>' +
      butterfly(262, 44) + butterfly(50, 40); },
    tihanoc: function (i) { return bg(i, true) + stars(4, 26) +
      '<circle cx="236" cy="58" r="26" fill="' + GOLD2 + '"/><circle cx="247" cy="50" r="22" fill="#1d1712"/>' +
      '<g fill="#241c16" stroke="' + GOLD + '" stroke-width="1.2"><path d="M36 190v-70h70v70z"/><path d="M120 190v-96h84v96z"/><path d="M214 190v-60h70v60z"/></g>' +
      '<path d="M112 96l50-30 50 30" fill="#2e241c" stroke="' + GOLD + '" stroke-width="1.2"/>' +
      '<g fill="' + GOLD2 + '"><rect x="50" y="136" width="14" height="18" rx="2"/><rect x="80" y="136" width="14" height="18" rx="2"/><rect x="136" y="112" width="16" height="20" rx="2"/><rect x="172" y="112" width="16" height="20" rx="2"/><rect x="154" y="150" width="16" height="40"/><rect x="228" y="146" width="14" height="18" rx="2"/></g>' +
      '<rect x="258" y="146" width="14" height="18" rx="2" fill="#3a2e22"/>'; },
    mollysreca: function (i) { return bg(i, true) + stars(5, 24) +
      '<path d="M0 168h320v32H0z" fill="#241b14"/><path d="M0 168h320" stroke="' + GOLD + '" stroke-width="2"/>' +
      dog(96, 104, 1.15, "#efe3cf", true) +
      clover(236, 118, 1.2) + clover(270, 70, 0.8) +
      spark(70, 60, 1.1) + spark(190, 44, 0.7) +
      '<circle cx="214" cy="150" r="9" fill="' + GOLD + '" stroke="' + GOLD2 + '" stroke-width="1.5"/><text x="214" y="154" font-size="10" text-anchor="middle" fill="' + INK + '" font-family="serif">€</text>'; },
    mollykoske: function (i) { return bg(i, true) + snow(6, 30) +
      '<path d="M0 170c60-14 120-8 180-12s100-6 140 0v42H0z" fill="#e9dfcf"/>' +
      dog(70, 108, 1.1, "#f3eadb", true) +
      bone(214, 120, -18) + bone(262, 80, 14) +
      '<g fill="#d8d0c2" stroke="#8c8274" stroke-width="1.2"><ellipse cx="236" cy="52" rx="13" ry="8"/><circle cx="248" cy="46" r="5"/><path d="M252 45l7 2-7 2z" fill="' + GOLD + '"/></g>'; },
    irska: function (i) { return bg(i, true) + stars(7, 20) +
      '<path d="M0 140c40-30 80-34 120-18s70 10 110-12 60-14 90-4v94H0z" fill="#2a3324"/>' +
      '<path d="M0 164c60-20 110-10 160-16s110-12 160-4v56H0z" fill="#1d2419"/>' +
      lantern(70, 118) + lantern(150, 130) +
      '<g fill="#2a211a" stroke="' + GOLD + '"><path d="M226 150v-40h40v40z"/><path d="M222 110l24-18 24 18z"/></g><rect x="240" y="122" width="12" height="14" fill="' + GOLD2 + '"/>' +
      clover(112, 172, 0.9) +
      '<path d="M40 40l60 22" stroke="' + GOLD2 + '" stroke-width="2" stroke-linecap="round" opacity=".8"/>' + spark(102, 63, 0.9); },
    gradic: function (i) { return bg(i, true) + stars(8, 18) + snow(8, 16) +
      '<g stroke="' + GOLD + '" stroke-width="1.1">' +
      '<path d="M24 190v-64h52v64z" fill="#2a211a"/><path d="M18 126l32-24 32 24z" fill="#3a2e24"/>' +
      '<path d="M92 190v-90h60v90z" fill="#261e18"/><path d="M86 100l36-28 36 28z" fill="#3a2e24"/>' +
      '<path d="M168 190v-72h56v72z" fill="#2a211a"/><path d="M162 118l34-26 34 26z" fill="#3a2e24"/>' +
      '<path d="M240 190v-100h56v100z" fill="#261e18"/><path d="M234 90l34-26 34 26z" fill="#3a2e24"/></g>' +
      '<g fill="' + GOLD2 + '"><rect x="36" y="140" width="12" height="14"/><rect x="56" y="140" width="12" height="14"/><rect x="104" y="114" width="13" height="15"/><rect x="128" y="114" width="13" height="15"/><rect x="180" y="132" width="12" height="14"/><rect x="252" y="104" width="13" height="15"/></g>' +
      '<g fill="#3b3026" stroke="#5a4a38"><rect x="104" y="142" width="13" height="15"/><rect x="204" y="132" width="12" height="14"/><rect x="274" y="104" width="13" height="15"/><rect x="252" y="136" width="13" height="15"/></g>' +
      '<path d="M0 186h320v14H0z" fill="#efe6d6" opacity=".9"/>'; },
    zele: function (i) { return bg(i, false) +
      '<g fill="#e2d1b4" stroke="#cdb893"><rect x="40" y="150" width="70" height="18" rx="4"/><rect x="130" y="118" width="70" height="18" rx="4"/><rect x="214" y="84" width="70" height="18" rx="4"/></g>' +
      '<g transform="translate(150 62)"><path d="M6 50c-6-22 8-40 30-40s36 18 30 40c-2 6-10 8-30 8S8 56 6 50z" fill="#d8a24e" stroke="#8a6531" stroke-width="2"/><circle cx="26" cy="32" r="3" fill="' + INK + '"/><circle cx="46" cy="32" r="3" fill="' + INK + '"/><path d="M30 42q6 5 12 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="24" cy="22" rx="8" ry="4" fill="#f3d59a" opacity=".8"/></g>' +
      '<path d="M262 70c0-14 16-14 16 0 0 8-8 12-8 20" fill="none" stroke="' + GOLD + '" stroke-width="1.5"/><ellipse cx="270" cy="58" rx="12" ry="15" fill="#f1d79f" stroke="#a37c3c" stroke-width="1.5"/>'; },
    soba: function (i) { return bg(i, true) + stars(10, 30) +
      '<path d="M60 190v-110a100 100 0 0 1 200 0v110z" fill="#241c16" stroke="' + GOLD + '" stroke-width="2"/>' +
      '<path d="M76 190v-104a84 84 0 0 1 168 0v104z" fill="#17120e"/>' + stars(11, 14) +
      '<g stroke="' + GOLD + '" stroke-width="1.2" fill="none" opacity=".9"><path d="M110 120l26-22 24 16 30-30"/></g>' +
      '<g fill="' + GOLD2 + '"><circle cx="110" cy="120" r="3"/><circle cx="136" cy="98" r="3"/><circle cx="160" cy="114" r="3"/><circle cx="190" cy="84" r="3.5"/></g>' +
      '<rect x="40" y="188" width="240" height="6" fill="#3a2d22"/>' +
      '<g transform="translate(206 140)"><rect width="30" height="44" rx="3" fill="#2c231c" stroke="' + GOLD + '" stroke-width="1.5"/>' + spark(15, 22, 0.8) + '</g>'; },
    milica: function (i) { return bg(i, true) + stars(12, 16) +
      envelope(92, 70, -12) + envelope(170, 52, 6) + envelope(236, 92, 14) +
      '<g transform="translate(118 132)"><path d="M0 40V16c0-8 6-12 14-12h50c8 0 12 6 12 12v24z" fill="#6e2a24" stroke="' + GOLD + '" stroke-width="1.5"/><rect x="52" y="-14" width="26" height="20" fill="#5a221d" stroke="' + GOLD + '"/><circle cx="20" cy="44" r="9" fill="' + INK + '" stroke="' + GOLD + '" stroke-width="2"/><circle cx="60" cy="44" r="9" fill="' + INK + '" stroke="' + GOLD + '" stroke-width="2"/><rect x="10" y="8" width="16" height="12" fill="' + GOLD2 + '"/></g>' +
      '<g transform="translate(226 138)"><rect x="0" y="10" width="44" height="34" rx="3" fill="#f1e3c8" stroke="#8a6531"/><path d="M0 44V10" /><rect x="18" y="0" width="8" height="12" fill="' + GOLD + '"/><path d="M22-2c-4-6 4-8 0-14" stroke="' + GOLD2 + '" stroke-width="2" fill="none"/><ellipse cx="22" cy="-6" rx="3" ry="5" fill="#f6c667"/></g>'; },
    kap: function (i) { return bg(i, true) +
      '<ellipse cx="160" cy="52" rx="70" ry="24" fill="#3a3028"/><ellipse cx="120" cy="58" rx="40" ry="18" fill="#453a30"/><ellipse cx="204" cy="58" rx="42" ry="18" fill="#453a30"/>' +
      drop(110, 100, 1) + drop(160, 90, 1.2) + drop(212, 104, 0.9) + drop(136, 128, 0.7) +
      '<g transform="translate(128 128)"><circle cx="32" cy="34" r="26" fill="#a87a45" stroke="#5a3d1e" stroke-width="2"/><circle cx="10" cy="12" r="9" fill="#a87a45" stroke="#5a3d1e" stroke-width="2"/><circle cx="54" cy="12" r="9" fill="#a87a45" stroke="#5a3d1e" stroke-width="2"/><ellipse cx="32" cy="42" rx="12" ry="9" fill="#d9b98a"/><circle cx="32" cy="38" r="3.5" fill="' + INK + '"/><circle cx="22" cy="30" r="2.6" fill="' + INK + '"/><circle cx="42" cy="30" r="2.6" fill="' + INK + '"/></g>'; },
    parovi: function (i) { return bg(i, true) + stars(13, 24) +
      card(70, 60, -8, true) + card(128, 52, 0, false) + card(186, 52, 0, true) + card(226, 62, 8, false); },
    lavirint: function (i) {
      var walls = "M30 30h260v140H30z M60 30v50 M60 110v60 M90 60h60 M120 60v50 M90 140h60 M150 110v60 M180 30v50 M180 110h50 M210 140v30 M240 60v50 M240 140h50 M270 60v20";
      return bg(i, false) + '<path d="' + walls + '" fill="none" stroke="#3a2a1c" stroke-width="6" stroke-linecap="square"/>' +
        '<circle cx="45" cy="150" r="8" fill="' + GOLD + '" stroke="#5a3d16" stroke-width="2"/>' +
        coin(105, 95) + coin(165, 80) + coin(225, 95) + coin(285, 165); },
    spoj: function (i) { var s = "", cols = ["#c9a25a", "#3a2a1c", "#e6cf9f", "#8a6531"];
      for (var r = 0; r < 3; r++) for (var c = 0; c < 5; c++) {
        var k = (r * 5 + c + (r === 1 ? 0 : 1)) % 4; if (r === 1 && c >= 1 && c <= 3) k = 0;
        s += '<rect x="' + (50 + c * 46) + '" y="' + (34 + r * 46) + '" width="40" height="40" rx="9" fill="' + cols[k] + '" stroke="#f6ecd9" stroke-width="2"/>';
        if (k === 0) s += '<text x="' + (70 + c * 46) + '" y="' + (60 + r * 46) + '" font-size="18" text-anchor="middle" fill="' + INK + '" font-family="serif">€</text>';
      }
      return bg(i, false) + s; },
    uhvati: function (i) { return bg(i, true) + stars(15, 20) +
      '<circle cx="160" cy="104" r="66" fill="none" stroke="#4a3c2c" stroke-width="10"/>' +
      '<path d="M160 38a66 66 0 0 1 57 33" fill="none" stroke="#7fa36a" stroke-width="10" stroke-linecap="round"/>' +
      '<g transform="rotate(28 160 104)"><path d="M160 38v-0" /><path d="M160 104L214 62" stroke="' + GOLD2 + '" stroke-width="3" stroke-linecap="round"/></g>' +
      '<circle cx="160" cy="104" r="8" fill="' + GOLD + '"/>' +
      spark(206, 56, 1.6) + spark(90, 150, 0.7) + spark(240, 150, 0.6); },
    tihosazv: function (i) { return bg(i, true) + stars(16, 34) +
      '<g stroke="' + GOLD + '" stroke-width="1.3" fill="none" opacity=".85"><path d="M60 140l40-50 46 22 40-56 50 30 34-20"/></g>' +
      '<g fill="' + GOLD2 + '"><circle cx="60" cy="140" r="4"/><circle cx="100" cy="90" r="4.5"/><circle cx="146" cy="112" r="4"/><circle cx="186" cy="56" r="5"/><circle cx="236" cy="86" r="4"/><circle cx="270" cy="66" r="3.5"/></g>' +
      '<circle cx="160" cy="160" r="22" fill="none" stroke="' + GOLD + '" stroke-width="1.5" opacity=".7"/><circle cx="160" cy="160" r="12" fill="none" stroke="' + GOLD2 + '" stroke-width="1.5"/>'; },
    pucni: function (i) { return bg(i, false) +
      '<path transform="translate(160 112) scale(1.95)" d="M0 30C-22 14-36 2-36-14c0-11 8-18 18-18 7 0 14 4 18 11 4-7 11-11 18-11 10 0 18 7 18 18 0 16-14 28-36 44z" fill="none" stroke="' + GOLD + '" stroke-width="1.6" stroke-dasharray="1.2 3.4" stroke-linecap="round"/>' +
      heart(160, 104, 1.45, "#8a3a32") +
      gift(60, 130, "#3a2a1c") + gift(250, 60, "#6e4e1c") +
      '<circle cx="72" cy="60" r="9" fill="#e7b7c6" stroke="#a86a80" stroke-width="1.5"/><circle cx="250" cy="146" r="9" fill="#f2d49c" stroke="#a37c3c" stroke-width="1.5"/>' + spark(206, 40, 0.7, GOLD); },
    zarada: function (i) { return bg(i, true) + stars(18, 18) +
      '<g stroke="' + GOLD + '" stroke-width="1.4" fill="none"><path d="M50 120l36-40 34 26 30-50 40 34"/></g>' +
      spark(50, 120, 0.8) + spark(86, 80, 1) + spark(120, 106, 0.8) + spark(150, 56, 1.2) + spark(190, 90, 0.9) +
      coin(110, 160) + coin(170, 146) + coin(226, 164) + coin(250, 120) +
      '<path d="M236 40l40 26" stroke="' + GOLD2 + '" stroke-width="3" stroke-linecap="round"/><circle cx="276" cy="66" r="6" fill="' + GOLD2 + '"/>'; },
    nota: function (i) { return bg(i, false) +
      '<g transform="translate(150 104) rotate(24)">' +
      '<path d="M-9-96h18v62h-18z" fill="#5a3d1e"/>' +
      '<path d="M-15-118h30v24h-30z" rx="3" fill="#3a2412"/>' +
      '<circle cx="-19" cy="-112" r="3" fill="' + GOLD + '"/><circle cx="-19" cy="-101" r="3" fill="' + GOLD + '"/><circle cx="19" cy="-112" r="3" fill="' + GOLD + '"/><circle cx="19" cy="-101" r="3" fill="' + GOLD + '"/>' +
      '<path d="M0-36c-20 0-32 12-32 26 0 9 6 14 6 22 0 14-12 18-12 34 0 20 17 32 38 32s38-12 38-32c0-16-12-20-12-34 0-8 6-13 6-22 0-14-12-26-32-26z" fill="#c08a45" stroke="#5a3d1e" stroke-width="2.5"/>' +
      '<path d="M0-30c-15 0-25 9-25 20 0 8 5 12 5 19" fill="none" stroke="#e2b877" stroke-width="3" opacity=".7"/>' +
      '<circle cx="0" cy="-8" r="12" fill="#3a2412"/><circle cx="0" cy="-8" r="8" fill="#241407"/>' +
      '<rect x="-14" y="40" width="28" height="6" rx="2" fill="#3a2412"/>' +
      '<g stroke="#f8efdc" stroke-width="1.1" opacity=".9"><path d="M-4-116v158M-1.5-116v158M1.5-116v158M4-116v158"/></g>' +
      '</g>' +
      note(236, 62, 1.1) + note(268, 118, 0.9) + note(214, 150, 0.8) +
      '<path d="M30 176c70-8 190-8 260 0" stroke="#cdb893" stroke-width="2" fill="none"/>'; },
    milos: function (i) { return bg(i, true) + stars(20, 14) +
      '<g transform="translate(70 70) rotate(-20)"><rect width="70" height="16" rx="8" fill="#7a5230" stroke="' + GOLD + '"/><rect x="50" width="10" height="16" fill="' + GOLD + '"/><path d="M74 2c8-8 14 0 8 6" stroke="#cfc3b0" stroke-width="2" fill="none" opacity=".7"/></g>' +
      '<g transform="translate(190 60)"><rect width="60" height="38" rx="12" fill="#2c231c" stroke="' + GOLD + '" stroke-width="2"/><path d="M14 19h12M20 13v12" stroke="' + GOLD2 + '" stroke-width="3"/><circle cx="42" cy="15" r="3.5" fill="#b5483c"/><circle cx="48" cy="24" r="3.5" fill="' + GOLD2 + '"/></g>' +
      gift(80, 130, "#5a3d1e") +
      '<g transform="translate(214 118)"><path d="M0 0h40l-5 50H5z" fill="#e9dcc4" stroke="#8a6531" stroke-width="1.5"/><path d="M3 16h34l-3 30H6z" fill="#b9823f"/><rect x="10" y="20" width="9" height="9" rx="2" fill="#f6ecd9" opacity=".85"/><rect x="22" y="28" width="9" height="9" rx="2" fill="#f6ecd9" opacity=".85"/></g>'; },
    jelka: function (i) { return bg(i, true) + stars(21, 20) + snow(21, 14) +
      '<g fill="#2f4a33" stroke="' + GOLD + '" stroke-width="1.2"><path d="M160 30l44 52h-24l40 50h-30l38 46H92l38-46h-30l40-50h-24z"/></g>' +
      '<rect x="148" y="178" width="24" height="16" fill="#5a3d1e"/>' +
      spark(160, 26, 1.3) +
      '<g><circle cx="140" cy="92" r="6" fill="#c9a25a"/><circle cx="180" cy="112" r="6" fill="#f1d79f"/><circle cx="150" cy="136" r="6" fill="#b5483c"/><circle cx="196" cy="156" r="6" fill="#c9a25a"/><circle cx="124" cy="160" r="6" fill="#f1d79f"/><circle cx="166" cy="164" r="6" fill="#b5483c"/></g>' +
      '<path d="M126 104c20 16 50 16 70 4M110 146c30 20 76 20 104 2" fill="none" stroke="' + GOLD2 + '" stroke-width="1.6" stroke-dasharray="1 6" stroke-linecap="round"/>'; },
    najgluplja: function (i) { return bg(i, false) +
      '<circle cx="160" cy="104" r="62" fill="#b5483c" stroke="#6e2a24" stroke-width="4"/><circle cx="160" cy="98" r="54" fill="#cf5a4c"/>' +
      '<ellipse cx="142" cy="76" rx="18" ry="9" fill="#fff" opacity=".25"/>' +
      '<text x="160" y="112" font-size="24" text-anchor="middle" fill="#fff4e0" font-family="Manrope, sans-serif" font-weight="800">PLAVO</text>' +
      '<path d="M236 150l-22-26" stroke="' + INK + '" stroke-width="3"/><path d="M214 124l-6 12 12-4z" fill="' + INK + '"/>' +
      '<text x="262" y="60" font-size="40" text-anchor="middle" fill="' + GOLD + '" font-family="serif" font-weight="700">?</text>'; },
    sjajko: function (i) { return bg(i, true) + stars(22, 18) +
      '<g fill="#2a211a" stroke="' + GOLD + '" stroke-width="1.2"><rect x="60" y="160" width="200" height="14" rx="3"/><rect x="80" y="124" width="180" height="14" rx="3"/><rect x="60" y="88" width="180" height="14" rx="3"/><rect x="84" y="52" width="176" height="14" rx="3"/></g>' +
      '<g transform="translate(150 92)"><circle cx="18" cy="18" r="16" fill="' + GOLD2 + '"/><circle cx="13" cy="15" r="2.4" fill="' + INK + '"/><circle cx="23" cy="15" r="2.4" fill="' + INK + '"/><path d="M12 23q6 5 12 0" stroke="' + INK + '" stroke-width="2" fill="none" stroke-linecap="round"/></g>' +
      '<path d="M128 128c-10-6-12-16-6-24" stroke="' + GOLD + '" stroke-width="2" fill="none" stroke-dasharray="3 5"/>' + spark(250, 34, 0.8); },
    ljubim: function (i) { return bg(i, false) + heart(110, 96, 1.3, "#b5536a") + heart(170, 70, 0.9, "#c96a80") + heart(214, 110, 1.1, "#a8455c") +
      '<g transform="translate(118 138)"><rect x="0" y="20" width="84" height="30" rx="4" fill="#f1e3c8" stroke="#8a6531" stroke-width="1.5"/><rect x="8" y="4" width="68" height="18" rx="4" fill="#e7c9a0" stroke="#8a6531" stroke-width="1.5"/><rect x="22" y="-10" width="4" height="14" fill="' + GOLD + '"/><rect x="40" y="-10" width="4" height="14" fill="' + GOLD + '"/><rect x="58" y="-10" width="4" height="14" fill="' + GOLD + '"/><g fill="#f6c667"><ellipse cx="24" cy="-13" rx="2.5" ry="4"/><ellipse cx="42" cy="-13" rx="2.5" ry="4"/><ellipse cx="60" cy="-13" rx="2.5" ry="4"/></g></g>' +
      gift(50, 140, "#6e4e1c"); },
    kisa: function (i) { return bg(i, false) +
      '<circle cx="236" cy="70" r="30" fill="#f2d49c" stroke="#c9a25a" stroke-width="2"/>' +
      '<g stroke="#c9a25a" stroke-width="3" stroke-linecap="round"><path d="M236 26v-10M236 124v10M192 70h-10M290 70h-10M205 39l-7-7M267 101l7 7M267 39l7-7M205 101l-7 7"/></g>' +
      '<g fill="#5a5048"><ellipse cx="110" cy="70" rx="52" ry="26"/><ellipse cx="76" cy="80" rx="32" ry="20"/><ellipse cx="146" cy="82" rx="34" ry="20"/></g>' +
      '<g stroke="#7d8fa3" stroke-width="3" stroke-linecap="round"><path d="M80 112l-6 16M112 112l-6 16M144 112l-6 16"/></g>' +
      drop(196, 130, 0.9, GOLD) + drop(170, 160, 0.7, GOLD) +
      '<path d="M0 184c60-10 120-6 180-8s100-4 140 0v24H0z" fill="#6f8a55"/>'; },
    kockica: function (i) { return bg(i, true) + stars(24, 12) +
      '<g transform="translate(160 104)"><path d="M0-62l54 31v62L0 62l-54-31v-62z" fill="#2c231c" stroke="' + GOLD + '" stroke-width="2.5"/><path d="M0-62v62l54 31M0 0l-54 31" stroke="' + GOLD + '" stroke-width="1.5" fill="none" opacity=".7"/>' +
      '<text x="0" y="12" font-size="34" text-anchor="middle" fill="' + GOLD2 + '" font-family="Fraunces, serif" font-weight="600">20</text></g>' +
      '<g transform="translate(236 104)" fill="#2c231c" stroke="' + GOLD + '" stroke-width="1.4"><path d="M4 80V30h12v-8h8v8h10v-8h8v8h10v50z"/><path d="M22 80V60a6 6 0 0 1 12 0v20z" fill="#120e0b"/><rect x="12" y="40" width="6" height="9" fill="' + GOLD2 + '"/><rect x="38" y="40" width="6" height="9" fill="' + GOLD2 + '"/><path d="M44 22V4l16 5-16 5" fill="#8a3a32"/></g>' +
      spark(70, 60, 0.8); },
    kula: function (i) { return bg(i, false) +
      '<path d="M40 20h180" stroke="#5a4330" stroke-width="5"/><path d="M70 20v10" stroke="#5a4330" stroke-width="3"/>' +
      '<path d="M160 20l14 44" stroke="#5a4330" stroke-width="2"/><rect x="150" y="62" width="50" height="26" rx="3" fill="#c9a25a" stroke="#6e4e1c" stroke-width="2"/>' +
      '<g stroke="#6e4e1c" stroke-width="2"><rect x="118" y="160" width="84" height="26" fill="#8a6531"/><rect x="124" y="134" width="84" height="26" fill="#b98b45"/><rect x="116" y="108" width="84" height="26" fill="#d9b36a"/></g>' +
      '<path d="M0 186h320v14H0z" fill="#cdb893"/>'; },
    perje: function (i) { return bg(i, true) + stars(25, 12) +
      chicken(80, 60, 1) + chicken(150, 44, 0.85) + chicken(226, 70, 1) +
      '<g transform="translate(130 130)"><path d="M0 20l60-8 10-12 8 12 10 2-10 6-60 8z" fill="#c9ccd1" stroke="#6b6f76" stroke-width="1.5"/><path d="M30 14l-10-18 14 4 8 14z" fill="#9aa0a8"/><path d="M34 26l-6 16 12-4 4-12z" fill="#9aa0a8"/><circle cx="70" cy="9" r="3" fill="#7fb3d5"/></g>' +
      '<g fill="#f6ecd9" stroke="#b8a98e"><ellipse cx="110" cy="110" rx="4" ry="5"/><ellipse cx="200" cy="124" rx="4" ry="5"/></g>'; },
    neljuti: function (i) { var s = '<rect x="86" y="26" width="148" height="148" rx="10" fill="#f6ecd9" stroke="#8a6531" stroke-width="3"/>';
      var cells = [];
      for (var r = 0; r < 5; r++) for (var c = 0; c < 5; c++) {
        var fill = "#fffdf9";
        if (r === 2 || c === 2) fill = "#efe1c8";
        cells.push('<rect x="' + (96 + c * 26) + '" y="' + (36 + r * 26) + '" width="22" height="22" rx="4" fill="' + fill + '" stroke="#cdb893"/>');
      }
      s += cells.join("");
      s += '<circle cx="107" cy="47" r="7" fill="#a8433a"/><circle cx="211" cy="47" r="7" fill="#3f6b8a"/><circle cx="159" cy="99" r="7" fill="#c9a25a"/><circle cx="133" cy="151" r="7" fill="#4f7a45"/><circle cx="185" cy="125" r="7" fill="#a8433a"/>';
      s += die(262, 140, 1.1, 14, 6, INK, GOLD2) + die(56, 70, 1, -12, 4, CREAM, INK);
      return bg(i, false) + s; },
    staza: function (i) { return bg(i, true) + stars(26, 16) +
      '<g fill="#3a2e22" stroke="' + GOLD + '" stroke-width="1.2"><rect x="20" y="150" width="80" height="16" rx="4"/><rect x="130" y="124" width="70" height="16" rx="4"/><rect x="226" y="150" width="76" height="16" rx="4"/></g>' +
      '<g fill="#c9ccd1"><path d="M108 150l6-14 6 14zM120 150l6-14 6 14z"/></g>' +
      '<g transform="translate(52 112)"><rect width="22" height="22" rx="5" fill="' + GOLD2 + '"/><circle cx="8" cy="9" r="2" fill="' + INK + '"/><circle cx="15" cy="9" r="2" fill="' + INK + '"/></g>' +
      spark(160, 92, 0.9) + spark(184, 100, 0.6) +
      '<path d="M270 150v-44" stroke="#e9dfcf" stroke-width="3"/><path d="M270 106h26l-7 9 7 9h-26z" fill="#b5483c"/>'; },
    memorija: function (i) { return bg(i, false) +
      memCard(52, 50, false) + memCard(112, 50, true, "star") + memCard(172, 50, false) + memCard(232, 50, true, "moon") +
      memCard(82, 116, true, "moon") + memCard(142, 116, false) + memCard(202, 116, true, "star"); },
    igraonica: function (i) { return bg(i, true) +
      miniTile(40, 40, "snake") + miniTile(124, 40, "2048") + miniTile(208, 40, "seq") +
      miniTile(40, 112, "mine") + miniTile(124, 112, "ludo") + miniTile(208, 112, "quiz"); },
    nocna: function (i) { return bg(i, true) + stars(28, 18) +
      '<path d="M262 40a18 18 0 1 0 12 32 15 15 0 0 1-12-32z" fill="' + GOLD2 + '"/>' +
      '<g transform="translate(60 70)"><rect width="90" height="90" rx="8" fill="#261e18" stroke="' + GOLD + '" stroke-width="2"/><path d="M30 0v90M60 0v90M0 30h90M0 60h90" stroke="' + GOLD + '" stroke-width="1.5"/>' +
      '<g stroke="' + GOLD2 + '" stroke-width="4" stroke-linecap="round"><path d="M8 8l14 14M22 8L8 22M68 38l14 14M82 38L68 52"/></g><g stroke="#e9dfcf" stroke-width="4" fill="none"><circle cx="45" cy="15" r="8"/><circle cx="15" cy="75" r="8"/></g></g>' +
      die(210, 120, 1.3, -10, 5, CREAM, INK) +
      '<circle cx="262" cy="150" r="20" fill="none" stroke="#b5483c" stroke-width="4"/><circle cx="262" cy="150" r="10" fill="none" stroke="#f6ecd9" stroke-width="3"/><circle cx="262" cy="150" r="3" fill="' + GOLD2 + '"/>'; },
    konji: function (i) { return bg(i, false) +
      '<circle cx="256" cy="52" r="24" fill="#f2d49c"/>' +
      '<path d="M0 128c60-24 120-10 180-20s100-10 140 0v92H0z" fill="#cdbb9f"/><path d="M0 158h320v42H0z" fill="#b39c78"/>' +
      '<g stroke="#f6ecd9" stroke-width="3" stroke-dasharray="18 16"><path d="M0 180h320"/></g>' +
      '<g transform="translate(70 58)">' +
      '<path d="M22 44C4 46-2 62 2 80" fill="none" stroke="#2e1d10" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M40 62l-16 22-10 14" fill="none" stroke="#4a3020" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M96 58l22 14 12 16" fill="none" stroke="#4a3020" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M22 40c0-14 12-22 30-22h34c8 0 12-4 16-12l10-18 5-8 5 3-3 7 9 2 12 8c3 2 2 6-1 7l-12-1-5 6c-2 10-6 18-12 24-6 8-14 10-24 10H44c-12 0-22-2-22-6z" fill="#5a3a24" stroke="#2a1a10" stroke-width="1.6" stroke-linejoin="round"/>' +
      '<path d="M100-8c-6 8-10 18-10 28 7-2 12-12 14-24z" fill="#2e1d10"/>' +
      '<path d="M112-18l2-8 5 5z" fill="#5a3a24" stroke="#2a1a10" stroke-width="1.2"/>' +
      '<path d="M34 64l-4 30h-9l3-30z" fill="#5a3a24" stroke="#2a1a10" stroke-width="1.4"/>' +
      '<path d="M84 62l-6 32h9l7-32z" fill="#5a3a24" stroke="#2a1a10" stroke-width="1.4"/>' +
      '<path d="M26 92h9M22 94h9M80 92h9" stroke="#1a1410" stroke-width="3"/>' +
      '<circle cx="124" cy="-4" r="1.8" fill="#f6ecd9"/>' +
      '</g>' +
      '<path d="M52 74H28M56 88H22M50 102H30" stroke="#8a6531" stroke-width="3" stroke-linecap="round"/>'; },
    kviz: function (i) { return bg(i, false) +
      '<rect x="60" y="34" width="200" height="132" rx="14" fill="#fffdf9" stroke="#8a6531" stroke-width="2"/>' +
      '<text x="160" y="86" font-size="52" text-anchor="middle" fill="' + GOLD + '" font-family="Fraunces, serif" font-weight="600">?</text>' +
      '<g><rect x="80" y="104" width="74" height="20" rx="10" fill="#f1e8da" stroke="#cdbb9f"/><rect x="166" y="104" width="74" height="20" rx="10" fill="#1a1410"/><rect x="80" y="132" width="74" height="20" rx="10" fill="#f1e8da" stroke="#cdbb9f"/><rect x="166" y="132" width="74" height="20" rx="10" fill="#f1e8da" stroke="#cdbb9f"/></g>' +
      '<text x="92" y="119" font-size="12" fill="' + INK + '" font-family="Manrope, sans-serif" font-weight="700">A</text><text x="178" y="119" font-size="12" fill="' + GOLD2 + '" font-family="Manrope, sans-serif" font-weight="700">B ✓</text><text x="92" y="147" font-size="12" fill="' + INK + '" font-family="Manrope, sans-serif" font-weight="700">C</text>' +
      spark(276, 44, 0.8, GOLD) + spark(44, 150, 0.6, GOLD); }
  };

  function burst(cx, cy, r) {
    var s = "";
    for (var k = 0; k < 14; k++) {
      var a = (k / 14) * Math.PI * 2;
      var x1 = cx + Math.cos(a) * r * 0.25, y1 = cy + Math.sin(a) * r * 0.25;
      var x2 = cx + Math.cos(a) * r, y2 = cy + Math.sin(a) * r;
      s += '<path d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>';
      s += '<circle cx="' + (cx + Math.cos(a) * r * 1.12).toFixed(1) + '" cy="' + (cy + Math.sin(a) * r * 1.12).toFixed(1) + '" r="1.8" fill="' + GOLD2 + '" stroke="none"/>';
    }
    return s;
  }
  function flower(x, y, r, petal, center) {
    var s = '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 0v' + (r * 2.2) + '" stroke="#5f7a45" stroke-width="3"/>';
    for (var k = 0; k < 8; k++) s += '<ellipse cx="0" cy="' + (-r * 0.62) + '" rx="' + (r * 0.32) + '" ry="' + (r * 0.6) + '" fill="' + petal + '" transform="rotate(' + (k * 45) + ')"/>';
    s += '<circle r="' + (r * 0.34) + '" fill="' + center + '"/></g>';
    return s;
  }
  function butterfly(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')" fill="#f1d79f" stroke="#8a6531" stroke-width="1.2"><ellipse cx="-7" cy="-4" rx="7" ry="6"/><ellipse cx="7" cy="-4" rx="7" ry="6"/><ellipse cx="-5" cy="5" rx="5" ry="4"/><ellipse cx="5" cy="5" rx="5" ry="4"/><path d="M0-8v16" stroke="#3a2a1c" stroke-width="2"/></g>';
  }
  function clover(x, y, s) {
    var leaf = '<path d="M0 0C-12-4-14-18 0-16 14-18 12-4 0 0z" fill="#7fa36a" stroke="#4f6f40" stroke-width="1"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + leaf + '<g transform="rotate(90)">' + leaf + '</g><g transform="rotate(180)">' + leaf + '</g><g transform="rotate(270)">' + leaf + '</g><path d="M0 0c2 10-2 16-6 22" stroke="#4f6f40" stroke-width="2" fill="none"/></g>';
  }
  function bone(x, y, r) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')" fill="#f6ecd9" stroke="#b8a98e" stroke-width="1.5"><rect x="-18" y="-5" width="36" height="10" rx="4"/><circle cx="-18" cy="-6" r="6"/><circle cx="-18" cy="6" r="6"/><circle cx="18" cy="-6" r="6"/><circle cx="18" cy="6" r="6"/></g>';
  }
  function lantern(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 60V10" stroke="#3a2d22" stroke-width="3"/><path d="M0 10h16" stroke="#3a2d22" stroke-width="3"/><rect x="10" y="12" width="14" height="18" rx="3" fill="' + GOLD2 + '" stroke="' + GOLD + '"/><circle cx="17" cy="21" r="16" fill="' + GOLD2 + '" opacity=".18"/></g>';
  }
  function envelope(x, y, r) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><rect width="52" height="34" rx="3" fill="#f3e6cc" stroke="#8a6531" stroke-width="1.5"/><path d="M0 0l26 20L52 0" fill="none" stroke="#8a6531" stroke-width="1.5"/><circle cx="26" cy="20" r="5" fill="#8a3a32"/></g>';
  }
  function drop(x, y, s, fill) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0-16C6-6 11 0 11 7a11 11 0 0 1-22 0C-11 0-6-6 0-16z" fill="' + (fill || "#9fc0d8") + '" stroke="' + (fill ? "#a37c3c" : "#6f93ad") + '" stroke-width="1.2"/>';
  }
  function card(x, y, r, face) {
    var inner = face ? '<g stroke="' + GOLD + '" stroke-width="1.2"><path d="M14 60l14-22 12 12 14-24"/></g><g fill="' + GOLD2 + '"><circle cx="14" cy="60" r="3"/><circle cx="28" cy="38" r="3"/><circle cx="40" cy="50" r="3"/><circle cx="54" cy="26" r="3"/></g>' : spark(34, 44, 1.2, GOLD);
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><rect width="68" height="88" rx="8" fill="' + (face ? "#261e18" : "#2f251d") + '" stroke="' + GOLD + '" stroke-width="2"/>' + (face ? inner : '<rect x="8" y="8" width="52" height="72" rx="5" fill="none" stroke="' + GOLD + '" stroke-width="1" opacity=".6"/>' + inner) + '</g>';
  }
  function coin(x, y) {
    return '<g transform="translate(' + x + ' ' + y + ')"><circle r="11" fill="' + GOLD + '" stroke="' + GOLD2 + '" stroke-width="2"/><text y="4.5" font-size="12" text-anchor="middle" fill="' + INK + '" font-family="serif" font-weight="700">€</text></g>';
  }
  function heart(x, y, s, fill) {
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 30C-22 14-36 2-36-14c0-11 8-18 18-18 7 0 14 4 18 11 4-7 11-11 18-11 10 0 18 7 18 18 0 16-14 28-36 44z" fill="' + fill + '" stroke="#f6ecd9" stroke-width="1.5"/>';
  }
  function gift(x, y, fill) {
    return '<g transform="translate(' + x + ' ' + y + ')"><rect width="36" height="30" rx="3" fill="' + fill + '" stroke="' + GOLD + '" stroke-width="1.5"/><rect x="15" width="6" height="30" fill="' + GOLD2 + '"/><rect x="0" y="10" width="36" height="5" fill="' + GOLD2 + '"/><path d="M18 0c-8-10-16-2-8 0M18 0c8-10 16-2 8 0" fill="none" stroke="' + GOLD2 + '" stroke-width="2"/></g>';
  }
  function note(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="' + INK + '"><ellipse cx="0" cy="20" rx="9" ry="6.5" transform="rotate(-18)"/><rect x="7" y="-18" width="3" height="38"/><path d="M10-18c10 2 14 8 12 16-1-6-6-9-12-10z"/></g>';
  }
  function memCard(x, y, face, kind) {
    var inner = "";
    if (face && kind === "star") inner = spark(18, 26, 1.3, GOLD);
    if (face && kind === "moon") inner = '<path d="M22 12a14 14 0 1 0 8 25 11 11 0 0 1-8-25z" fill="' + GOLD + '"/>';
    if (!face) inner = '<rect x="7" y="7" width="22" height="38" rx="4" fill="none" stroke="' + GOLD + '" opacity=".55"/>' + spark(18, 26, 0.6, GOLD);
    return '<g transform="translate(' + x + ' ' + y + ')"><rect width="36" height="52" rx="6" fill="' + (face ? "#fffdf9" : "#2a211a") + '" stroke="' + (face ? "#8a6531" : GOLD) + '" stroke-width="2"/>' + inner + '</g>';
  }
  function miniTile(x, y, kind) {
    var s = '<g transform="translate(' + x + ' ' + y + ')"><rect width="72" height="60" rx="10" fill="#261e18" stroke="' + GOLD + '" stroke-width="1.5"/>';
    if (kind === "snake") s += '<path d="M14 42h16v-12h16v-12h12" fill="none" stroke="#7fa36a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="58" cy="42" r="4" fill="#b5483c"/>';
    if (kind === "2048") s += '<text x="36" y="38" font-size="20" text-anchor="middle" fill="' + GOLD2 + '" font-family="Manrope, sans-serif" font-weight="800">2048</text>';
    if (kind === "seq") s += '<circle cx="22" cy="22" r="8" fill="#b5483c"/><circle cx="50" cy="22" r="8" fill="#3f6b8a"/><circle cx="22" cy="42" r="8" fill="' + GOLD + '"/><circle cx="50" cy="42" r="8" fill="#4f7a45"/>';
    if (kind === "mine") s += '<circle cx="36" cy="32" r="12" fill="#1a1410" stroke="' + GOLD2 + '" stroke-width="2"/><path d="M36 14v36M18 32h36M24 20l24 24M48 20L24 44" stroke="' + GOLD2 + '" stroke-width="2"/>';
    if (kind === "ludo") s += '<circle cx="24" cy="30" r="8" fill="#a8433a"/><circle cx="48" cy="30" r="8" fill="' + GOLD2 + '"/><circle cx="36" cy="30" r="0"/>';
    if (kind === "quiz") s += '<text x="36" y="42" font-size="32" text-anchor="middle" fill="' + GOLD2 + '" font-family="Fraunces, serif" font-weight="600">?</text>';
    return s + '</g>';
  }
  function chicken(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" stroke="#8c7d66" stroke-width="1.4" stroke-linejoin="round">' +
      '<path d="M-2 22L-16 12l3 12-7 8 16-2z" fill="#e6dccb"/>' +
      '<ellipse cx="20" cy="26" rx="22" ry="15" fill="#f6efe2"/>' +
      '<path d="M8 24c6-6 18-6 24 0-4 8-18 9-24 0z" fill="#e3d6c0"/>' +
      '<path d="M34 18c0-6 2-12 8-14" fill="none" stroke="#f6efe2" stroke-width="7" stroke-linecap="round"/>' +
      '<circle cx="43" cy="4" r="9" fill="#f6efe2"/>' +
      '<path d="M38-4c-1-5 4-6 5-2 1-5 6-4 5 1" fill="#b5483c"/>' +
      '<path d="M51 2l8 3-8 3z" fill="#e0a040"/>' +
      '<path d="M49 8c3 1 3 5 0 6" fill="#b5483c"/>' +
      '<circle cx="45" cy="2" r="1.7" fill="#1a1410" stroke="none"/>' +
      '<path d="M16 40v8M26 40v8" stroke="#e0a040" stroke-width="2.2" stroke-linecap="round"/>' +
      '</g>';
  }
  function snow(seed, n) {
    var out = "", s = seed * 7919 + 104729;
    for (var i = 0; i < n; i++) {
      s = (s * 9301 + 49297) % 233280; var x = 6 + (s / 233280) * 308;
      s = (s * 9301 + 49297) % 233280; var y = 6 + (s / 233280) * 180;
      out += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="1.6" fill="#f6ecd9" opacity=".8"/>';
    }
    return out;
  }

  function artSVG(g, idx) {
    var fn = ART[g.art] || ART.vatromet;
    return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustracija: ' + esc(g.title) + '">' + fn("a" + idx) + '</svg>';
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d"); }

  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  var state = { cat: "sve", q: "", sort: "novo" };
  var grid, empty;

  function sorted() {
    var list = GAMES.slice();
    if (state.sort === "az") list.sort(function (a, b) { return a.title.localeCompare(b.title, "sr"); });
    else list.sort(function (a, b) { return b.date.localeCompare(a.date); });
    return list;
  }

  function render() {
    var q = norm(state.q.trim());
    var list = sorted().filter(function (g) {
      if (state.cat !== "sve" && g.cat !== state.cat) return false;
      if (q && norm(g.title + " " + g.desc + " " + CATS[g.cat]).indexOf(q) === -1) return false;
      return true;
    });
    grid.innerHTML = list.map(function (g) {
      var idx = GAMES.indexOf(g);
      return '<article class="card" id="g-' + esc(g.repo) + '" data-repo="' + esc(g.repo) + '">' +
        '<div class="thumb"><img src="thumbs/' + esc(g.repo) + '.webp" width="800" height="500" alt="Snimak ekrana: ' + esc(g.title) + '" loading="' + (idx < 3 ? 'eager' : 'lazy') + '" decoding="async"></div>' +
        '<div class="card-body"><span class="tag">' + CATS[g.cat] + '</span><h3>' + esc(g.title) + '</h3><p>' + esc(g.desc) + '</p>' +
        '<div class="card-foot"><a class="play" href="' + BASE + esc(g.repo) + '/" target="_blank" rel="noopener">Igraj ' + ARROW + '<span class="sr-only"> ' + esc(g.title) + '</span></a></div>' +
        '</div></article>';
    }).join("");
    empty.hidden = list.length > 0;
    var count = document.getElementById("shownCount");
    if (count) count.textContent = list.length === GAMES.length ? GAMES.length + " igrica" : list.length + " od " + GAMES.length + " igrica";
  }

  function randomGame() {
    var pool = GAMES.filter(function (g) { return state.cat === "sve" || g.cat === state.cat; });
    if (!pool.length) pool = GAMES;
    var g = pool[Math.floor(Math.random() * pool.length)];
    if (state.q) { state.q = ""; var inp = document.getElementById("search"); if (inp) inp.value = ""; }
    render();
    var card = document.getElementById("g-" + g.repo);
    if (!card) { state.cat = "sve"; syncPills(); render(); card = document.getElementById("g-" + g.repo); }
    document.querySelectorAll(".card.is-picked").forEach(function (c) { c.classList.remove("is-picked"); });
    if (card) {
      card.classList.add("is-picked");
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      var link = card.querySelector(".play");
      if (link) setTimeout(function () { link.focus({ preventScroll: true }); }, 450);
    }
    var note = document.getElementById("randomNote");
    if (note) note.innerHTML = 'Predlog: <a href="' + BASE + esc(g.repo) + '/" target="_blank" rel="noopener">' + esc(g.title) + ' →</a>';
  }

  function syncPills() {
    document.querySelectorAll(".pill").forEach(function (p) { p.setAttribute("aria-pressed", p.dataset.cat === state.cat ? "true" : "false"); });
  }


  var cardKind = "sve";
  function renderCards() {
    var gridC = document.getElementById("cardsGrid");
    if (!gridC) return;
    var list = CARDS.filter(function (c) { return cardKind === "sve" || c.kind === cardKind; });
    gridC.innerHTML = list.map(function (c, k) {
      return '<article class="card card-greeting" id="c-' + esc(c.repo) + '" data-repo="' + esc(c.repo) + '">' +
        '<div class="thumb"><img src="thumbs/' + esc(c.repo) + '.webp" width="800" height="500" alt="Snimak ekrana: ' + esc(c.title) + '" loading="lazy" decoding="async"></div>' +
        '<div class="card-body"><span class="tag tag-kind">' + KINDS[c.kind] + '</span><h3>' + esc(c.title) + '</h3><p>' + esc(c.desc) + '</p>' +
        '<div class="card-foot"><a class="play outline" href="' + BASE + esc(c.repo) + '/" target="_blank" rel="noopener">Otvori ' + ARROW + '<span class="sr-only"> ' + esc(c.title) + '</span></a></div>' +
        '</div></article>';
    }).join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    grid = document.getElementById("grid");
    empty = document.getElementById("empty");

    var total = document.querySelectorAll("[data-total]");
    total.forEach(function (el) { el.textContent = GAMES.length; });
    Object.keys(CATS).forEach(function (k) {
      var el = document.querySelector('[data-count="' + k + '"]');
      if (el) el.textContent = GAMES.filter(function (g) { return g.cat === k; }).length;
    });

    document.querySelectorAll(".pill").forEach(function (p) {
      p.addEventListener("click", function () { state.cat = p.dataset.cat; syncPills(); render(); });
    });
    var search = document.getElementById("search");
    if (search) search.addEventListener("input", function () { state.q = search.value; render(); });
    var sort = document.getElementById("sort");
    if (sort) sort.addEventListener("change", function () { state.sort = sort.value; render(); });
    document.querySelectorAll("[data-random]").forEach(function (b) { b.addEventListener("click", randomGame); });

    var menuBtn = document.getElementById("menuBtn");
    var nav = document.getElementById("nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      nav.querySelectorAll("a,button").forEach(function (a) {
        a.addEventListener("click", function () { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); menuBtn.focus(); }
      });
    }
    document.querySelectorAll("[data-cards]").forEach(function (el) { el.textContent = CARDS.length; });
    Object.keys(KINDS).forEach(function (k) {
      var el = document.querySelector('[data-kind-count="' + k + '"]');
      if (el) el.textContent = CARDS.filter(function (c) { return c.kind === k; }).length;
    });
    document.querySelectorAll(".pill[data-kind]").forEach(function (p) {
      p.addEventListener("click", function () {
        cardKind = p.dataset.kind;
        document.querySelectorAll(".pill[data-kind]").forEach(function (x) { x.setAttribute("aria-pressed", x === p ? "true" : "false"); });
        renderCards();
      });
    });
    renderCards();
    render();
  });

  window.MIAMOL_GAMES = GAMES;
  window.MIAMOL_CARDS = CARDS;
})();

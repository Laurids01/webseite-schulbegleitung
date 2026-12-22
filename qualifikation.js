/* B & H – Schulbegleitung Hannover · Regeln für den Qualifikations-Check (jobs.html)
   Quelle: Fachkraftmatrix Schulassistenz, Region Hannover und Landeshauptstadt
   Hannover, Stand 18.06.2026. Ändert sich die Matrix, muss nur diese Datei angepasst
   werden. Bedienung und Texte stehen in bewerbung.js. */
(function () {
  'use strict';

  var STAND = '18.06.2026';

  /* ── Regeln ──────────────────────────────────────────
     direkt         Kat. 1: keine weitere Qualifikation nötig
     kinderkranken  Kat. 1, aber nur SGB IX. Mit Kurs oder 2 Jahren Erfahrung (Kat. 3) auch SGB VIII
     jahr1          Kat. 2: 1 Jahr Erfahrung, sonst Kurs (Kat. 3)
     pflege         Kat. 2: 1 Jahr Erfahrung, aber nur SGB IX bei ausschließlich körperlicher
                    Behinderung. Mit Kurs oder 2 Jahren Erfahrung (Kat. 3) ohne diese Grenze
     kursOder2      Kat. 3: Kurs oder 2 Jahre Erfahrung
     weiterbildung  Kat. 3: Kurs, 2 Jahre an einer Schule oder 3 Jahre Erfahrung
     kursUnd1       Kat. 3: Kurs und 1 Jahr Erfahrung
     kurs           Kat. 3: der Qualifizierungskurs selbst, dazu 1 Jahr Erfahrung */
  var REGEL_DE = {
    direkt: 'Kategorie 1: keine weitere Qualifikation erforderlich.',
    kinderkranken: 'Kategorie 1, nur SGB IX. Für SGB VIII gilt Kategorie 3: Qualifizierungskurs oder 2 Jahre Berufserfahrung.',
    jahr1: 'Kategorie 2: 1 Jahr Berufserfahrung. Ohne diese Erfahrung Kategorie 3: Qualifizierungskurs.',
    pflege: 'Kategorie 2: 1 Jahr Berufserfahrung, nur SGB IX bei ausschließlich körperlicher Behinderung. Ohne diese Grenze gilt Kategorie 3: Qualifizierungskurs oder 2 Jahre Berufserfahrung.',
    kursOder2: 'Kategorie 3: Qualifizierungskurs oder 2 Jahre Berufserfahrung.',
    weiterbildung: 'Kategorie 3: Qualifizierungskurs, 2 Jahre pädagogische Arbeit an einer Schule oder 3 Jahre Berufserfahrung.',
    kursUnd1: 'Kategorie 3: Qualifizierungskurs und 1 Jahr Berufserfahrung.',
    kurs: 'Kategorie 3: Qualifizierungskurs und 1 Jahr Berufserfahrung.',
    ohneAbschluss: 'Kategorie 3, Studium oder Ausbildung ohne Abschluss mit Nachweisen über 6 Semester (3 Jahre): Qualifizierungskurs oder 2 Jahre Berufserfahrung.',
    nichtAnerkannt: 'Kategorie 3, ausländischer Abschluss von außerhalb des Europäischen Hochschulraums ohne Anerkennung: Qualifizierungskurs oder 2 Jahre pädagogische Arbeit an einer Schule.',
    ohne: 'Ohne passenden Abschluss: Qualifizierungskurs mit 1 Jahr Berufserfahrung oder 3 Jahren Ehrenamt (Kategorie 3), oder Einzelfall mit 3 Jahren Schulassistenz und 48 Stunden Fortbildung (Kategorie 4).',
    unklar: 'Für diesen ausländischen Abschluss enthält die Matrix keine eindeutige Regel.'
  };

  /* n: Name, e: englische Erklärung, g: Studium/Ausbildung/Weiterbildung, r: Regel,
     k: weitere Suchwörter, top: häufig gewählt, med: nur wenn ein medizinischer Einsatz nötig ist */
  var ABSCHLUESSE = [
    /* Ausbildung */
    { n: 'Erzieher/in', e: 'state-certified childcare worker / educator', g: 'a', r: 'direkt', top: 1, k: 'kindergärtner kita' },
    { n: 'Sozialpädagogische/r Assistent/in', e: 'social pedagogy assistant', g: 'a', r: 'jahr1', top: 1, k: 'spa sozialassistent sozialpädagogische assistenz' },
    { n: 'Sozialassistent/in', e: 'social care assistant', g: 'a', r: 'jahr1', top: 1, k: 'sozialassistenz' },
    { n: 'Heilerziehungspfleger/in', e: 'special needs care worker', g: 'a', r: 'direkt', top: 1, k: 'hep' },
    { n: 'Kinderpfleger/in', e: 'nursery assistant', g: 'a', r: 'jahr1', top: 1 },
    { n: 'Pflegefachmann/-frau', e: 'nursing specialist', g: 'a', r: 'pflege', med: 1, top: 1, k: 'pflegefachfrau pflegefachkraft pflegefachperson' },
    { n: 'Gesundheits- und Krankenpfleger/in', e: 'nurse', g: 'a', r: 'pflege', med: 1, top: 1, k: 'krankenschwester krankenpflege' },
    { n: 'Ergotherapeut/in', e: 'occupational therapist', g: 'a s', r: 'direkt', top: 1, k: 'ergotherapie' },
    { n: 'Heilpädagog/in (Ausbildung)', e: 'remedial teacher, vocational', g: 'a', r: 'direkt' },
    { n: 'Jugend- und Heimerziehung', e: 'youth and residential care worker', g: 'a', r: 'direkt', k: 'jugend und heimerzieher' },
    { n: 'Gesundheits- und Kinderkrankenpfleger/in', e: 'paediatric nurse', g: 'a', r: 'kinderkranken', k: 'kinderkrankenschwester kinderkrankenpflege' },
    { n: 'Heilerziehungspflegeassistent/in', e: 'special needs care assistant', g: 'a', r: 'jahr1', k: 'heilerziehungspflegeassistenz heilerziehungspflegehelfer' },
    { n: 'Erzieherassistent/in', e: 'childcare assistant', g: 'a', r: 'jahr1', k: 'erzieherassistenz' },
    { n: 'Waldorfpädagogik', e: 'Waldorf education', g: 'a s', r: 'jahr1', k: 'waldorflehrer waldorferzieher' },
    { n: 'Altenpfleger/in', e: 'geriatric nurse', g: 'a', r: 'pflege', med: 1, k: 'altenpflege' },
    { n: 'Physiotherapeut/in', e: 'physiotherapist', g: 'a s', r: 'pflege', med: 1, k: 'physiotherapie krankengymnast' },
    { n: 'Medizinische/r Fachangestellte/r (MFA)', e: 'medical assistant', g: 'a', r: 'pflege', k: 'arzthelfer medizinische fachangestellte' },
    { n: 'Logopäd/in', e: 'speech therapist', g: 'a s', r: 'kursOder2', k: 'logopädie sprachtherapeut' },
    { n: 'Atem-, Sprech- und Stimmlehrer/in (staatlich)', e: 'breathing, speech and voice teacher', g: 'a s', r: 'kursOder2' },
    { n: 'Heilpraktiker/in der Psychotherapie (vom Gesundheitsamt anerkannt)', e: 'non-medical practitioner for psychotherapy', g: 'a w', r: 'kursOder2' },
    { n: 'Pflegehelfer/in', e: 'nursing aide', g: 'a', r: 'kursUnd1', k: 'krankenpflegehelfer altenpflegehelfer' },
    { n: 'Kinderpflegehelfer/in', e: 'nursery aide', g: 'a', r: 'kursUnd1' },
    { n: 'Fachkraft für Pflegeassistenz (staatlich anerkannt)', e: 'care assistant', g: 'a', r: 'kursUnd1', k: 'pflegeassistent' },

    /* Studium */
    { n: 'Soziale Arbeit / Sozialpädagogik', e: 'social work', g: 's', r: 'direkt', top: 1, k: 'sozialarbeiter sozialpädagoge' },
    { n: 'Lehramt (ab Bachelor oder 1. Staatsexamen)', e: 'teaching degree', g: 's', r: 'direkt', top: 1, k: 'lehrer lehrerin lehrkraft gymnasiallehrer realschullehrer' },
    { n: 'Erziehungs- oder Bildungswissenschaften', e: 'educational science', g: 's', r: 'direkt', top: 1, k: 'erziehungswissenschaften bildungswissenschaften' },
    { n: 'Pädagogik', e: 'pedagogy', g: 's', r: 'direkt', top: 1, k: 'pädagoge diplompädagoge' },
    { n: 'Psychologie (Bachelor, Master oder Diplom)', e: 'psychology', g: 's', r: 'direkt', top: 1, k: 'psychologe' },
    { n: 'Sonderpädagogik', e: 'special needs education', g: 's', r: 'direkt', top: 1, k: 'förderschullehrer sonderpädagoge' },
    { n: 'Kindheitspädagogik', e: 'early childhood education', g: 's', r: 'direkt', top: 1, k: 'kindheitspädagoge' },
    { n: 'Heilpädagogik (Studium)', e: 'remedial education', g: 's', r: 'direkt' },
    { n: 'Kindheitswissenschaften', e: 'childhood studies', g: 's', r: 'direkt' },
    { n: 'Frühkindliche inklusive Bildung (BiB)', e: 'inclusive early childhood education', g: 's', r: 'direkt' },
    { n: 'Rehabilitationspädagogik', e: 'rehabilitation education', g: 's', r: 'direkt' },
    { n: 'Sozial- und Organisationspädagogik', e: 'social and organisational pedagogy', g: 's', r: 'direkt' },
    { n: 'Grundschulpädagogik', e: 'primary education', g: 's', r: 'direkt', k: 'grundschullehrer' },
    { n: 'Sprach- und Informationswissenschaften mit Lehramtsoption', e: 'linguistics with teaching option', g: 's', r: 'jahr1' },
    { n: 'Kulturpädagogik', e: 'cultural education', g: 's', r: 'jahr1' },
    { n: 'Religions- und Gemeindepädagogik', e: 'religious education', g: 's', r: 'jahr1', k: 'religionspädagogik' },
    { n: 'Musiktherapie', e: 'music therapy', g: 's', r: 'jahr1', k: 'musiktherapeut' },
    { n: 'Sozialwissenschaften', e: 'social sciences', g: 's', r: 'kursOder2', k: 'soziologie' },
    { n: 'Kunsttherapie', e: 'art therapy', g: 's a', r: 'kursOder2', k: 'kunsttherapeut' },
    { n: 'Kunstpädagogik', e: 'art education', g: 's', r: 'kursOder2' },
    { n: 'Gesundheitspsychologie', e: 'health psychology', g: 's', r: 'kursOder2' },
    { n: 'Gesundheitsbildung und -pädagogik', e: 'health education', g: 's', r: 'kursOder2', k: 'gesundheitspädagogik' },
    { n: 'Medizinpädagogik', e: 'medical education', g: 's', r: 'kursOder2' },
    { n: 'Spiel- und Medienpädagogik', e: 'play and media education', g: 's', r: 'kursOder2', k: 'spielpädagogik' },
    { n: 'Wirtschaftspädagogik', e: 'business education', g: 's', r: 'kursOder2' },
    { n: 'Musikerziehung / Elementare Musikpädagogik', e: 'music education', g: 's a', r: 'kursOder2', k: 'musiklehrer' },
    { n: 'Theaterpädagogik', e: 'theatre education', g: 's a', r: 'kursOder2' },
    { n: 'Pflegepädagogik', e: 'nursing education', g: 's', r: 'kursOder2' },
    { n: 'Berufspädagogik im Gesundheitswesen', e: 'vocational education in healthcare', g: 's', r: 'kursOder2' },
    { n: 'Rehabilitation', e: 'rehabilitation', g: 's', r: 'kursOder2' },
    { n: 'Gesundheits- und Pflegepädagogik', e: 'health and nursing education', g: 's', r: 'kursOder2' },
    { n: 'Gemeindepädagogik und Diakonie', e: 'community education and diaconal work', g: 's', r: 'kursOder2', k: 'diakon' },
    { n: 'Freizeitpädagogik', e: 'leisure education', g: 's', r: 'kursOder2' },
    { n: 'Sport- und Bewegungspädagogik', e: 'sports and movement education', g: 's', r: 'kursOder2', k: 'sportpädagogik' },

    /* Weiterbildung */
    { n: 'Qualifizierungskurs Schulassistenz / Inklusionsfachkraft, mind. 1.100 Stunden', e: 'full qualification course for school assistance, 1,100+ hours', g: 'w', r: 'kurs', top: 1, k: 'schulbegleiter schulbegleitung' },
    { n: 'Kürzerer Kurs Schulassistenz, Inklusionsfachkraft oder Lehrkräfte-Assistenz, mind. 6 Monate', e: 'shorter school assistance course, 6+ months', g: 'w', r: 'weiterbildung', top: 1, k: 'schulbegleiter schulbegleitung lehrerassistenz' },
    { n: 'Kindertagespflegeperson', e: 'qualified childminder', g: 'w', r: 'weiterbildung', top: 1, k: 'tagesmutter tagesvater kindertagespflege' },
    { n: 'Pädagogische/r Mitarbeiter/in, Fortbildung von 3 bis 6 Monaten', e: 'educational assistant, 3 to 6 month training', g: 'w', r: 'weiterbildung' },
    { n: 'Kita-Assistenz, 6 Monate', e: 'nursery assistant course, 6 months', g: 'w', r: 'weiterbildung' },
    { n: 'Sozialpädagogische Vollzeitpflegeperson (§ 33 SGB VIII)', e: 'full-time foster carer', g: 'w', r: 'weiterbildung', k: 'pflegeeltern pflegemutter pflegevater' },
    { n: 'Reha-pädagogische Weiterbildung', e: 'rehabilitation education course', g: 'w', r: 'weiterbildung' },
    { n: 'Kontaktstudium „Pädagogische Kompetenz in der Migrationsgesellschaft“, Oldenburg, 9 Monate', e: 'contact programme on education in a migration society', g: 'w', r: 'weiterbildung' }
  ];

  /* ── Länder ──────────────────────────────────────────
     Abschlüsse aus dem Europäischen Hochschulraum brauchen keine Anerkennung (Liste laut Matrix).
     Belarus und Russland zählen nur mit Abschluss bis 2022, dafür stehen BY22 und RU22. */
  var HOCHSCHULRAUM = ('AL AD AM AZ BE BA BG DK EE FI FR GE GR IE IS IT KZ HR LV LI LT LU MT MD ME NL MK NO AT PL PT RO ' +
    'SM SE CH RS SK SI ES CZ TR UA HU VA GB CY BY22 RU22').split(' ');
  var WEITERE_LAENDER = ('AF EG DZ AO GQ AR AU ET BS BH BD BB BZ BJ BT BO BW BR BN BF BI CL CN CR CD DM DO DJ EC SV CI ER SZ ' +
    'FJ GA GM GH GD GT GN GW GY HT HN IN ID IQ IR IL JM JP YE JO KH CM CA CV QA KE KG KI CO KM CG XK CU KW LA LS LB LR LY ' +
    'MG MW MY MV ML MA MH MR MU MX FM MC MN MZ MM NA NR NP NZ NI NE NG KP OM PK PW PS PA PG PY PE PH RW SB ZM WS ST SA SN SC SL ' +
    'ZW SG SO LK KN LC VC ZA KR SS SD SR SY TJ TW TZ TH TL TG TO TT TD TN TM TV UG UY UZ VU VE AE US VN CF BY RU').split(' ');

  var ERFAHRUNG_JAHRE = { keine: 0, unter1: .5, ab1: 1, ab2: 2, ab3: 3 };

  function jahre(a) { return ERFAHRUNG_JAHRE[a.erfahrung] || 0; }
  function imHochschulraum(land) { return HOCHSCHULRAUM.indexOf(land) >= 0; }
  function istKat12(r) { return r === 'direkt' || r === 'kinderkranken' || r === 'jahr1' || r === 'pflege'; }

  /* Welche Regel gilt? s: { weg, abschluss, a: Antworten, deutschFragen }
     weg: a, s, w (abgeschlossen), ausland, offen (ohne Abschluss), ohne (anderer Beruf oder keiner) */
  function regel(s) {
    var q = s.abschluss, a = s.a;
    if (!q) return 'ohne';
    if (s.weg === 'offen') return /6$/.test(a.semester || '') ? 'ohneAbschluss' : 'ohne';
    if (s.weg === 'ausland') {
      if (!istKat12(q.r)) return 'unklar';
      if (!imHochschulraum(a.land) && a.anerkennung !== 'ja') return 'nichtAnerkannt';
    }
    return q.r;
  }

  /* Reihenfolge der Fragen. Gefragt wird nur, was am Ergebnis noch etwas ändert
     (die Berufserfahrung immer). Endet bei der ersten unbeantworteten Frage. */
  function fragen(s) {
    var liste = [], a = s.a;
    function offen(id) { liste.push(id); return a[id] === undefined; }

    if (s.weg === 'ausland') {
      if (offen('land')) return liste;
      if (!imHochschulraum(a.land) && offen('anerkennung')) return liste;
    }
    if ((s.weg === 'ausland' || s.deutschFragen) && offen('deutsch')) return liste;
    if (s.weg === 'offen' && offen('semester')) return liste;
    if (offen('erfahrung')) return liste;

    var j = jahre(a), r = regel(s);
    if (r === 'direkt' || r === 'kurs') return liste;
    if (r === 'jahr1' && j >= 1) return liste;
    if ((r === 'pflege' || r === 'kinderkranken' || r === 'kursOder2' || r === 'ohneAbschluss') && j >= 2) return liste;
    if (r === 'weiterbildung' && j >= 3) return liste;
    if ((r === 'weiterbildung' || r === 'nichtAnerkannt') && j >= 2) {
      if (offen('schule') || a.schule === 'ja') return liste;
    }
    if (offen('kurs')) return liste;
    if (r === 'ohne') {
      if (a.kurs === 'ja') { if (j < 1) offen('ehrenamt'); }
      else if (j >= 3 && !offen('schulassistenz') && a.schulassistenz === 'ja') offen('fortbildung');
    }
    return liste;
  }

  /* Ergebnis: status erfuellt | teilweise | fehlt | einzelfall | pruefen
     grenze: sgb9 | koerper | koerperMed, fehlt: [[a oder b] und [c]], nachweise: [...],
     hinweis: pflegeAb1 (mit 1 Jahr Erfahrung schon eingeschränkt einsetzbar) oder
     abschlussDirekt/abschlussSpaeter (was gilt, sobald das laufende Studium fertig ist) */
  function pruefen(s) {
    var gefragt = fragen(s), a = {};
    gefragt.forEach(function (id) { a[id] = s.a[id]; });
    var r = regel({ weg: s.weg, abschluss: s.abschluss, a: a });
    var j = jahre(a), kurs = a.kurs === 'ja', q = s.abschluss;
    var KURS = a.kurs === 'laeuft' ? 'kursFertig' : 'kurs';
    var e = { regel: r, status: 'erfuellt', kat: null, durch: 'abschluss', grenze: null, fehlt: [], nachweise: [], hinweis: null };
    function erfuellt(kat, durch) { e.kat = kat; e.durch = durch; }
    function fehlt(kat) { e.kat = kat; e.status = 'fehlt'; e.fehlt = [].slice.call(arguments, 1); }

    switch (r) {
      case 'direkt':
        erfuellt('1', 'abschluss');
        break;
      case 'kinderkranken':
        if (kurs || j >= 2) erfuellt('1 (SGB IX) und 3 (SGB VIII)', kurs ? 'kurs' : 'erfahrung');
        else { erfuellt('1', 'abschluss'); e.grenze = 'sgb9'; }
        break;
      case 'jahr1':
        if (j >= 1) erfuellt('2', 'erfahrung');
        else if (kurs) erfuellt('3', 'kurs');
        else fehlt('2 oder 3', ['erfahrung1', KURS]);
        break;
      case 'pflege':
        if (kurs || j >= 2) erfuellt('3', kurs ? 'kurs' : 'erfahrung');
        else if (j >= 1) { erfuellt('2', 'erfahrung'); e.grenze = q.med ? 'koerperMed' : 'koerper'; }
        else { fehlt('3', [KURS, 'erfahrung2']); e.hinweis = 'pflegeAb1'; }
        break;
      case 'kursOder2':
      case 'ohneAbschluss':
        if (kurs || j >= 2) erfuellt('3', kurs ? 'kurs' : 'erfahrung');
        else fehlt('3', [KURS, 'erfahrung2']);
        break;
      case 'weiterbildung':
        if (kurs || j >= 3 || a.schule === 'ja') erfuellt('3', kurs ? 'kurs' : 'erfahrung');
        else fehlt('3', [KURS, 'schule2', 'erfahrung3']);
        break;
      case 'kursUnd1':
        if (kurs && j >= 1) erfuellt('3', 'kursErfahrung');
        else fehlt.apply(null, ['3'].concat(kurs ? [] : [[KURS]], j >= 1 ? [] : [['erfahrung1']]));
        break;
      case 'kurs':
        if (j >= 1) erfuellt('3', 'kursErfahrung');
        else fehlt('3', ['erfahrung1']);
        break;
      case 'nichtAnerkannt':
        if (kurs || a.schule === 'ja') erfuellt('3', kurs ? 'kurs' : 'erfahrung');
        else {
          /* Nach einer Anerkennung gilt die normale Regel, bei Kategorie 2 also noch 1 Jahr Erfahrung */
          var erst = (q.r === 'jahr1' || q.r === 'pflege') && j < 1 ? 'anerkennungUnd1' : 'anerkennung';
          fehlt('3', [erst, KURS, 'schule2']);
        }
        break;
      case 'unklar':
        e.status = 'pruefen';
        break;
      default: /* ohne */
        if (kurs) {
          if (j >= 1) erfuellt('3', 'kursErfahrung');
          else if (a.ehrenamt === 'ja') erfuellt('3', 'kursEhrenamt');
          else fehlt('3', ['erfahrung1', 'ehrenamt3']);
        } else if (a.schulassistenz === 'ja') {
          if (a.fortbildung === 'ja') { e.kat = '4'; e.status = 'einzelfall'; }
          else fehlt('3 oder 4', [KURS, 'fortbildung48']);
        } else {
          fehlt.apply(null, ['3', [KURS]].concat(j >= 1 ? [] : [['erfahrung1', 'ehrenamt3']]));
        }
        /* Abschluss nicht gefunden: Er könnte trotzdem passen, das sieht sich ein Mensch an */
        if (!q && s.weg !== 'ohne' && e.status === 'fehlt') { e.status = 'pruefen'; e.kat = null; e.fehlt = []; }
    }

    /* Wer noch studiert oder lernt, erfüllt mit dem fertigen Abschluss die Regel dafür */
    if (q && /^dabei/.test(a.semester || '') && e.status === 'fehlt') e.hinweis = q.r === 'direkt' ? 'abschlussDirekt' : 'abschlussSpaeter';

    /* Deutsch auf B2-Niveau gilt für alle */
    if (a.deutsch === 'b1' || a.deutsch === 'unsicher') {
      e.fehlt = e.fehlt.concat([[a.deutsch === 'b1' ? 'b2' : 'b2Nachweis']]);
      if (e.status !== 'pruefen') e.status = 'fehlt';
    }
    if (e.status === 'erfuellt' && e.grenze) e.status = 'teilweise';

    /* Nachweise, die wir später brauchen */
    var n = e.nachweise;
    if (s.weg === 'offen') n.push('leistungen');
    else if (s.weg === 'ausland') { n.push('zeugnisAusland'); if (a.anerkennung === 'ja') n.push('bescheid'); }
    else if (s.weg !== 'ohne') n.push(q && q.r === 'kurs' ? 'kurszertifikat' : 'zeugnis');
    if (j > 0 && r !== 'direkt') n.push('arbeitszeugnis');
    if (kurs) n.push('kurszertifikat');
    if (a.ehrenamt === 'ja') n.push('ehrenamt');
    if (a.fortbildung === 'ja') n.push('fortbildung');
    if (a.deutsch && a.deutsch !== 'b1') n.push('sprache');
    return e;
  }

  window.Qualifikation = {
    STAND: STAND, ABSCHLUESSE: ABSCHLUESSE, REGEL_DE: REGEL_DE,
    HOCHSCHULRAUM: HOCHSCHULRAUM, WEITERE_LAENDER: WEITERE_LAENDER,
    istKat12: istKat12, fragen: fragen, pruefen: pruefen
  };
})();

/* B & H – Schulbegleitung Hannover · Schnellbewerbung (jobs.html)
   Ablauf: Qualifikations-Check mit Ergebnis → Arbeitszeit → Kontaktdaten → Bestätigung.
   Welche Fragen kommen und was dabei herauskommt, entscheidet qualifikation.js. */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var form = $('applyForm'), Q = window.Qualifikation;
  if (!form || !Q) return;

  /* ── Texte ───────────────────────────────────────── */
  var LINK = 'style="color:var(--teal-dark);text-decoration:underline;"';
  var MATRIX = 'https://www.hannover.de/content/download/1028876/file/2026-06-18_Fachkraftmatrix_Schulassistenz_RH+LHH.pdf';
  var T = {
    de: {
      teil1: 'Teil 1 von 3: Qualifikation', teil2: 'Teil 2 von 3: Arbeitszeit', teil3: 'Teil 3 von 3: Kontakt', ergebnisLabel: 'Ihr Ergebnis',
      btnWeiter: 'Weiter →', btnZurueck: '← Zurück', btnBewerben: 'Jetzt bewerben →', btnSubmit: 'Bewerbung absenden ✓', sending: 'Wird gesendet …',
      ja: 'Ja', nein: 'Nein', oder: 'oder', und: 'und',

      wegTitle: 'Was bringen Sie mit?',
      wegSub: 'Wenn mehreres passt, wählen Sie das mit dem stärksten Bezug zu Kindern, Pädagogik oder Pflege.',
      wegA: 'Abgeschlossene Ausbildung', wegASub: 'z. B. Erzieher/in, Sozialassistenz, Pflege',
      wegS: 'Abgeschlossenes Studium', wegSSub: 'Bachelor, Master, Diplom oder Staatsexamen',
      wegW: 'Weiterbildung oder Kurs', wegWSub: 'z. B. Schulassistenz, Kindertagespflege',
      wegAusland: 'Abschluss aus dem Ausland', wegAuslandSub: 'Studium oder Ausbildung',
      wegOffen: 'Studium oder Ausbildung ohne Abschluss', wegOffenSub: 'noch dabei oder abgebrochen',
      wegOhne: 'Anderer Beruf oder keine Ausbildung', wegOhneSub: 'z. B. Quereinstieg, Berufserfahrung, Ehrenamt',

      liste: {
        a: 'Welche Ausbildung haben Sie?', s: 'Was haben Sie studiert?', w: 'Welche Weiterbildung haben Sie?',
        ausland: 'Was haben Sie gelernt oder studiert?', offen: 'Was studieren oder lernen Sie, oder was haben Sie begonnen?'
      },
      haeufig: 'Häufig gewählt', weitere: 'Alle weiteren von A bis Z', auch: 'Auch gefunden',
      searchPlaceholder: 'Suchen, z. B. Erzieherin', searchLabel: 'Abschluss suchen',
      noResults: 'Nichts gefunden. Das macht nichts, gehen Sie einfach unten weiter.',
      noneBtn: 'Nicht dabei oder unsicher? Trotzdem weiter →',

      frage: {
        land: ['In welchem Land haben Sie den Abschluss gemacht?', 'Davon hängt ab, ob Sie in Deutschland eine Anerkennung brauchen.'],
        anerkennung: ['Ist Ihr Abschluss in Deutschland anerkannt?', '', { ja: 'Ja, ich habe einen Bescheid', beantragt: 'Beantragt, aber noch nicht entschieden', nein: 'Nein oder weiß ich nicht' }],
        deutsch: ['Wie gut sprechen Sie Deutsch?', 'Für die Arbeit in der Schule wird B2 verlangt.', { c1: 'Muttersprache oder C1 und besser', b2: 'B2', b1: 'B1 oder darunter', unsicher: 'Das weiß ich nicht genau' }],
        semester: ['Wie weit sind Sie gekommen?', 'Es zählt, was Sie mit Leistungsnachweisen belegen können.', {
          dabei: 'Ich bin noch dabei, bisher unter 6 Semestern (3 Jahren)', dabei6: 'Ich bin noch dabei, mindestens 6 Semester (3 Jahre)',
          abbruch: 'Beendet nach weniger als 6 Semestern (3 Jahren)', abbruch6: 'Beendet nach mindestens 6 Semestern (3 Jahren)' }],
        erfahrung: ['Wie viel Berufserfahrung haben Sie mit Kindern, Jugendlichen oder Familien?', 'Zählen Sie alles zusammen. Es zählt Arbeit ab einer halben Stelle. Praktika, FSJ, BFD und Au-pair zählen leider nicht.', {
          keine: 'Noch keine', unter1: 'Unter 1 Jahr', ab1: '1 bis unter 2 Jahre', ab2: '2 bis unter 3 Jahre', ab3: '3 Jahre oder mehr' }],
        schule: ['Waren davon mindestens 2 Jahre pädagogische Arbeit an einer Schule?', 'Auch hier zählt Arbeit ab einer halben Stelle.', { ja: 1, nein: 1 }],
        kurs: ['Haben Sie den großen Qualifizierungskurs zur Schulassistenz gemacht?', 'Gemeint ist der von der Region Hannover anerkannte Kurs mit mindestens 1.100 Unterrichtsstunden und zweimal 6 Wochen Praxis.', { ja: 'Ja, abgeschlossen', laeuft: 'Ich mache ihn gerade', nein: 'Nein' }],
        ehrenamt: ['Waren Sie mindestens 3 Jahre ehrenamtlich mit Kindern, Jugendlichen oder Familien tätig?', 'Etwa im Umfang einer halben Stelle und mit Nachweis.', { ja: 1, nein: 1 }],
        schulassistenz: ['Haben Sie mindestens 3 Jahre in der Schulbegleitung oder Schulassistenz gearbeitet?', 'Es zählt Arbeit ab einer halben Stelle.', { ja: 1, nein: 1 }],
        fortbildung: ['Haben Sie passende Fortbildungen von zusammen mindestens 6 Tagen (48 Stunden)?', '', { ja: 1, nein: 1 }]
      },
      landWaehlen: 'Bitte wählen', bis2022: 'Abschluss bis 2022', nach2022: 'Abschluss nach 2022',

      titel: {
        erfuellt: 'Sie erfüllen die Voraussetzungen!', teilweise: 'Sie erfüllen die Voraussetzungen, mit einer Einschränkung',
        fehlt: 'Eine Voraussetzung fehlt noch', fehltMehr: 'Einige Voraussetzungen fehlen noch',
        einzelfall: 'Sie haben gute Chancen, das wird im Einzelfall entschieden', pruefen: 'Das prüfen wir persönlich für Sie'
      },
      durch: {
        abschluss: 'Ihr Abschluss wird ohne weitere Voraussetzungen für die qualifizierte Schulbegleitung anerkannt.',
        erfahrung: 'Ihr Abschluss zählt zusammen mit Ihrer Berufserfahrung für die qualifizierte Schulbegleitung.',
        erfahrungOffen: 'Ihre Leistungsnachweise zählen zusammen mit Ihrer Berufserfahrung für die qualifizierte Schulbegleitung.',
        kurs: 'Ihr Abschluss zählt zusammen mit dem Qualifizierungskurs für die qualifizierte Schulbegleitung.',
        kursOffen: 'Ihre Leistungsnachweise zählen zusammen mit dem Qualifizierungskurs für die qualifizierte Schulbegleitung.',
        kursErfahrung: 'Der Qualifizierungskurs und Ihre Berufserfahrung reichen für die qualifizierte Schulbegleitung aus.',
        kursEhrenamt: 'Der Qualifizierungskurs und Ihr Ehrenamt reichen für die qualifizierte Schulbegleitung aus.'
      },
      grenze: {
        sgb9: 'Ihr Abschluss gilt für die Begleitung nach SGB IX, also für Kinder mit geistiger oder körperlicher Behinderung. Für alle anderen Kinder brauchen Sie zusätzlich 2 Jahre Berufserfahrung oder den Qualifizierungskurs.',
        koerper: 'Im Moment können Sie Kinder begleiten, die ausschließlich eine körperliche Behinderung haben. Für alle anderen Kinder brauchen Sie insgesamt 2 Jahre Berufserfahrung oder den Qualifizierungskurs.',
        koerperMed: 'Im Moment können Sie Kinder begleiten, die ausschließlich eine körperliche Behinderung haben und in der Schule medizinisch versorgt werden müssen. Für alle anderen Kinder brauchen Sie insgesamt 2 Jahre Berufserfahrung oder den Qualifizierungskurs.'
      },
      grenzeTitel: 'Wen Sie begleiten können',
      einzelfall: 'Ohne pädagogische Ausbildung entscheidet das zuständige Fachteam. Ihre Erfahrung in der Schulassistenz und Ihre Fortbildungen erfüllen die Bedingungen dafür.',
      pruefen: 'Mit diesen Angaben können wir Ihren Abschluss nicht automatisch einordnen. Bewerben Sie sich gern trotzdem, wir sehen uns Ihre Unterlagen an und melden uns.',
      fehltText: 'Für die Anerkennung als qualifizierte Schulbegleitung brauchen Sie noch etwas. Bewerben Sie sich gern trotzdem, wir besprechen mit Ihnen, was möglich ist.',
      fehltTitel: 'Das fehlt noch',
      hinweis: {
        pflegeAb1: 'Schon mit 1 Jahr Berufserfahrung können Sie Kinder begleiten, die ausschließlich eine körperliche Behinderung haben.',
        abschlussDirekt: 'Gut zu wissen: Sobald Sie Ihren Abschluss haben, erfüllen Sie die Voraussetzungen ganz ohne Kurs oder Berufserfahrung.',
        abschlussSpaeter: 'Gut zu wissen: Sobald Sie Ihren Abschluss haben, wird es leichter. Dann genügt in der Regel 1 Jahr Berufserfahrung.'
      },
      fehlt: {
        kurs: 'der Qualifizierungskurs zur Schulassistenz (mind. 1.100 Stunden)', kursFertig: 'der Abschluss Ihres laufenden Qualifizierungskurses',
        erfahrung1: 'insgesamt 1 Jahr Berufserfahrung mit Kindern, Jugendlichen oder Familien', erfahrung2: 'insgesamt 2 Jahre Berufserfahrung mit Kindern, Jugendlichen oder Familien',
        erfahrung3: 'insgesamt 3 Jahre Berufserfahrung mit Kindern, Jugendlichen oder Familien', schule2: '2 Jahre pädagogische Arbeit an einer Schule',
        ehrenamt3: '3 Jahre Ehrenamt mit Kindern, Jugendlichen oder Familien (etwa eine halbe Stelle)', fortbildung48: '48 Stunden passende Fortbildung, danach entscheidet das Fachteam im Einzelfall',
        anerkennung: 'die Anerkennung Ihres Abschlusses in Deutschland', anerkennungUnd1: 'die Anerkennung Ihres Abschlusses in Deutschland und 1 Jahr Berufserfahrung',
        b2: 'Deutschkenntnisse auf B2-Niveau', b2Nachweis: 'ein Nachweis, dass Ihr Deutsch dem Niveau B2 entspricht'
      },
      nachweisTitel: 'Halten Sie dafür bereit (jetzt noch nichts hochladen):',
      nachweis: {
        zeugnis: 'Abschlusszeugnis oder Urkunde', zeugnisAusland: 'Abschlusszeugnis, möglichst mit Übersetzung', bescheid: 'Anerkennungsbescheid', leistungen: 'Leistungsnachweise',
        arbeitszeugnis: 'Arbeitszeugnisse mit Dauer und Stunden', kurszertifikat: 'Kurszertifikat', ehrenamt: 'Nachweis über das Ehrenamt', fortbildung: 'Fortbildungsnachweise',
        sprache: 'Sprachzertifikat, falls Deutsch nicht Ihre Muttersprache ist'
      },
      grundlage: 'Unverbindliche Ersteinschätzung nach Ihren Angaben. Grundlage ist die <a href="' + MATRIX + '" target="_blank" rel="noopener" ' + LINK + '>Fachkraftmatrix Schulassistenz</a> von Region und Landeshauptstadt Hannover, Stand {stand}. Über Ihre Bewerbung entscheidet immer ein Mensch.',
      fakt: { abschluss: 'Abschluss', land: 'Land', anerkennung: 'Anerkennung', deutsch: 'Deutsch', semester: 'Stand', erfahrung: 'Berufserfahrung', schule: '2 Jahre an einer Schule', kurs: 'Qualifizierungskurs', ehrenamt: '3 Jahre Ehrenamt', schulassistenz: '3 Jahre Schulassistenz', fortbildung: '48 Stunden Fortbildung' },
      ohneAbschluss: 'nicht in der Liste', ohneWeg: 'anderer Beruf oder keine Ausbildung',

      step2title: 'Wie viele Stunden pro Woche wären Sie verfügbar?',
      step2opt1: 'Bis zu 20 Stunden – Teilzeit', step2opt2: '20–30 Stunden – flexible Teilzeit', step2opt3: '30+ Stunden – Vollzeit oder nahezu Vollzeit',
      step3title: 'Wann könnten Sie frühestens beginnen?',
      step3opt1: 'Ab sofort oder kurzfristig', step3opt2: 'Im nächsten Monat', step3opt3: 'Noch offen – gerne besprechen',

      step4title: 'Wie erreichen wir Sie? Wir melden uns innerhalb von 24 Stunden.',
      labelName: 'Ihr Name *', labelPhone: 'Telefon', labelEmail: 'E-Mail-Adresse',
      reachHint: 'Telefon oder E-Mail genügt. Gern auch beides.', reachError: 'Bitte geben Sie eine Telefonnummer oder eine E-Mail-Adresse an.',
      labelBeruf: 'Was haben Sie gelernt oder zuletzt gearbeitet? (optional)',
      labelOrt: 'PLZ oder Wohnort (optional)', ortHint: 'Hilft uns, eine Schule in Ihrer Nähe zu finden.',
      labelMessage: 'Kurze Nachricht (optional)', placeholderMessage: 'z. B. Erfahrungen, Wünsche, Fragen …',
      privacyText: 'Ich habe die <a href="datenschutz.html" target="_blank" ' + LINK + '>Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Daten zur Kontaktaufnahme zu.',
      summaryLabel: 'Ihre Angaben:', summaryStart: 'Start:', stunden: {}, start: {},
      errorText: 'Die Bewerbung konnte leider nicht gesendet werden. Ihre Angaben sind noch da. Bitte versuchen Sie es erneut oder <a href="#" id="applyMail" ' + LINK + '>senden Sie sie per E-Mail</a>.',
      doneTitle: 'Ihre Bewerbung ist da!', doneText: 'Vielen Dank, {name}! Wir melden uns innerhalb von 24 Stunden persönlich bei Ihnen.',
      doneCv: 'Lebenslauf oder Zeugnis schon zur Hand? Das ist kein Muss, aber Sie können es uns gern per E-Mail schicken:'
    },
    en: {
      teil1: 'Part 1 of 3: Qualification', teil2: 'Part 2 of 3: Working hours', teil3: 'Part 3 of 3: Contact', ergebnisLabel: 'Your result',
      btnWeiter: 'Next →', btnZurueck: '← Back', btnBewerben: 'Apply now →', btnSubmit: 'Send application ✓', sending: 'Sending …',
      ja: 'Yes', nein: 'No', oder: 'or', und: 'and',

      wegTitle: 'What do you bring?',
      wegSub: 'If several apply, choose the one most closely related to children, education or care.',
      wegA: 'Completed vocational training', wegASub: 'e.g. childcare, social care, nursing',
      wegS: 'Completed university degree', wegSSub: 'Bachelor’s, Master’s, Diploma or state examination',
      wegW: 'Further training or course', wegWSub: 'e.g. school assistance, childminding',
      wegAusland: 'Qualification from abroad', wegAuslandSub: 'University degree or vocational training',
      wegOffen: 'Studies or training without a degree', wegOffenSub: 'still in progress or discontinued',
      wegOhne: 'Another profession or no training', wegOhneSub: 'e.g. career changers, work experience, volunteering',

      liste: {
        a: 'Which vocational training do you have?', s: 'What did you study?', w: 'Which further training do you have?',
        ausland: 'What did you train for or study?', offen: 'What are you studying or learning, or what did you start?'
      },
      haeufig: 'Most common', weitere: 'All others from A to Z', auch: 'Also found',
      searchPlaceholder: 'Search, e.g. nurse', searchLabel: 'Search qualification',
      noResults: 'Nothing found. That’s fine, just continue below.',
      noneBtn: 'Not listed or not sure? Continue anyway →',

      frage: {
        land: ['In which country did you get this qualification?', 'This decides whether you need recognition in Germany.'],
        anerkennung: ['Is your qualification recognised in Germany?', '', { ja: 'Yes, I have an official decision', beantragt: 'Applied for, not decided yet', nein: 'No, or I don’t know' }],
        deutsch: ['How well do you speak German?', 'Working at a school requires level B2.', { c1: 'Native speaker, or C1 and above', b2: 'B2', b1: 'B1 or below', unsicher: 'I’m not sure' }],
        semester: ['How far did you get?', 'What counts is what you can prove with academic or training records.', {
          dabei: 'Still in progress, less than 6 semesters (3 years) so far', dabei6: 'Still in progress, at least 6 semesters (3 years)',
          abbruch: 'Ended after less than 6 semesters (3 years)', abbruch6: 'Ended after at least 6 semesters (3 years)' }],
        erfahrung: ['How much professional experience do you have with children, young people or families?', 'Add everything up. Jobs of at least half of full-time hours count. Internships, voluntary service years (FSJ, BFD) and au pair work do not count.', {
          keine: 'None yet', unter1: 'Less than 1 year', ab1: '1 to under 2 years', ab2: '2 to under 3 years', ab3: '3 years or more' }],
        schule: ['Were at least 2 of those years educational work at a school?', 'Again, jobs of at least half of full-time hours count.', { ja: 1, nein: 1 }],
        kurs: ['Have you done the full qualification course for school assistance?', 'This is the course recognised by Region Hannover with at least 1,100 teaching hours and two 6-week placements.', { ja: 'Yes, completed', laeuft: 'I’m doing it now', nein: 'No' }],
        ehrenamt: ['Have you volunteered with children, young people or families for at least 3 years?', 'For roughly half of full-time hours, and with proof.', { ja: 1, nein: 1 }],
        schulassistenz: ['Have you worked in school assistance for at least 3 years?', 'Jobs of at least half of full-time hours count.', { ja: 1, nein: 1 }],
        fortbildung: ['Have you completed relevant training of at least 6 days (48 hours) in total?', '', { ja: 1, nein: 1 }]
      },
      landWaehlen: 'Please choose', bis2022: 'completed by 2022', nach2022: 'completed after 2022',

      titel: {
        erfuellt: 'You meet the requirements!', teilweise: 'You meet the requirements, with one restriction',
        fehlt: 'One requirement is still missing', fehltMehr: 'Some requirements are still missing',
        einzelfall: 'You have a good chance, this is decided individually', pruefen: 'We’ll check this personally for you'
      },
      durch: {
        abschluss: 'Your qualification is recognised for qualified school assistance without any further requirements.',
        erfahrung: 'Your qualification together with your professional experience counts for qualified school assistance.',
        erfahrungOffen: 'Your academic or training records together with your professional experience count for qualified school assistance.',
        kurs: 'Your qualification together with the qualification course counts for qualified school assistance.',
        kursOffen: 'Your academic or training records together with the qualification course count for qualified school assistance.',
        kursErfahrung: 'The qualification course and your professional experience are sufficient for qualified school assistance.',
        kursEhrenamt: 'The qualification course and your volunteering are sufficient for qualified school assistance.'
      },
      grenze: {
        sgb9: 'Your qualification is valid for assistance under SGB IX, meaning children with an intellectual or physical disability. For all other children you also need 2 years of professional experience or the qualification course.',
        koerper: 'At the moment you can assist children who have a physical disability only. For all other children you need a total of 2 years of professional experience or the qualification course.',
        koerperMed: 'At the moment you can assist children who have a physical disability only and need medical care at school. For all other children you need a total of 2 years of professional experience or the qualification course.'
      },
      grenzeTitel: 'Who you can assist',
      einzelfall: 'Without an educational qualification, the responsible specialist team decides. Your experience in school assistance and your training meet the conditions for this.',
      pruefen: 'We can’t classify your qualification automatically from these details. Please apply anyway, we will look at your documents and get back to you.',
      fehltText: 'To be recognised for qualified school assistance you still need something. Please apply anyway, we’ll talk with you about what is possible.',
      fehltTitel: 'Still missing',
      hinweis: {
        pflegeAb1: 'With just 1 year of professional experience you can already assist children who have a physical disability only.',
        abschlussDirekt: 'Good to know: once you have your degree or certificate, you meet the requirements without a course or professional experience.',
        abschlussSpaeter: 'Good to know: once you have your degree or certificate, it gets easier. Then 1 year of professional experience is usually enough.'
      },
      fehlt: {
        kurs: 'the qualification course for school assistance (at least 1,100 hours)', kursFertig: 'completion of your current qualification course',
        erfahrung1: 'a total of 1 year of professional experience with children, young people or families', erfahrung2: 'a total of 2 years of professional experience with children, young people or families',
        erfahrung3: 'a total of 3 years of professional experience with children, young people or families', schule2: '2 years of educational work at a school',
        ehrenamt3: '3 years of volunteering with children, young people or families (roughly half of full-time hours)', fortbildung48: '48 hours of relevant training, then the specialist team decides individually',
        anerkennung: 'recognition of your qualification in Germany', anerkennungUnd1: 'recognition of your qualification in Germany and 1 year of professional experience',
        b2: 'German skills at B2 level', b2Nachweis: 'proof that your German is at B2 level'
      },
      nachweisTitel: 'Please have these ready (no upload needed now):',
      nachweis: {
        zeugnis: 'Certificate of your qualification', zeugnisAusland: 'Certificate of your qualification, ideally with a translation', bescheid: 'Recognition decision', leistungen: 'Academic or training records',
        arbeitszeugnis: 'Employment references stating duration and hours', kurszertifikat: 'Course certificate', ehrenamt: 'Proof of volunteering', fortbildung: 'Training certificates',
        sprache: 'Language certificate if German is not your native language'
      },
      grundlage: 'Non-binding first assessment based on your answers. It follows the official <a href="' + MATRIX + '" target="_blank" rel="noopener" ' + LINK + '>qualification matrix</a> (in German) of Region Hannover and the City of Hannover, as of {stand}. Your application is always decided by a person.',
      fakt: { abschluss: 'Qualification', land: 'Country', anerkennung: 'Recognition', deutsch: 'German', semester: 'Progress', erfahrung: 'Experience', schule: '2 years at a school', kurs: 'Qualification course', ehrenamt: '3 years of volunteering', schulassistenz: '3 years of school assistance', fortbildung: '48 hours of training' },
      ohneAbschluss: 'not in the list', ohneWeg: 'another profession or no training',

      step2title: 'How many hours per week would you be available?',
      step2opt1: 'Up to 20 hours – part-time', step2opt2: '20–30 hours – flexible part-time', step2opt3: '30+ hours – full-time or near full-time',
      step3title: 'When could you start at the earliest?',
      step3opt1: 'Immediately or at short notice', step3opt2: 'Next month', step3opt3: 'Still open – happy to discuss',

      step4title: 'How can we reach you? We’ll get back to you within 24 hours.',
      labelName: 'Your name *', labelPhone: 'Phone', labelEmail: 'Email address',
      reachHint: 'Phone or email is enough. Both is fine too.', reachError: 'Please enter a phone number or an email address.',
      labelBeruf: 'What did you train for, or what was your last job? (optional)',
      labelOrt: 'Postcode or town (optional)', ortHint: 'Helps us find a school near you.',
      labelMessage: 'Short message (optional)', placeholderMessage: 'e.g. experience, wishes, questions …',
      privacyText: 'I have read the <a href="datenschutz.html" target="_blank" ' + LINK + '>privacy policy</a> and consent to the processing of my data for contact purposes.',
      summaryLabel: 'Your details:', summaryStart: 'Start:',
      stunden: { 'bis 20 Stunden': 'up to 20 hours', '20–30 Stunden': '20–30 hours', 'ab 30 Stunden': '30+ hours' },
      start: { 'sofort': 'immediately or at short notice', 'nächsten Monat': 'next month', 'flexibel': 'still open' },
      errorText: 'Your application could not be sent. Your details are still here. Please try again or <a href="#" id="applyMail" ' + LINK + '>send them by email</a>.',
      doneTitle: 'We’ve received your application!', doneText: 'Thank you, {name}! We will personally get back to you within 24 hours.',
      doneCv: 'Do you have a CV or certificate at hand? It’s not required, but you’re welcome to email it to us:'
    }
  };

  /* Zusammenfassung für uns in der E-Mail, immer auf Deutsch */
  var MAIL_DE = {
    status: {
      erfuellt: ['🟢', 'Voraussetzungen erfüllt', 'erfüllt'], teilweise: ['🟡', 'Erfüllt, aber nur eingeschränkt einsetzbar', 'eingeschränkt'],
      fehlt: ['🟠', 'Es fehlt noch etwas', 'etwas fehlt'], einzelfall: ['🔵', 'Einzelfall, mit dem Fachteam abstimmen', 'Einzelfall'],
      pruefen: ['⚪', 'Bitte von Hand prüfen', 'bitte prüfen']
    },
    fehlt: {
      kurs: 'Qualifizierungskurs', kursFertig: 'Abschluss des laufenden Qualifizierungskurses', erfahrung1: '1 Jahr Berufserfahrung', erfahrung2: '2 Jahre Berufserfahrung',
      erfahrung3: '3 Jahre Berufserfahrung', schule2: '2 Jahre pädagogische Arbeit an einer Schule', ehrenamt3: '3 Jahre Ehrenamt', fortbildung48: '48 Stunden Fortbildung (dann Einzelfall)',
      anerkennung: 'Anerkennung in Deutschland', anerkennungUnd1: 'Anerkennung in Deutschland und 1 Jahr Berufserfahrung', b2: 'Deutsch B2', b2Nachweis: 'Nachweis Deutsch B2'
    },
    einsatz: {
      ohne: 'SGB VIII und SGB IX', sgb9: 'nur SGB IX',
      koerper: 'nur SGB IX, junge Menschen mit ausschließlich körperlicher Behinderung',
      koerperMed: 'nur SGB IX, junge Menschen mit ausschließlich körperlicher Behinderung, wenn ein medizinischer Einsatz nötig ist (Ausnahmeregelung)'
    },
    weg: { a: 'Ausbildung', s: 'Studium', w: 'Weiterbildung', ausland: 'ausländischer Abschluss', offen: 'ohne Abschluss', ohne: '' }
  };

  /* ── Zustand ─────────────────────────────────────── */
  var MAIL = 'info@bh-schulbegleitung-hannover.de';
  var lang = 'de';
  var check = { weg: null, abschluss: null, a: {}, deutschFragen: false };
  var gesucht = '';                        /* Suchtext, wenn der Abschluss nicht in der Liste steht */
  var zeit = { stunden: null, start: null };
  var schritt = 'qWeg', frage = null;
  var SCHRITTE = ['qWeg', 'qListe', 'qFrage', 'qErgebnis', 'qStunden', 'qStart', 'qKontakt', 'qDone'];
  var FORTSCHRITT = { qWeg: 8, qListe: 18, qFrage: 24, qErgebnis: 58, qStunden: 68, qStart: 80, qKontakt: 92, qDone: 100 };
  var wrapper = document.querySelector('.quiz-wrapper');

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  /* Lage auf der Seite, unabhängig von laufenden Einblend-Animationen */
  function pageTop(n) { var y = 0; while (n) { y += n.offsetTop; n = n.offsetParent; } return y; }

  /* ── Schritte ────────────────────────────────────── */
  function zeige(id) {
    schritt = id;
    if (id === 'qFrage') baueFrage();
    if (id === 'qErgebnis') baueErgebnis();
    if (id === 'qKontakt') baueKontakt();
    SCHRITTE.forEach(function (s) { $(s).hidden = s !== id; });
    var p = FORTSCHRITT[id];
    if (id === 'qFrage') p += 5 * Q.fragen(check).indexOf(frage);
    $('progressBar').style.width = p + '%';
    zeigeWeiter();
    /* Neuer Schritt beginnt immer oben im Bild, sonst steht man nach einem langen Schritt im nächsten Abschnitt */
    var y = pageTop(wrapper) - 88;   /* 88px Platz für die Navigation */
    if (window.scrollY > y + 18 || window.scrollY < y - window.innerHeight * .35) window.scrollTo(0, y);
    var title = $(id).querySelector('.quiz-question');
    if (title) title.focus({ preventScroll: true });
  }

  /* „Weiter“ gibt es nur, wenn der Schritt schon beantwortet ist (nach „Zurück“) */
  function zeigeWeiter() {
    var fertig = {
      qListe: !!check.abschluss, qFrage: check.a[frage] !== undefined, qErgebnis: true,
      qStunden: !!zeit.stunden, qStart: !!zeit.start
    }[schritt];
    var b = $(schritt).querySelector('[data-next]');
    if (b) b.hidden = !fertig;
  }

  function zeigeFrage(id) { frage = id; zeige('qFrage'); }

  function weiter() {
    if (schritt === 'qListe') return zeigeFrage(Q.fragen(check)[0]);
    if (schritt === 'qFrage') {
      var liste = Q.fragen(check), naechste = liste[liste.indexOf(frage) + 1];
      return naechste ? zeigeFrage(naechste) : zeige('qErgebnis');
    }
    zeige({ qErgebnis: 'qStunden', qStunden: 'qStart', qStart: 'qKontakt' }[schritt]);
  }

  function zurueck() {
    var liste = Q.fragen(check), i = liste.indexOf(frage);
    if (schritt === 'qFrage' && i > 0) return zeigeFrage(liste[i - 1]);
    if (schritt === 'qFrage') return zeige(check.weg === 'ohne' ? 'qWeg' : 'qListe');
    if (schritt === 'qErgebnis') return zeigeFrage(liste[liste.length - 1]);
    zeige({ qListe: 'qWeg', qStunden: 'qErgebnis', qStart: 'qStunden', qKontakt: 'qStart' }[schritt]);
  }

  function markiere(btn) {
    btn.parentNode.querySelectorAll('.selected').forEach(function (o) { o.classList.remove('selected'); o.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('selected');
    btn.setAttribute('aria-pressed', 'true');
  }

  /* Antippen wählt aus und geht nach einem kurzen Moment weiter */
  var unterwegs = false;
  function waehle(btn, setzen, dann) {
    if (unterwegs) return;
    unterwegs = true;
    setzen();
    markiere(btn);
    setTimeout(function () { unterwegs = false; (dann || weiter)(); }, 260);
  }

  /* ── Abschluss-Liste mit Suche ───────────────────── */
  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss')
      .replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').replace(/[^a-z0-9 ]+/g, ' ').trim();
  }
  /* Weibliche und männliche Endungen gleich behandeln: „Erzieherin“ findet „Erzieher/in“ */
  function stamm(s) { return s.length > 6 ? s.replace(/(innen|in|en|e)$/, '') : s; }
  var FUELLWORT = /^(staatlich|staatl|anerkannte?r?|geprufte?r?|gelernte?r?|examinierte?r?|und|oder|der|die|das|als|in|im|ich|bin|fur|mit|the|of|and|a)$/;

  Q.ABSCHLUESSE.forEach(function (q) {
    var text = norm(q.n + ' ' + (q.k || '') + ' ' + q.e);
    q.worte = text.split(' ').map(stamm);
    q.suche = text.replace(/ /g, '');
  });

  function passt(q, woerter) { return woerter.every(function (w) { return q.suche.indexOf(w) >= 0; }); }
  /* Ganze Wörter vor Wortteilen: „nurse“ zeigt zuerst die Pflege, nicht „nursery assistant“ */
  function genau(q, woerter) { return woerter.every(function (w) { return q.worte.indexOf(w) >= 0; }) ? 0 : 1; }

  function auswahl() {
    return Q.ABSCHLUESSE.filter(function (q) {
      if (check.weg === 'ausland') return q.g !== 'w';
      if (check.weg === 'offen') return Q.istKat12(q.r);
      return q.g.indexOf(check.weg) >= 0;
    });
  }

  function baueListe() {
    var t = T[lang], list = $('qualList');
    var woerter = norm($('qualSearch').value).split(' ').filter(function (w) { return w && !FUELLWORT.test(w); }).map(stamm);
    var liste = auswahl(), treffer = liste.filter(function (q) { return passt(q, woerter); }), auch = [];
    function kopf(text) { list.appendChild(el('p', 'qual-section-hd', text)); }
    function eintrag(q) {
      var b = el('button', 'qual-item' + (q === check.abschluss ? ' selected' : ''));
      var text = el('span', '', q.n);
      b.type = 'button';
      b.setAttribute('aria-pressed', q === check.abschluss ? 'true' : 'false');
      if (lang === 'en') text.appendChild(el('small', '', q.e));
      b.appendChild(text);
      b.addEventListener('click', function () {
        waehle(b, function () { check.abschluss = q; gesucht = ''; });
      });
      list.appendChild(b);
    }
    function nachName(a, b) { return a.n.localeCompare(b.n, 'de'); }

    list.textContent = '';
    if (!woerter.length) {
      var oft = liste.filter(function (q) { return q.top; }), rest = liste.filter(function (q) { return !q.top; }).sort(nachName);
      kopf(t.haeufig); oft.forEach(eintrag);
      if (rest.length) { kopf(t.weitere); rest.forEach(eintrag); }
      return;
    }
    if (/^[asw]$/.test(check.weg)) auch = Q.ABSCHLUESSE.filter(function (q) { return liste.indexOf(q) < 0 && passt(q, woerter); });
    treffer.sort(function (a, b) { return genau(a, woerter) - genau(b, woerter); }).forEach(eintrag);
    if (auch.length) { kopf(t.auch); auch.forEach(eintrag); }
    if (!treffer.length && !auch.length) list.appendChild(el('p', 'qual-no-results', t.noResults));
  }

  function oeffneListe() {
    $('listeTitle').textContent = T[lang].liste[check.weg];
    baueListe();
    zeige('qListe');
    $('qualList').scrollTop = 0;
  }

  /* ── Fragen ──────────────────────────────────────── */
  function landName(code, l) {
    var name;
    try { name = new Intl.DisplayNames([l], { type: 'region' }).of(code.slice(0, 2)); } catch (e) { name = code.slice(0, 2); }
    if (/^(BY|RU)/.test(code)) name += ' (' + (code.length > 2 ? T[l].bis2022 : T[l].nach2022) + ')';
    return name;
  }

  function antwortText(id, l) {
    var v = check.a[id];
    if (v === undefined) return '';
    if (id === 'land') return landName(v, l);
    var o = T[l].frage[id][2][v];
    return o === 1 ? T[l][v] : o;
  }

  function baueFrage() {
    var t = T[lang], f = t.frage[frage], box = $('frageOptionen');
    $('frageTitle').textContent = f[0];
    $('frageSub').textContent = f[1];
    $('frageSub').hidden = !f[1];
    box.textContent = '';
    if (frage === 'land') {
      var sel = el('select', 'check-select'), leer = el('option', '', t.landWaehlen);
      sel.setAttribute('aria-label', f[0]);
      leer.value = '';
      sel.appendChild(leer);
      Q.HOCHSCHULRAUM.concat(Q.WEITERE_LAENDER).map(function (c) { return [c, landName(c, lang)]; })
        .sort(function (a, b) { return a[1].localeCompare(b[1], lang); })
        .forEach(function (l) { var o = el('option', '', l[1]); o.value = l[0]; sel.appendChild(o); });
      sel.value = check.a.land || '';
      sel.addEventListener('change', function () { check.a.land = sel.value || undefined; zeigeWeiter(); });
      box.appendChild(sel);
      return;
    }
    Object.keys(f[2]).forEach(function (v) {
      var gewaehlt = check.a[frage] === v;
      var b = el('button', 'quiz-option' + (gewaehlt ? ' selected' : ''), f[2][v] === 1 ? t[v] : f[2][v]);
      b.type = 'button';
      b.setAttribute('data-antwort', v);
      b.setAttribute('aria-pressed', gewaehlt ? 'true' : 'false');
      b.addEventListener('click', function () { waehle(b, function () { check.a[frage] = v; }); });
      box.appendChild(b);
    });
  }

  /* ── Ergebnis ────────────────────────────────────── */
  var SYMBOL = {
    ok: '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    fehlt: '<svg viewBox="0 0 24 24"><path d="M12 6v8M12 18h.01"/></svg>',
    person: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6"/><path d="M15.5 15.5L20 20"/></svg>'
  };

  function abschlussName(l) { return check.abschluss ? check.abschluss.n : check.weg === 'ohne' ? T[l].ohneWeg : T[l].ohneAbschluss; }

  function kasten(titel) {
    var b = el('div', 'check-box');
    b.appendChild(el('strong', '', titel));
    return b;
  }

  function baueErgebnis() {
    var t = T[lang], e = Q.pruefen(check), box = $('ergebnis'), head = el('div', 'check-head'), icon = el('span', 'check-icon');
    var gut = e.status === 'erfuellt' || e.status === 'teilweise';
    box.className = 'check-result is-' + e.status;
    box.textContent = '';

    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = gut ? SYMBOL.ok : e.status === 'fehlt' ? SYMBOL.fehlt : SYMBOL.person;
    var titel = el('p', 'quiz-question', e.status === 'fehlt' && e.fehlt.length > 1 ? t.titel.fehltMehr : t.titel[e.status]);
    titel.tabIndex = -1;
    head.appendChild(icon);
    head.appendChild(titel);
    box.appendChild(head);

    var durch = check.weg === 'offen' && t.durch[e.durch + 'Offen'] ? e.durch + 'Offen' : e.durch;
    box.appendChild(el('p', 'check-text', gut ? t.durch[durch] : e.status === 'fehlt' ? t.fehltText : t[e.status]));

    if (e.grenze) {
      var g = kasten(t.grenzeTitel);
      g.appendChild(document.createTextNode(t.grenze[e.grenze]));
      box.appendChild(g);
    }
    if (e.fehlt.length) {
      var f = kasten(t.fehltTitel), ul = el('ul');
      e.fehlt.forEach(function (wahl, n) {
        var li = el('li');
        if (n) li.appendChild(el('span', 'check-und', t.und));
        wahl.forEach(function (k, i) {
          if (i) li.appendChild(el('span', 'check-oder', t.oder));
          li.appendChild(document.createTextNode(t.fehlt[k]));
        });
        ul.appendChild(li);
      });
      f.appendChild(ul);
      box.appendChild(f);
      if (e.hinweis) box.appendChild(el('p', 'check-hinweis', t.hinweis[e.hinweis]));
    }

    var dl = el('dl', 'check-facts');
    [['abschluss', abschlussName(lang)]].concat(Q.fragen(check).map(function (id) { return [id, antwortText(id, lang)]; })).forEach(function (z) {
      var d = el('div');
      d.appendChild(el('dt', '', t.fakt[z[0]]));
      d.appendChild(el('dd', '', z[1]));
      dl.appendChild(d);
    });
    box.appendChild(dl);

    if (e.nachweise.length) box.appendChild(el('p', 'check-small', t.nachweisTitel + ' ' + e.nachweise.map(function (k) { return t.nachweis[k]; }).join('; ') + '.'));
    var basis = el('p', 'check-small');
    basis.innerHTML = t.grundlage.replace('{stand}', Q.STAND);
    box.appendChild(basis);
  }

  /* ── Zusammenfassung und Versand ─────────────────── */
  function baueKontakt() {
    var t = T[lang], box = $('quizSummary');
    box.textContent = '📋 ';
    box.appendChild(el('strong', '', t.summaryLabel));
    box.appendChild(document.createTextNode(' ' + [
      abschlussName(lang), antwortText('erfahrung', lang) && t.fakt.erfahrung + ': ' + antwortText('erfahrung', lang),
      t.stunden[zeit.stunden] || zeit.stunden, t.summaryStart + ' ' + (t.start[zeit.start] || zeit.start)
    ].filter(Boolean).join(' · ')));

    var frei = !check.abschluss;
    $('berufFeld').hidden = !frei;
    $('f_beruf').disabled = !frei;
    if (frei && gesucht && !$('f_beruf').value) $('f_beruf').value = gesucht;
    baueMail();
  }

  /* Reihenfolge in der E-Mail: Ergebnis, Kontaktdaten, Einzelheiten. Das Ergebnis steht auch im Betreff,
     damit wir Bewerbungen schon im Postfach sortieren können. */
  function baueMail() {
    var d = T.de, e = Q.pruefen(check), s = MAIL_DE.status[e.status], q = check.abschluss;
    var name = $('f_name').value.trim(), weg = MAIL_DE.weg[check.weg];
    if (/^[asw]$/.test(check.weg) && q && q.g.indexOf(check.weg) < 0) weg = MAIL_DE.weg[q.g.charAt(0)];
    var zeilen = [
      ['Ergebnis', s[0] + ' ' + s[1] + (e.kat ? ', Kategorie ' + e.kat : '')],
      ['Fehlt noch', e.fehlt.map(function (w) { return w.map(function (k) { return MAIL_DE.fehlt[k]; }).join(' oder '); }).join(' UND ')],
      ['Einsetzbar für', e.status === 'erfuellt' || e.status === 'teilweise' ? MAIL_DE.einsatz[e.grenze || 'ohne'] : '']
    ], details = [
      ['Abschluss', q ? q.n + (weg ? ', ' + weg : '') : abschlussName('de')]
    ];
    Q.fragen(check).forEach(function (id) { details.push([d.fakt[id], antwortText(id, 'de')]); });
    details.push(
      ['Arbeitszeit', zeit.stunden], ['Start', zeit.start],
      ['Nachweise anfordern', e.nachweise.map(function (k) { return d.nachweis[k]; }).join('; ')],
      ['Regel laut Matrix', Q.REGEL_DE[e.regel] + ' (Stand ' + Q.STAND + ')'],
      ['Hinweis', 'Einschätzung nach eigenen Angaben, noch nicht geprüft.' + (lang === 'en' ? ' Die Person hat das englische Formular genutzt.' : '')]
    );
    [['applyData', zeilen], ['applyDetails', details]].forEach(function (teil) {
      var box = $(teil[0]);
      box.textContent = '';
      teil[1].forEach(function (z) {
        if (!z[1]) return;
        var i = el('input');
        i.type = 'hidden';
        i.name = z[0];
        i.value = z[1];
        box.appendChild(i);
      });
    });
    var kurz = q ? q.n.replace(/ \(.*\)$/, '') : $('f_beruf').value.trim() || abschlussName('de');
    $('f_subject').value = s[0] + ' Bewerbung, ' + s[2] + ': ' + (name ? name + ', ' : '') + kurz;
  }

  function pruefeKontakt() {
    var ok = $('f_phone').value.trim() || $('f_email').value.trim();
    $('f_phone').setCustomValidity(ok ? '' : T[lang].reachError);
  }
  ['f_phone', 'f_email'].forEach(function (id) { $(id).addEventListener('input', pruefeKontakt); });

  function mailLink() {
    var zeilen = [];
    new FormData(form).forEach(function (v, k) { if (v && k.charAt(0) !== '_' && k !== 'Datenschutz') zeilen.push(k + ': ' + v); });
    return 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Bewerbung als Schulbegleitung') + '&body=' + encodeURIComponent(zeilen.join('\n'));
  }

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var btn = $('applySubmit'), err = $('applyError');
    baueMail();
    btn.disabled = true;
    btn.textContent = T[lang].sending;
    err.hidden = true;
    window.sendForm(form).then(function () {
      $('doneText').textContent = T[lang].doneText.replace('{name}', $('f_name').value.trim());
      zeige('qDone');
      form.reset();
    }, function () {
      err.innerHTML = T[lang].errorText;
      $('applyMail').href = mailLink();
      err.hidden = false;
      btn.disabled = false;
      btn.textContent = T[lang].btnSubmit;
    });
  });

  /* ── Sprache ─────────────────────────────────────── */
  function setLang(l) {
    lang = l;
    var t = T[l];
    /* Wer das englische Formular nutzt, wird nach den Deutschkenntnissen gefragt */
    if (schritt === 'qWeg' || schritt === 'qListe') check.deutschFragen = l === 'en';
    wrapper.lang = l;
    ['de', 'en'].forEach(function (x) {
      var b = $('lang-' + x);
      b.classList.toggle('active', x === l);
      b.setAttribute('aria-pressed', x === l ? 'true' : 'false');
    });
    wrapper.querySelectorAll('[data-i18n]').forEach(function (n) { n.innerHTML = t[n.getAttribute('data-i18n')]; });
    wrapper.querySelectorAll('[data-i18n-placeholder]').forEach(function (n) { n.placeholder = t[n.getAttribute('data-i18n-placeholder')]; });
    $('qualSearch').setAttribute('aria-label', t.searchLabel);
    if (check.weg && check.weg !== 'ohne') { $('listeTitle').textContent = t.liste[check.weg]; baueListe(); }
    if (schritt === 'qFrage') baueFrage();
    if (schritt === 'qErgebnis') baueErgebnis();
    if (schritt === 'qKontakt') baueKontakt();
    $('applyError').hidden = true;
    pruefeKontakt();
  }

  /* ── Bedienung ───────────────────────────────────── */
  wrapper.querySelectorAll('[data-weg]').forEach(function (b) {
    b.addEventListener('click', function () {
      var weg = b.getAttribute('data-weg');
      waehle(b, function () {
        if (weg === check.weg) return;
        check.weg = weg; check.abschluss = null; check.a = {}; gesucht = '';
        $('qualSearch').value = '';
      }, function () { if (weg === 'ohne') zeigeFrage(Q.fragen(check)[0]); else oeffneListe(); });
    });
  });
  wrapper.querySelectorAll('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      waehle(b, function () { zeit[b.getAttribute('data-pick')] = b.getAttribute('data-value'); });
    });
  });
  wrapper.querySelectorAll('[data-next]').forEach(function (b) { b.addEventListener('click', weiter); });
  wrapper.querySelectorAll('[data-back]').forEach(function (b) { b.addEventListener('click', zurueck); });
  $('qualNone').addEventListener('click', function () {
    check.abschluss = null;
    gesucht = $('qualSearch').value.trim();
    weiter();
  });
  $('qualSearch').addEventListener('input', baueListe);
  $('qualSearch').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); this.blur(); } });
  $('lang-de').addEventListener('click', function () { setLang('de'); });
  $('lang-en').addEventListener('click', function () { setLang('en'); });

  setLang('de');
})();

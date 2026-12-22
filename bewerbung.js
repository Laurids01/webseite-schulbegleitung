/* B & H – Schulbegleitung Hannover · Schnellbewerbung (jobs.html)
   Ablauf: Qualifikationsart → Abschluss → Stunden → Start → Kontaktdaten → Bestätigung */
(function () {
  'use strict';

  var $ = function (id) { return document.getElementById(id); };
  var form = $('applyForm');
  if (!form) return;

  /* ── Voraussetzungen und Hinweise ────────────────────
     Quelle: Fachkraftmatrix Schulassistenz, Region Hannover und
     Landeshauptstadt Hannover, Stand 18.06.2026. */
  var REQ = {
    b2: {
      de: 'Deutschkenntnisse auf B2-Niveau.',
      en: 'German language skills at B2 level.'
    },
    jahr1: {
      de: 'insgesamt 1 Jahr Berufserfahrung mit Familien, Kindern und Jugendlichen (mindestens 50 % einer Vollzeitstelle).',
      en: 'a total of 1 year of professional experience with families, children and young people (at least 50% of a full-time position).'
    },
    b2jahr1: {
      de: 'Deutschkenntnisse auf B2-Niveau UND insgesamt 1 Jahr Berufserfahrung mit Familien, Kindern und Jugendlichen (mindestens 50 % einer Vollzeitstelle).',
      en: 'German language skills at B2 level AND a total of 1 year of professional experience with families, children and young people (at least 50% of a full-time position).'
    },
    kurs: {
      de: 'Qualifizierungskurs Schulassistenz/Inklusionsfachkraft.',
      en: 'qualification course for school assistance / inclusion specialist.'
    },
    kursOder2: {
      de: 'Qualifizierungskurs Schulassistenz/Inklusionsfachkraft ODER insgesamt 2 Jahre Berufserfahrung mit Familien, Kindern und Jugendlichen (mindestens 50 % einer Vollzeitstelle).',
      en: 'qualification course for school assistance / inclusion specialist OR a total of 2 years of professional experience with families, children and young people (at least 50% of a full-time position).'
    },
    kursOder2Schule: {
      de: 'Qualifizierungskurs Schulassistenz/Inklusionsfachkraft ODER insgesamt 2 Jahre Berufserfahrung in einem pädagogischen Arbeitsbereich in einer Schule (mindestens 50 % einer Vollzeitstelle).',
      en: 'qualification course for school assistance / inclusion specialist OR a total of 2 years of professional experience in an educational role at a school (at least 50% of a full-time position).'
    },
    weiterbildung: {
      de: 'Qualifizierungskurs Schulassistenz/Inklusionsfachkraft ODER 2 Jahre in einem pädagogischen Arbeitsbereich in einer Schule ODER 3 Jahre Berufserfahrung mit Familien, Kindern und Jugendlichen (jeweils mindestens 50 % einer Vollzeitstelle).',
      en: 'qualification course for school assistance / inclusion specialist OR 2 years in an educational role at a school OR 3 years of professional experience with families, children and young people (each at least 50% of a full-time position).'
    },
    kursUnd1: {
      de: 'Qualifizierungskurs Schulassistenz/Inklusionsfachkraft UND 1 Jahr Berufserfahrung mit Familien, Kindern und Jugendlichen (mindestens 50 % einer Vollzeitstelle).',
      en: 'qualification course for school assistance / inclusion specialist AND 1 year of professional experience with families, children and young people (at least 50% of a full-time position).'
    },
    erfahrung: {
      de: 'mindestens 6 Tage (48 Std.) passende Fort- oder Weiterbildungen UND mindestens 3 Jahre Berufserfahrung in der Schulassistenz (mindestens 50 % einer Vollzeitstelle), immer in Abstimmung mit den Fachteams.',
      en: 'at least 6 days (48 hrs) of relevant further training AND at least 3 years of professional experience in school assistance (at least 50% of a full-time position), always in consultation with the specialist teams.'
    }
  };
  var INFO = {
    sgb9: { de: 'Anerkannt im Rahmen SGB IX.', en: 'Recognised under SGB IX.' },
    koerper: {
      de: 'Nur im Rahmen SGB IX bei ausschließlich körperlicher Behinderung.',
      en: 'Only under SGB IX for exclusively physical disability.'
    },
    semester3: { de: 'Qualifiziert ab dem 3. Semester.', en: 'Qualified from the 3rd semester onwards.' }
  };

  /* n: Name, c: Kategorie, req/info: Schlüssel von oben, k: weitere Suchwörter */
  var QUALS = {
    hochschule: [
      { n: 'Soziale Arbeit / Sozialpädagogik', c: 1, k: 'sozialarbeiter' },
      { n: 'Heilpädagogik', c: 1 },
      { n: 'Sonderpädagogik', c: 1, k: 'förderschullehrer' },
      { n: 'Kindheitspädagogik', c: 1 },
      { n: 'Kindheitswissenschaften', c: 1 },
      { n: 'Frühkindliche inklusive Bildung (BiB)', c: 1 },
      { n: 'Pädagogik', c: 1 },
      { n: 'Rehabilitationspädagogik', c: 1 },
      { n: 'Sozial- und Organisationspädagogik', c: 1 },
      { n: 'Psychologie (Diplom / Master)', c: 1, k: 'psychologe' },
      { n: 'Psychologie Bachelor mit pädagogischem Schwerpunkt', c: 1, k: 'psychologe' },
      { n: 'Erziehungs- und/oder Bildungswissenschaften', c: 1, k: 'erziehungswissenschaften' },
      { n: 'Lehramt (2. Staatsexamen oder Masterabschluss)', c: 1, k: 'lehrer lehrkraft' },
      { n: 'Lehramt (Bachelorabschluss oder 1. Staatsexamen)', c: 1, k: 'lehrer lehrkraft' },
      { n: 'Grundschulpädagogik', c: 1, k: 'grundschullehrer' },
      { n: 'Psychologie Bachelor ohne pädagogischen Schwerpunkt', c: 1, k: 'psychologe' },
      { n: 'Gleichwertiger ausländischer Hochschulabschluss (Kategorie 1)', c: 1, req: 'b2', k: 'ausland foreign abroad' },
      { n: 'Waldorfpädagogik', c: 2, req: 'jahr1' },
      { n: 'Sprach- und Informationswiss. mit Lehramtsoption', c: 2, req: 'jahr1' },
      { n: 'Kulturpädagogik', c: 2, req: 'jahr1' },
      { n: 'Religions- und Gemeindepädagogik', c: 2, req: 'jahr1', k: 'theologie' },
      { n: 'Musiktherapie', c: 2, req: 'jahr1' },
      { n: 'Gleichwertiger ausländischer Hochschulabschluss (Kategorie 2)', c: 2, req: 'b2jahr1', k: 'ausland foreign abroad' },
      { n: 'Logopädie', c: 3, req: 'kursOder2' },
      { n: 'Staatliche/r Atem-, Sprech- und Stimmlehrer/in', c: 3, req: 'kursOder2' },
      { n: 'Sozialwissenschaften', c: 3, req: 'kursOder2', k: 'soziologie' },
      { n: 'Kunsttherapie', c: 3, req: 'kursOder2' },
      { n: 'Kunstpädagogik', c: 3, req: 'kursOder2' },
      { n: 'Gesundheitspsychologie', c: 3, req: 'kursOder2' },
      { n: 'Gesundheitsbildung und -pädagogik', c: 3, req: 'kursOder2' },
      { n: 'Medizinpädagogik', c: 3, req: 'kursOder2' },
      { n: 'Spiel- und Medienpädagogik', c: 3, req: 'kursOder2' },
      { n: 'Wirtschaftspädagogik', c: 3, req: 'kursOder2' },
      { n: 'Elementare Musikpädagogik', c: 3, req: 'kursOder2' },
      { n: 'Musikerziehung', c: 3, req: 'kursOder2' },
      { n: 'Theaterpädagogik', c: 3, req: 'kursOder2' },
      { n: 'Pflegepädagogik', c: 3, req: 'kursOder2' },
      { n: 'Berufspädagogik im Gesundheitswesen', c: 3, req: 'kursOder2' },
      { n: 'Rehabilitation (Hochschulstudium)', c: 3, req: 'kursOder2' },
      { n: 'Gesundheits- und Pflegepädagogik', c: 3, req: 'kursOder2' },
      { n: 'Gemeindepädagogik und Diakonie', c: 3, req: 'kursOder2' },
      { n: 'Freizeitpädagogik', c: 3, req: 'kursOder2' },
      { n: 'Sport- und Bewegungspädagogik', c: 3, req: 'kursOder2', k: 'sportwissenschaft' },
      { n: 'Heilpraktiker/in der Psychotherapie (staatl. anerkannt)', c: 3, req: 'kursOder2' },
      { n: 'Ausländischer Hochschulabschluss (Kat. 1+2, Nicht-EHEA-Land)', c: 3, req: 'kursOder2Schule', k: 'ausland foreign abroad' },
      { n: 'Studium Kat. 1+2 ohne Abschluss – mit Leistungsnachweisen (mind. 6 Semester / 3 Jahre)', c: 3, req: 'kursOder2', k: 'abgebrochen' }
    ],
    ausbildung: [
      { n: 'Erzieher/in', c: 1 },
      { n: 'Abschluss „Jugend- und Heimerziehung“', c: 1 },
      { n: 'Heilerziehungspfleger/in', c: 1, k: 'hep' },
      { n: 'Heilpädagog/in', c: 1 },
      { n: 'Ergotherapeut/in', c: 1, k: 'ergotherapie' },
      { n: 'Gesundheits- und Kinderkrankenpfleger/in', c: 1, info: 'sgb9', k: 'kinderkrankenschwester' },
      { n: 'Gleichwertige ausländische Berufsausbildung (Kategorie 1)', c: 1, req: 'b2', k: 'ausland foreign abroad' },
      { n: 'Sozialassistenz / Heilerziehungspflegeassistenz / sozialpädagogische Assistenz / Erzieherassistenz', c: 2, req: 'jahr1', k: 'sozialassistent sozialpädagogischer assistent spa' },
      { n: 'Kinderpfleger/in', c: 2, req: 'jahr1' },
      { n: 'Waldorfpädagogik (Ausbildung)', c: 2, req: 'jahr1' },
      { n: 'Gleichwertige ausländische Berufsausbildung (Kategorie 2)', c: 2, req: 'b2jahr1', k: 'ausland foreign abroad' },
      { n: 'Gesundheits- und Krankenpflege', c: 2, req: 'jahr1', info: 'koerper', k: 'krankenschwester krankenpfleger' },
      { n: 'Altenpflege', c: 2, req: 'jahr1', info: 'koerper' },
      { n: 'Pflegefachmann/-frau', c: 2, req: 'jahr1', info: 'koerper', k: 'pflegefachfrau pflegefachkraft' },
      { n: 'Physiotherapeut/in', c: 2, req: 'jahr1', info: 'koerper', k: 'physiotherapie' },
      { n: 'Medizinische/r Fachangestellte/r (MFA)', c: 2, req: 'jahr1', info: 'koerper', k: 'arzthelfer' },
      { n: 'Gesundheits- und Krankenpflege', c: 3, req: 'kursOder2', k: 'krankenschwester krankenpfleger' },
      { n: 'Kinderkrankenpflege', c: 3, req: 'kursOder2', k: 'kinderkrankenschwester' },
      { n: 'Altenpflege', c: 3, req: 'kursOder2' },
      { n: 'Pflegefachmann/-frau', c: 3, req: 'kursOder2', k: 'pflegefachfrau pflegefachkraft' },
      { n: 'Physiotherapeut/in', c: 3, req: 'kursOder2', k: 'physiotherapie' },
      { n: 'Medizinische/r Fachangestellte/r (MFA)', c: 3, req: 'kursOder2', k: 'arzthelfer' },
      { n: 'Pflegehelfer/in', c: 3, req: 'kursUnd1' },
      { n: 'Kinderpflegehelfer/in', c: 3, req: 'kursUnd1' },
      { n: 'Staatl. anerkannte Fachkraft für Pflegeassistenz', c: 3, req: 'kursUnd1', k: 'pflegeassistent' },
      { n: 'Ausländische Berufsausbildung (Kat. 1+2, Nicht-EHEA-Land)', c: 3, req: 'kursOder2Schule', k: 'ausland foreign abroad' },
      { n: 'Ausbildung Kat. 1+2 ohne Abschluss – mit Leistungsnachweisen (mind. 6 Semester / 3 Jahre)', c: 3, req: 'kursOder2', k: 'abgebrochen' }
    ],
    weiterbildung: [
      { n: 'Qualifizierungskurs Schulassistenz/Inklusionsfachkraft nach Standard der Region Hannover (mind. 1.100 Std.)', c: 3, req: 'jahr1' },
      { n: 'Kindertagespflegeperson', c: 3, req: 'weiterbildung', k: 'tagesmutter tagesvater' },
      { n: 'Sozialpäd. Vollzeitpflegeperson (§ 33 SGB VIII)', c: 3, req: 'weiterbildung', k: 'pflegeeltern' },
      { n: 'Pädagogische Mitarbeiter/in (3–6 Monate Fortbildung)', c: 3, req: 'weiterbildung' },
      { n: 'Reha-pädagogische Weiterbildung', c: 3, req: 'weiterbildung' },
      { n: 'Kurs Inklusionsfachkraft / Schulassistenz (mind. 6 Monate)', c: 3, req: 'weiterbildung', k: 'schulbegleitung schulbegleiter' },
      { n: 'Weiterbildung Kita Assistenz (6 Monate)', c: 3, req: 'weiterbildung' },
      { n: 'Kontaktstudium: Pädagogische Kompetenz in der Migrationsgesellschaft (9-monatige Weiterbildung Oldenburg)', c: 3, req: 'weiterbildung' }
    ],
    studium: [
      'Soziale Arbeit / Sozialpädagogik', 'Heilpädagogik', 'Sonderpädagogik', 'Kindheitspädagogik',
      'Kindheitswissenschaften', 'Frühkindliche inklusive Bildung (BiB)', 'Pädagogik', 'Rehabilitationspädagogik',
      'Sozial- und Organisationspädagogik', 'Psychologie (Diplom / Master)',
      'Psychologie Bachelor mit pädagogischem Schwerpunkt', 'Psychologie Bachelor ohne pädagogischen Schwerpunkt',
      'Erziehungs- und/oder Bildungswissenschaften', 'Lehramt (2. Staatsexamen oder Masterabschluss)',
      'Lehramt (Bachelorabschluss oder 1. Staatsexamen)', 'Grundschulpädagogik'
    ].map(function (n) { return { n: n, c: 1, info: 'semester3' }; }),
    erfahrung: [
      { n: 'Berufserfahrung ohne Ausbildung (mind. 3 Jahre Schulassistenz)', c: 4, req: 'erfahrung' },
      { n: 'Ehrenamtliche Tätigkeit (mind. 3 Jahre, ohne formale Ausbildung)', c: 3, req: 'kurs' }
    ]
  };

  /* Steht so in der E-Mail an uns, deshalb immer auf Deutsch */
  var GROUP_DE = {
    hochschule: 'Hochschulabschluss', ausbildung: 'Berufsausbildung', weiterbildung: 'Weiterbildung',
    studium: 'Laufendes Studium', erfahrung: 'Berufserfahrung'
  };
  var CAT_DE = {
    1: 'Kategorie 1 – direkt qualifiziert', 2: 'Kategorie 2 – mit Berufserfahrung qualifiziert',
    3: 'Kategorie 3 – Kurs oder Berufserfahrung nötig', 4: 'Kategorie 4 – Einzelfall'
  };

  /* ── Übersetzungen ───────────────────────────────── */
  var PRIVACY = 'style="color:var(--teal-dark);text-decoration:underline;"';
  var T = {
    de: {
      step1label: 'Schritt 1 von 3', step2label: 'Schritt 2 von 3', step3label: 'Schritt 3 von 3', step4label: 'Fast geschafft!',
      phaseATitle: 'Was bringen Sie mit?',
      phaseASubtitle: 'Tippen Sie auf das, was am besten passt. Viele wissen nicht, dass sie bereits qualifiziert sind.',
      grpHochschule: 'Hochschulabschluss (Bachelor, Master oder Diplom)',
      grpAusbildung: 'Berufsausbildung (staatlich anerkannt)',
      grpWeiterbildung: 'Weiterbildung oder Kurs',
      grpStudium: 'Ich studiere noch (ab 3. Semester)',
      grpErfahrung: 'Nur Berufserfahrung (keine formale Ausbildung)',
      btnWeiter: 'Weiter →', btnZurueck: '← Zurück', btnSubmit: 'Jetzt bewerben ✓', sending: 'Wird gesendet …',
      phaseBSubtitle: 'Tippen Sie auf Ihren Abschluss, dann sehen Sie sofort, ob er anerkannt wird.',
      searchPlaceholder: 'Suchen, z. B. Erzieherin', searchLabel: 'Abschluss suchen',
      noResults: 'Nichts gefunden. Das macht nichts, gehen Sie einfach unten weiter.',
      noneBtn: 'Nicht dabei oder unsicher? Trotzdem weiter →',
      gt: {
        hochschule: 'Welchen Hochschulabschluss haben Sie?', ausbildung: 'Welche Berufsausbildung haben Sie?',
        weiterbildung: 'Welche Weiterbildung haben Sie?', studium: 'In welchem Studiengang studieren Sie?',
        erfahrung: 'Was trifft auf Sie zu?'
      },
      cat: {
        1: '✅ Direkt qualifiziert', 2: '✅ Qualifiziert mit 1 Jahr Berufserfahrung',
        3: '⚡ Qualifizierbar mit Kurs oder Berufserfahrung', 4: 'ℹ️ Einzelfallentscheidung'
      },
      res: {
        1: ['✅ Sie sind direkt qualifiziert!', 'Ihr Abschluss wird ohne weitere Voraussetzungen anerkannt. Wir freuen uns auf Ihre Bewerbung!', ''],
        2: ['✅ Mit etwas Erfahrung sind Sie qualifiziert!', 'Sie brauchen dafür: ', 'Noch keine Erfahrung? Dann geht es auch über einen Qualifizierungskurs. Bewerben Sie sich gern trotzdem.'],
        3: ['⚡ Sie können sich qualifizieren', 'Zusätzlich erforderlich: ', 'Bewerben Sie sich gern trotzdem, wir prüfen Ihre Situation persönlich.'],
        4: ['ℹ️ Das prüfen wir im Einzelfall', 'Voraussetzungen: ', 'Bitte bewerben Sie sich, wir prüfen Ihre Qualifikation individuell.']
      },
      needPrefix: 'Voraussetzung: ',
      noInternship: 'Praktika, FSJ, BFD und Au-pair zählen nicht als Berufserfahrung.',
      step2title: 'Wie viele Stunden pro Woche wären Sie verfügbar?',
      step2opt1: 'Bis zu 20 Stunden – Teilzeit', step2opt2: '20–30 Stunden – flexible Teilzeit',
      step2opt3: '30+ Stunden – Vollzeit oder nahezu Vollzeit',
      step3title: 'Wann könnten Sie frühestens beginnen?',
      step3opt1: 'Ab sofort oder kurzfristig', step3opt2: 'Im nächsten Monat', step3opt3: 'Noch offen – gerne besprechen',
      step4title: 'Wie erreichen wir Sie? Wir melden uns innerhalb von 24 Stunden.',
      labelName: 'Ihr Name *', labelPhone: 'Telefon', labelEmail: 'E-Mail-Adresse',
      reachHint: 'Telefon oder E-Mail genügt. Gern auch beides.',
      reachError: 'Bitte geben Sie eine Telefonnummer oder eine E-Mail-Adresse an.',
      labelMessage: 'Kurze Nachricht (optional)', placeholderMessage: 'z. B. Ihr Abschluss, Erfahrungen, Fragen …',
      privacyText: 'Ich habe die <a href="datenschutz.html" target="_blank" ' + PRIVACY + '>Datenschutzerklärung</a> gelesen und stimme der Verarbeitung meiner Daten zur Kontaktaufnahme zu.',
      summaryLabel: 'Ihre Angaben:', summaryStart: 'Start:', summaryNone: 'Abschluss besprechen wir gemeinsam',
      hours: {}, start: {},
      errorText: 'Die Bewerbung konnte leider nicht gesendet werden. Ihre Angaben sind noch da. Bitte versuchen Sie es erneut oder <a href="#" id="applyMail" ' + PRIVACY + '>senden Sie sie per E-Mail</a>.',
      doneTitle: 'Ihre Bewerbung ist da!',
      doneText: 'Vielen Dank, {name}! Wir melden uns innerhalb von 24 Stunden persönlich bei Ihnen.',
      doneCv: 'Lebenslauf oder Zeugnis schon zur Hand? Das ist kein Muss, aber Sie können es uns gern per E-Mail schicken:'
    },
    en: {
      step1label: 'Step 1 of 3', step2label: 'Step 2 of 3', step3label: 'Step 3 of 3', step4label: 'Almost done!',
      phaseATitle: 'What do you bring?',
      phaseASubtitle: 'Tap what fits best. Many people don’t know they already qualify.',
      grpHochschule: 'University degree (Bachelor’s, Master’s or Diploma)',
      grpAusbildung: 'Vocational training (state-recognised)',
      grpWeiterbildung: 'Further education or course',
      grpStudium: 'I’m still studying (from 3rd semester onwards)',
      grpErfahrung: 'Work experience only (no formal qualification)',
      btnWeiter: 'Next →', btnZurueck: '← Back', btnSubmit: 'Apply now ✓', sending: 'Sending …',
      phaseBSubtitle: 'Tap your qualification to see right away whether it is recognised. The names are official German titles.',
      searchPlaceholder: 'Search, e.g. Erzieher', searchLabel: 'Search qualification',
      noResults: 'Nothing found. That’s fine, just continue below.',
      noneBtn: 'Not listed or not sure? Continue anyway →',
      gt: {
        hochschule: 'Which university degree do you have?', ausbildung: 'Which vocational training do you have?',
        weiterbildung: 'Which further education do you have?', studium: 'Which degree programme are you studying?',
        erfahrung: 'Which applies to you?'
      },
      cat: {
        1: '✅ Directly qualified', 2: '✅ Qualified with 1 year of experience',
        3: '⚡ Can qualify with a course or experience', 4: 'ℹ️ Individual decision'
      },
      res: {
        1: ['✅ You are directly qualified!', 'Your qualification is recognised without any further requirements. We look forward to your application!', ''],
        2: ['✅ With some experience you are qualified!', 'You need: ', 'No experience yet? A qualification course is another way in. Please apply anyway.'],
        3: ['⚡ You can become qualified', 'Additionally required: ', 'Please apply anyway, we will look at your situation personally.'],
        4: ['ℹ️ We check this individually', 'Requirements: ', 'Please apply, we will assess your qualification individually.']
      },
      needPrefix: 'Requirement: ',
      noInternship: 'Internships, voluntary service years (FSJ, BFD) and au pair work do not count as professional experience.',
      step2title: 'How many hours per week would you be available?',
      step2opt1: 'Up to 20 hours – part-time', step2opt2: '20–30 hours – flexible part-time',
      step2opt3: '30+ hours – full-time or near full-time',
      step3title: 'When could you start at the earliest?',
      step3opt1: 'Immediately or at short notice', step3opt2: 'Next month', step3opt3: 'Still open – happy to discuss',
      step4title: 'How can we reach you? We’ll get back to you within 24 hours.',
      labelName: 'Your name *', labelPhone: 'Phone', labelEmail: 'Email address',
      reachHint: 'Phone or email is enough. Both is fine too.',
      reachError: 'Please enter a phone number or an email address.',
      labelMessage: 'Short message (optional)', placeholderMessage: 'e.g. your degree, experience, questions …',
      privacyText: 'I have read the <a href="datenschutz.html" target="_blank" ' + PRIVACY + '>privacy policy</a> and consent to the processing of my data for contact purposes.',
      summaryLabel: 'Your details:', summaryStart: 'Start:', summaryNone: 'we’ll discuss your qualification together',
      hours: { 'bis 20 Stunden': 'up to 20 hours', '20–30 Stunden': '20–30 hours', 'ab 30 Stunden': '30+ hours' },
      start: { 'sofort': 'immediately or at short notice', 'nächsten Monat': 'next month', 'flexibel': 'still open' },
      errorText: 'Your application could not be sent. Your details are still here. Please try again or <a href="#" id="applyMail" ' + PRIVACY + '>send them by email</a>.',
      doneTitle: 'We’ve received your application!',
      doneText: 'Thank you, {name}! We will personally get back to you within 24 hours.',
      doneCv: 'Do you have a CV or certificate at hand? It’s not required, but you’re welcome to email it to us:'
    }
  };

  /* ── Zustand ─────────────────────────────────────── */
  var MAIL = 'info@bh-schulbegleitung-hannover.de';
  var lang = 'de';
  var group = null, qual = null, noneText = null;   /* noneText: Abschluss steht nicht in der Liste */
  var answers = { hours: null, start: null };
  var ORDER = ['qualPhaseA', 'qualPhaseB', 'qStep2', 'qStep3', 'qStep4', 'qDone'];
  var PROGRESS = [15, 35, 55, 75, 92, 100];
  var current = 'qualPhaseA';
  var wrapper = document.querySelector('.quiz-wrapper');

  /* Lage auf der Seite, unabhängig von laufenden Einblend-Animationen */
  function pageTop(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }

  /* ── Schritte ────────────────────────────────────── */
  function go(id) {
    current = id;
    ORDER.forEach(function (s) { $(s).hidden = s !== id; });
    $('progressBar').style.width = PROGRESS[ORDER.indexOf(id)] + '%';
    updateNext();
    if (id === 'qStep4') buildSummary();
    /* Neuer Schritt beginnt immer oben im Bild, sonst steht man nach einem langen Schritt im nächsten Abschnitt */
    var y = pageTop(wrapper) - 88;   /* 88px Platz für die Navigation */
    if (window.scrollY > y + 18 || window.scrollY < y - window.innerHeight * .35) window.scrollTo(0, y);
    var title = $(id).querySelector('.quiz-question');
    if (title) title.focus({ preventScroll: true });
  }

  function updateNext() {
    $('nextQual').hidden = !qual;
    $('nextHours').hidden = !answers.hours;
    $('nextStart').hidden = !answers.start;
  }

  function markSelected(btn) {
    btn.parentNode.querySelectorAll('.selected').forEach(function (o) { o.classList.remove('selected'); o.setAttribute('aria-pressed', 'false'); });
    btn.classList.add('selected');
    btn.setAttribute('aria-pressed', 'true');
  }

  /* Antippen wählt aus und geht nach einem kurzen Moment weiter */
  var advancing = false;
  function pickAndGo(btn, next) {
    if (advancing) return;
    advancing = true;
    markSelected(btn);
    setTimeout(function () { advancing = false; go(next); }, 260);
  }

  /* ── Abschluss-Liste mit Suche ───────────────────── */
  function norm(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss')
      .replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').replace(/[^a-z0-9]+/g, '');
  }
  /* Weibliche und männliche Endungen gleich behandeln: „Erzieherin“ findet „Erzieher/in“ */
  function stem(s) { return s.length > 6 ? s.replace(/(innen|in|e)$/, '') : s; }

  function renderList() {
    var t = T[lang], q = stem(norm($('qualSearch').value));
    var list = $('qualList'), lastCat = null;
    list.textContent = '';
    QUALS[group].forEach(function (item) {
      if (q && norm(item.n).indexOf(q) < 0 && !(item.k || '').split(' ').some(function (k) { return k && norm(k).indexOf(q) >= 0; })) return;
      if (item.c !== lastCat) {
        lastCat = item.c;
        var hd = document.createElement('p');
        hd.className = 'qual-section-hd';
        hd.textContent = t.cat[item.c];
        list.appendChild(hd);
      }
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'qual-item' + (item === qual ? ' selected' : '');
      b.setAttribute('aria-pressed', item === qual ? 'true' : 'false');
      b.textContent = item.n;
      b.addEventListener('click', function () { selectQual(item, b); });
      list.appendChild(b);
    });
    if (lastCat === null) {
      var p = document.createElement('p');
      p.className = 'qual-no-results';
      p.textContent = t.noResults;
      list.appendChild(p);
    }
  }

  function openGroup(grp) {
    if (group !== grp) { qual = null; noneText = null; $('qualSearch').value = ''; }
    group = grp;
    $('qualPhaseBTitle').textContent = T[lang].gt[grp];
    $('qualSearch').parentNode.hidden = QUALS[grp].length < 10;
    renderList();
    renderResult();
    $('qualList').scrollTop = 0;
  }

  function selectQual(item, btn) {
    qual = item;
    noneText = null;
    markSelected(btn);
    renderResult();
    updateNext();
    $('qualNav').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function renderResult() {
    var box = $('qualResult');
    box.hidden = !qual;
    if (!qual) return;
    var t = T[lang], r = t.res[qual.c], html;
    var req = qual.req ? REQ[qual.req][lang] : '', info = qual.info ? INFO[qual.info][lang] : '';
    if (qual.c === 1) {
      html = '<strong>' + r[0] + '</strong>' + (req ? t.needPrefix + req : info || r[1]);
    } else {
      html = '<strong>' + r[0] + '</strong>' + r[1] + req;
      if (info) html += '<span class="qual-note">' + info + '</span>';
      if (/Berufserfahrung/.test(REQ[qual.req].de)) html += '<span class="qual-note">' + t.noInternship + '</span>';
      html += '<span class="qual-note">' + r[2] + '</span>';
    }
    box.className = 'qual-result-box qr' + qual.c;
    box.innerHTML = html;
  }

  /* ── Zusammenfassung und Versand ─────────────────── */
  function qualLabel() { return qual ? qual.n : T[lang].summaryNone; }

  function buildSummary() {
    var t = T[lang], box = $('quizSummary'), strong = document.createElement('strong');
    strong.textContent = t.summaryLabel;
    box.textContent = '📋 ';
    box.appendChild(strong);
    box.appendChild(document.createTextNode(' ' + [
      qualLabel(), t.hours[answers.hours] || answers.hours, t.summaryStart + ' ' + (t.start[answers.start] || answers.start)
    ].join(' · ')));
    /* An uns geht alles auf Deutsch */
    $('f_qualification').value = GROUP_DE[group] + ': ' + (qual ? qual.n : 'nicht in der Liste oder unsicher' + (noneText ? ' (gesucht: „' + noneText + '“)' : ''));
    $('f_category').value = qual ? CAT_DE[qual.c] : 'offen';
    $('f_hours').value = answers.hours;
    $('f_start').value = answers.start;
    $('f_lang').value = lang === 'en' ? 'Englisch' : 'Deutsch';
  }

  function checkReach() {
    var ok = $('f_phone').value.trim() || $('f_email').value.trim();
    $('f_phone').setCustomValidity(ok ? '' : T[lang].reachError);
  }
  ['f_phone', 'f_email'].forEach(function (id) { $(id).addEventListener('input', checkReach); });

  function mailLink() {
    var lines = [];
    new FormData(form).forEach(function (v, k) { if (v && k.charAt(0) !== '_' && k !== 'Datenschutz') lines.push(k + ': ' + v); });
    return 'mailto:' + MAIL + '?subject=' + encodeURIComponent('Bewerbung als Schulbegleitung') + '&body=' + encodeURIComponent(lines.join('\n'));
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var btn = $('applySubmit'), err = $('applyError');
    btn.disabled = true;
    btn.textContent = T[lang].sending;
    err.hidden = true;
    window.sendForm(form).then(function () {
      $('doneText').textContent = T[lang].doneText.replace('{name}', $('f_name').value.trim());
      go('qDone');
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
    wrapper.lang = l;
    ['de', 'en'].forEach(function (x) {
      var b = $('lang-' + x);
      b.classList.toggle('active', x === l);
      b.setAttribute('aria-pressed', x === l ? 'true' : 'false');
    });
    wrapper.querySelectorAll('[data-i18n]').forEach(function (el) { el.innerHTML = t[el.getAttribute('data-i18n')]; });
    wrapper.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { el.placeholder = t[el.getAttribute('data-i18n-placeholder')]; });
    $('qualSearch').setAttribute('aria-label', t.searchLabel);
    if (group) { $('qualPhaseBTitle').textContent = t.gt[group]; renderList(); renderResult(); }
    if (current === 'qStep4') buildSummary();
    $('applyError').hidden = true;
    checkReach();
  }

  /* ── Bedienung ───────────────────────────────────── */
  wrapper.querySelectorAll('[data-group]').forEach(function (b) {
    b.addEventListener('click', function () { openGroup(b.getAttribute('data-group')); pickAndGo(b, 'qualPhaseB'); });
  });
  wrapper.querySelectorAll('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-pick');
      answers[key] = b.getAttribute('data-value');
      pickAndGo(b, key === 'hours' ? 'qStep3' : 'qStep4');
    });
  });
  wrapper.querySelectorAll('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () { go(b.getAttribute('data-go')); });
  });
  $('qualNone').addEventListener('click', function () {
    qual = null;
    noneText = $('qualSearch').value.trim();
    go('qStep2');
  });
  $('qualSearch').addEventListener('input', renderList);
  $('qualSearch').addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); this.blur(); } });
  $('lang-de').addEventListener('click', function () { setLang('de'); });
  $('lang-en').addEventListener('click', function () { setLang('en'); });

  setLang('de');
  updateNext();
})();

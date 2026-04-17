export type MedicationStatus = "regular" | "new" | "adjusted" | "paused";

export type Medication = {
  id: string;
  name: string;
  dosage: string;
  schedule: string[];
  purpose: string;
  mealHint: string;
  note?: string;
  status: MedicationStatus;
};

export type PhasePlan = {
  id: string;
  label: string;
  timeframe: string;
  summary: string;
  goal: string;
  isBase?: boolean;
  medications: Medication[];
  watchouts: string[];
  checklist: string[];
};

export type ParentPlan = {
  id: string;
  name: string;
  role: string;
  age: number;
  conditions: string[];
  doctor: string;
  lastUpdated: string;
  note: string;
  phases: PhasePlan[];
};

export const parentPlans: ParentPlan[] = [
  {
    id: "erika",
    name: "Erika Sommer",
    role: "Mutter",
    age: 74,
    conditions: ["Hypertonie", "Typ-2-Diabetes", "erhoehte Blutfette"],
    doctor: "Hausarztpraxis Dr. Lenz",
    lastUpdated: "15.04.2026",
    note:
      "Beispielplan: Einnahmen immer mit dem aktuellen aerztlichen Medikamentenplan abgleichen.",
    phases: [
      {
        id: "alltag",
        label: "Alltag",
        timeframe: "Standardphase",
        summary: "Stabiler Dauerplan fuer den normalen Alltag zu Hause.",
        goal: "Blutdruck, Blutzucker und Cholesterin konstant halten.",
        isBase: true,
        medications: [
          {
            id: "ramipril",
            name: "Ramipril",
            dosage: "5 mg",
            schedule: ["08:00"],
            purpose: "Blutdruck stabilisieren",
            mealHint: "unabhaengig von Mahlzeiten",
            note: "Nach dem Aufstehen mit Wasser einnehmen.",
            status: "regular",
          },
          {
            id: "metformin",
            name: "Metformin",
            dosage: "850 mg",
            schedule: ["08:00", "19:00"],
            purpose: "Blutzucker kontrollieren",
            mealHint: "direkt nach dem Essen",
            note: "Bei wenig Appetit lieber rueckmelden als auslassen.",
            status: "regular",
          },
          {
            id: "atorvastatin",
            name: "Atorvastatin",
            dosage: "20 mg",
            schedule: ["21:00"],
            purpose: "Cholesterin senken",
            mealHint: "am Abend",
            status: "regular",
          },
        ],
        watchouts: [
          "Morgens Blutdruck dokumentieren.",
          "Abendlichen Blutzuckerwert in die Notiz schreiben.",
          "Tablettenbox sonntags neu befuellen.",
        ],
        checklist: [
          "Hausarztplan sichtbar in der Kueche hinterlegen.",
          "Rezeptbedarf spaetestens 7 Tage vorher markieren.",
          "Bei Schwindel Werte pruefen und Arzt informieren.",
        ],
      },
      {
        id: "infekt",
        label: "Infektphase",
        timeframe: "Bei Erkaeltung oder Schwaeche",
        summary:
          "Unterstuetzt mehr Beobachtung, ausreichende Fluessigkeit und symptomatische Medikation.",
        goal: "Belastung reduzieren und Verschlechterungen frueh erkennen.",
        medications: [
          {
            id: "ramipril",
            name: "Ramipril",
            dosage: "5 mg",
            schedule: ["08:00"],
            purpose: "Blutdruck stabilisieren",
            mealHint: "unabhaengig von Mahlzeiten",
            note: "Nur pausieren, wenn Arzt dies eindeutig vorgibt.",
            status: "regular",
          },
          {
            id: "metformin",
            name: "Metformin",
            dosage: "850 mg",
            schedule: ["08:00", "19:00"],
            purpose: "Blutzucker kontrollieren",
            mealHint: "nach kleiner Mahlzeit",
            note: "Bei Erbrechen oder Durchfall sofort aerztlich rueckfragen.",
            status: "adjusted",
          },
          {
            id: "atorvastatin",
            name: "Atorvastatin",
            dosage: "20 mg",
            schedule: ["21:00"],
            purpose: "Cholesterin senken",
            mealHint: "am Abend",
            status: "regular",
          },
          {
            id: "paracetamol",
            name: "Paracetamol",
            dosage: "500 mg",
            schedule: ["12:00", "18:00"],
            purpose: "Fieber und Gliederschmerzen lindern",
            mealHint: "bei Bedarf nach Ruecksprache",
            note: "Maximaldosis immer mit dem Arztplan abgleichen.",
            status: "new",
          },
        ],
        watchouts: [
          "Koerpertemperatur morgens und abends dokumentieren.",
          "Auf genug Trinken achten und Trinkmenge abhaken.",
          "Bei anhaltender Appetitlosigkeit Arztpraxis kontaktieren.",
        ],
        checklist: [
          "Husten, Fieber und Sauerstoffwerte in einer Tagesnotiz sammeln.",
          "Einkaufs- oder Nachbarschaftshilfe fuer Besorgungen organisieren.",
          "Kontaktliste fuer Arzt, Apotheke und Familie griffbereit halten.",
        ],
      },
      {
        id: "reha",
        label: "Reha / Erholung",
        timeframe: "Nach Klinik oder intensiver Behandlung",
        summary:
          "Leicht angepasster Plan fuer die Erholungsphase mit Fokus auf Kreislauf und Mobilitaet.",
        goal: "Sichere Rueckkehr in den Alltag ohne Medikationsfehler.",
        medications: [
          {
            id: "ramipril",
            name: "Ramipril",
            dosage: "2.5 mg",
            schedule: ["08:00"],
            purpose: "Blutdruck stabilisieren",
            mealHint: "unabhaengig von Mahlzeiten",
            note: "Dosis nur gemaess Entlassbrief anpassen.",
            status: "adjusted",
          },
          {
            id: "metformin",
            name: "Metformin",
            dosage: "850 mg",
            schedule: ["08:00", "19:00"],
            purpose: "Blutzucker kontrollieren",
            mealHint: "nach den Hauptmahlzeiten",
            status: "regular",
          },
          {
            id: "atorvastatin",
            name: "Atorvastatin",
            dosage: "20 mg",
            schedule: ["21:00"],
            purpose: "Cholesterin senken",
            mealHint: "am Abend",
            status: "regular",
          },
          {
            id: "magnesium",
            name: "Magnesium",
            dosage: "250 mg",
            schedule: ["18:00"],
            purpose: "Muskelkraempfe und Erschoepfung abfangen",
            mealHint: "nach dem Abendessen",
            status: "new",
          },
        ],
        watchouts: [
          "Vor dem Aufstehen kurz sitzen bleiben und Kreislauf pruefen.",
          "Therapie- oder Physiotermine im Tagesplan markieren.",
          "Neue Beschwerden direkt mit dem Entlassbrief vergleichen.",
        ],
        checklist: [
          "Entlassbrief, Medikamentenplan und Arzttermine an einem Ort sammeln.",
          "Hilfsmittel wie Gehstock und Trinkflasche sichtbar bereitstellen.",
          "Woechentliche Gewichts- und Blutdruckkontrolle eintragen.",
        ],
      },
    ],
  },
  {
    id: "karl",
    name: "Karl Sommer",
    role: "Vater",
    age: 77,
    conditions: ["Vorhofflimmern", "Sodbrennen", "leichte Herzschwaeche"],
    doctor: "Kardiologiezentrum Nord",
    lastUpdated: "13.04.2026",
    note:
      "Auch hier sind alle Daten als Demo gedacht. Massgeblich ist immer der originale aerztliche Plan.",
    phases: [
      {
        id: "alltag",
        label: "Alltag",
        timeframe: "Standardphase",
        summary: "Regelmaessiger Tagesplan mit Fokus auf Herz und Kreislauf.",
        goal: "Rhythmus, Magenschutz und Entwaesserung sauber organisieren.",
        isBase: true,
        medications: [
          {
            id: "apixaban",
            name: "Apixaban",
            dosage: "5 mg",
            schedule: ["08:00", "20:00"],
            purpose: "Schlaganfallprophylaxe bei Vorhofflimmern",
            mealHint: "unabhaengig von Mahlzeiten",
            note: "Keine Dosis doppelt nehmen, wenn eine Einnahme vergessen wurde.",
            status: "regular",
          },
          {
            id: "pantoprazol",
            name: "Pantoprazol",
            dosage: "40 mg",
            schedule: ["07:00"],
            purpose: "Magenschutz",
            mealHint: "30 Minuten vor dem Fruehstueck",
            status: "regular",
          },
          {
            id: "torasemid",
            name: "Torasemid",
            dosage: "10 mg",
            schedule: ["08:30"],
            purpose: "Fluessigkeitshaushalt entlasten",
            mealHint: "morgens mit Wasser",
            note: "Waage und Trinkmenge am selben Ort bereitlegen.",
            status: "regular",
          },
          {
            id: "bisoprolol",
            name: "Bisoprolol",
            dosage: "2.5 mg",
            schedule: ["08:00"],
            purpose: "Puls beruhigen",
            mealHint: "nach dem Fruehstueck",
            status: "regular",
          },
        ],
        watchouts: [
          "Taegliches Gewicht protokollieren.",
          "Auf Schwellungen an den Beinen achten.",
          "Puls und Blutdruck vor der Morgendosis dokumentieren.",
        ],
        checklist: [
          "Abendliche Einnahme nie ohne Haken in der App abschliessen.",
          "Arzttermine fuer Kardiologie und Hausarzt separat markieren.",
          "Notfallnummern im Wohnzimmer sichtbar aufhaengen.",
        ],
      },
      {
        id: "nach-klinik",
        label: "Nach Klinik",
        timeframe: "Entlassung fuer die ersten Tage",
        summary:
          "Etwas engmaschigere Beobachtung nach einem Aufenthalt mit Kreislauffokus.",
        goal: "Rueckfallzeichen frueh sehen und Medikamente korrekt uebernehmen.",
        medications: [
          {
            id: "apixaban",
            name: "Apixaban",
            dosage: "5 mg",
            schedule: ["08:00", "20:00"],
            purpose: "Schlaganfallprophylaxe bei Vorhofflimmern",
            mealHint: "unabhaengig von Mahlzeiten",
            status: "regular",
          },
          {
            id: "pantoprazol",
            name: "Pantoprazol",
            dosage: "40 mg",
            schedule: ["07:00"],
            purpose: "Magenschutz",
            mealHint: "vor dem Fruehstueck",
            status: "regular",
          },
          {
            id: "torasemid",
            name: "Torasemid",
            dosage: "5 mg",
            schedule: ["08:30"],
            purpose: "Fluessigkeitshaushalt engmaschig steuern",
            mealHint: "morgens mit Wasser",
            note: "Dosis im Entlassbrief pruefen, nicht aus Gewohnheit aendern.",
            status: "adjusted",
          },
          {
            id: "bisoprolol",
            name: "Bisoprolol",
            dosage: "2.5 mg",
            schedule: ["08:00"],
            purpose: "Puls beruhigen",
            mealHint: "nach dem Fruehstueck",
            status: "regular",
          },
          {
            id: "kalium",
            name: "Kalium",
            dosage: "600 mg",
            schedule: ["13:00"],
            purpose: "Elektrolyte waehrend der Erholung im Blick behalten",
            mealHint: "nach dem Mittagessen",
            status: "new",
          },
        ],
        watchouts: [
          "Die ersten 3 Tage morgens und abends Gewicht festhalten.",
          "Bei Atemnot, Brustschmerz oder starker Muedigkeit sofort reagieren.",
          "Entlassbrief mit den Tablettenboxen vergleichen.",
        ],
        checklist: [
          "Transport, Nachkontrolle und Rezeptabholung am gleichen Tag planen.",
          "Alte Verpackungen aussortieren, um Verwechslungen zu vermeiden.",
          "Familie ueber geaenderte Dosierungen informieren.",
        ],
      },
      {
        id: "magenphase",
        label: "Magen sensibel",
        timeframe: "Bei Appetitmangel oder empfindlichem Magen",
        summary:
          "Der Plan hebt hervor, was auf nuechternen Magen kritisch ist und wann Zwischenmahlzeiten helfen.",
        goal: "Vertraeglichkeit verbessern, ohne Standardmedikation zu verlieren.",
        medications: [
          {
            id: "apixaban",
            name: "Apixaban",
            dosage: "5 mg",
            schedule: ["08:00", "20:00"],
            purpose: "Schlaganfallprophylaxe bei Vorhofflimmern",
            mealHint: "mit einem kleinen Snack leichter vertraglich",
            status: "adjusted",
          },
          {
            id: "pantoprazol",
            name: "Pantoprazol",
            dosage: "40 mg",
            schedule: ["07:00"],
            purpose: "Magenschutz",
            mealHint: "30 Minuten vor dem Fruehstueck",
            status: "regular",
          },
          {
            id: "torasemid",
            name: "Torasemid",
            dosage: "10 mg",
            schedule: ["08:30"],
            purpose: "Fluessigkeitshaushalt entlasten",
            mealHint: "morgens mit Wasser",
            status: "regular",
          },
          {
            id: "bisoprolol",
            name: "Bisoprolol",
            dosage: "2.5 mg",
            schedule: ["08:00"],
            purpose: "Puls beruhigen",
            mealHint: "direkt nach dem Fruehstueck",
            status: "regular",
          },
          {
            id: "kamillentee",
            name: "Kamillentee / leichte Zwischenmahlzeit",
            dosage: "1 Erinnerung",
            schedule: ["10:30", "16:00"],
            purpose: "Magen beruhigen und Einnahmen besser abfedern",
            mealHint: "vor allem an sensiblen Tagen einplanen",
            status: "new",
          },
        ],
        watchouts: [
          "Uebelkeit oder Magendruck in der Tagesnotiz festhalten.",
          "Genug Abstand zwischen Pantoprazol und Fruehstueck lassen.",
          "Bei schwarzem Stuhl oder staerkerer Blutung sofort medizinisch klaeren.",
        ],
        checklist: [
          "Kleine Snacks vorbereiten, damit Einnahmen nicht vergessen werden.",
          "Getraenke und Medikamente an denselben festen Ort stellen.",
          "Bei mehreren sensiblen Tagen nacheinander Arztkontakt erwiegen.",
        ],
      },
    ],
  },
];

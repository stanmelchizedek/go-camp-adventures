// German copy for the Build a trip page.
export const buildTripHero = {
  label: "Reise zusammenstellen",
  title: "Stellen Sie Ihre eigene Reise zusammen",
  intro:
    "Wählen Sie die Orte, die Ihnen gefallen, und das Tempo, das zu Ihnen passt. Wir machen daraus eine Route mit Festpreis, in der Regel innerhalb eines Werktags.",
};

export const lengthOptions: { label: string; maxDays?: number }[] = [
  { label: "Bis zu 4 Tage", maxDays: 4 },
  { label: "5 bis 7 Tage", maxDays: 7 },
  { label: "8 bis 10 Tage", maxDays: 10 },
  { label: "11 Tage oder mehr", maxDays: 99 },
  { label: "Noch unsicher" },
];

export const buildTripCopy = {
  submit: "Meine Reise senden",
  summaryNote: "Das ist ein Ausgangspunkt, keine Buchung. Sie können später alles mit uns ändern.",
};

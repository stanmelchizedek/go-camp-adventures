// Copy and options for the Build a trip page. Edit freely.

export const buildTripHero = {
  label: "Build a trip",
  title: "Build your own trip",
  intro:
    "Pick the places you like and the pace that suits you. We will turn it into a route and a fixed price, usually within one working day.",
};

// `maxDays` lets a ready-made trip preselect the closest length
export const lengthOptions: { label: string; maxDays?: number }[] = [
  { label: "Up to 4 days", maxDays: 4 },
  { label: "5 to 7 days", maxDays: 7 },
  { label: "8 to 10 days", maxDays: 10 },
  { label: "11 days or more", maxDays: 99 },
  { label: "Not sure yet" },
];

export const buildTripCopy = {
  submit: "Send my trip",
  summaryNote: "This is a starting point, not a booking. You can change anything with us later.",
};

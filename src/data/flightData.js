export const destinations = [
  { name: 'New York', code: 'NYC' },
  { name: 'Los Angeles', code: 'LAX' },
  { name: 'Chicago', code: 'CHI' },
  { name: 'Houston', code: 'HOU' },
  { name: 'Miami', code: 'MIA' },
  { name: 'San Francisco', code: 'SFO' },
  { name: 'Seattle', code: 'SEA' },
  { name: 'Denver', code: 'DEN' },
  { name: 'Boston', code: 'BOS' },
  { name: 'Atlanta', code: 'ATL' },
  { name: 'Dallas', code: 'DFW' },
  { name: 'Orlando', code: 'MCO' },
  { name: 'Las Vegas', code: 'LAS' },
  { name: 'Phoenix', code: 'PHX' },
  { name: 'Dortmund', code: 'DTM' },
  { name: 'Berlin', code: 'BER' },
  { name: 'Hamburg', code: 'HAM' },
  { name: 'Munich', code: 'MUC' },
  { name: 'Frankfurt', code: 'FRA' },
  { name: 'Cologne', code: 'CGN' },
  { name: 'Stuttgart', code: 'STR' },
  { name: 'Düsseldorf', code: 'DUS' },
  { name: 'Tirana', code: 'TIA' },
  { name: 'Pristina', code: 'PRN' },
];

export const classes = [
  'Economy',
  'Premium Economy',
  'Business',
  'First',
  'Allegriss Economy',
  'Allegriss Business',
  'Allegriss First',
];

const CLASS_MULTIPLIERS = {
  Economy: 1,
  'Premium Economy': 1.45,
  Business: 2.35,
  First: 3.4,
  'Allegriss Economy': 1.25,
  'Allegriss Business': 2.75,
  'Allegriss First': 3.9,
};

/**
 * Generates deterministic flight options for a given origin, destination, and cabin class.
 */
export function generateFlights(originCode, destinationCode, selectedClass) {
  if (!originCode || !destinationCode || originCode === destinationCode) {
    return [];
  }

  const multiplier = CLASS_MULTIPLIERS[selectedClass] ?? 1;
  const seed =
    originCode.charCodeAt(0) +
    originCode.charCodeAt(1) +
    destinationCode.charCodeAt(0) +
    destinationCode.charCodeAt(2);

  const baseFare = 140 + (seed % 180);

  const schedules = [
    { suffix: '104', depart: '07:45', arrive: '10:35', duration: '2h 50m', stops: 'Nonstop', factor: 1.0 },
    { suffix: '218', depart: '13:15', arrive: '16:25', duration: '3h 10m', stops: 'Nonstop', factor: 1.12 },
    { suffix: '409', depart: '18:50', arrive: '22:15', duration: '3h 25m', stops: '1 Stop', factor: 0.92 },
  ];

  return schedules.map((slot) => ({
    id: `PA${slot.suffix}-${originCode}-${destinationCode}`,
    flightNumber: `PA ${slot.suffix}`,
    origin: originCode,
    destination: destinationCode,
    depart: slot.depart,
    arrive: slot.arrive,
    duration: slot.duration,
    stops: slot.stops,
    cabin: selectedClass || 'Economy',
    price: Math.round(baseFare * slot.factor * multiplier),
  }));
}

/**
 * Formats an airport label like "Frankfurt (FRA)" from a code.
 */
export function getDestinationLabel(code) {
  const match = destinations.find((item) => item.code === code);
  return match ? `${match.name} (${match.code})` : code;
}

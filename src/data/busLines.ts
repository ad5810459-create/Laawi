export interface BusStop {
  name: string;
  offsetMin: number;
  connections: string[];
  stopId: string;
}

export interface BusDirection {
  headsign: string;
  origin: string;
  stops: BusStop[];
}

export interface BusLine {
  number: string;
  city: string;
  operator: string;
  accentColor: string;
  badgeTextColor: string;
  directions: [BusDirection, BusDirection];
}

export const ADLAM_DIGITS = ['𞥐', '𞥑', '𞥒', '𞥓', '𞥔', '𞥕', '𞥖', '𞥗', '𞥘', '𞥙'] as const;

export const BUS_LINES: BusLine[] = [
  {
    number: '322',
    city: 'Montreuil',
    operator: 'RATP',
    accentColor: '#38bdf8',
    badgeTextColor: '#04131c',
    directions: [
      {
        origin: 'Mairie de Montreuil',
        headsign: 'Bobigny - Pablo Picasso',
        stops: [
          { name: 'Mairie de Montreuil', offsetMin: 0, connections: ['M 9', '76', '102', '115', '121', '124', '127', '129', 'N16', 'N34'], stopId: 'STIF:StopPoint:Q:26378:' },
          { name: 'Place François Mitterrand', offsetMin: 1, connections: ['76', '129'], stopId: 'STIF:StopPoint:Q:480041:' },
          { name: 'Victor Beausse', offsetMin: 2, connections: ['76'], stopId: 'STIF:StopPoint:Q:25216:' },
          { name: 'Berlioz', offsetMin: 3, connections: ['76'], stopId: 'STIF:StopPoint:Q:26532:' },
          { name: 'Alexandre Dumas', offsetMin: 6, connections: ['76'], stopId: 'STIF:StopPoint:Q:495793:' },
          { name: 'Trois Communes', offsetMin: 8, connections: ['76', '129', '301'], stopId: 'STIF:StopPoint:Q:27408:' },
          { name: 'Fort de Noisy', offsetMin: 10, connections: ['301'], stopId: 'STIF:StopPoint:Q:27407:' },
          { name: 'Danton', offsetMin: 12, connections: [], stopId: 'STIF:StopPoint:Q:26525:' },
          { name: 'Rue du Parc - Vaillant-Couturier', offsetMin: 14, connections: ['245', '301'], stopId: 'STIF:StopPoint:Q:25959:' },
          { name: 'Avenue de Bobigny', offsetMin: 16, connections: ['245', '301'], stopId: 'STIF:StopPoint:Q:26511:' },
          { name: 'La Folie', offsetMin: 18, connections: ['301'], stopId: 'STIF:StopPoint:Q:7952:' },
          { name: 'Jean Jaurès', offsetMin: 20, connections: ['N45'], stopId: 'STIF:StopPoint:Q:26523:' },
          { name: 'Karl Marx', offsetMin: 22, connections: ['N45'], stopId: 'STIF:StopPoint:Q:41625:' },
          { name: 'Bobigny - Pablo Picasso', offsetMin: 25, connections: ['M 5', 'T 1', 'RER E', '146', '148', '234'], stopId: 'STIF:StopPoint:Q:22666:' },
        ],
      },
      {
        origin: 'Bobigny - Pablo Picasso',
        headsign: 'Mairie de Montreuil',
        stops: [
          { name: 'Bobigny - Pablo Picasso', offsetMin: 0, connections: ['M 5', 'T 1', 'RER E', '146', '148', '234'], stopId: 'STIF:StopPoint:Q:26442:' },
          { name: 'Karl Marx', offsetMin: 3, connections: ['N45'], stopId: 'STIF:StopPoint:Q:41625:' },
          { name: 'Jean Jaurès', offsetMin: 5, connections: ['N45'], stopId: 'STIF:StopPoint:Q:26524:' },
          { name: 'La Folie', offsetMin: 6, connections: ['301'], stopId: 'STIF:StopPoint:Q:26467:' },
          { name: 'Avenue de Bobigny', offsetMin: 7, connections: ['245', '301'], stopId: 'STIF:StopPoint:Q:26510:' },
          { name: 'Rue du Parc - Vaillant-Couturier', offsetMin: 9, connections: ['245', '301'], stopId: 'STIF:StopPoint:Q:22667:' },
          { name: 'Danton', offsetMin: 11, connections: [], stopId: 'STIF:StopPoint:Q:26526:' },
          { name: 'Fort de Noisy', offsetMin: 13, connections: ['301'], stopId: 'STIF:StopPoint:Q:27407:' },
          { name: 'Trois Communes', offsetMin: 15, connections: ['76', '129', '301'], stopId: 'STIF:StopPoint:Q:27408:' },
          { name: 'Alexandre Dumas', offsetMin: 17, connections: ['76'], stopId: 'STIF:StopPoint:Q:495794:' },
          { name: 'Berlioz', offsetMin: 20, connections: ['76'], stopId: 'STIF:StopPoint:Q:26531:' },
          { name: 'Victor Beausse', offsetMin: 21, connections: ['76'], stopId: 'STIF:StopPoint:Q:25217:' },
          { name: 'Place François Mitterrand', offsetMin: 22, connections: ['76', '129'], stopId: 'STIF:StopPoint:Q:35878:' },
          { name: 'Mairie de Montreuil', offsetMin: 24, connections: ['M 9', '76', '102', '115', '121', '124', '127', '129', 'N16', 'N34'], stopId: 'STIF:StopPoint:Q:26377:' },
        ],
      },
    ],
  },
  {
    number: '76',
    city: 'Montreuil',
    operator: 'RATP',
    accentColor: '#34d399',
    badgeTextColor: '#04131c',
    directions: [
      {
        origin: 'Mairie de Montreuil',
        headsign: 'Montreuil - Hôpital',
        stops: [
          { name: 'Mairie de Montreuil', offsetMin: 0, connections: ['M 9', '102', '115', '121', '124', '127', '129', '322', 'N16', 'N34'], stopId: 'STIF:StopPoint:Q:26328:' },
          { name: 'Place François Mitterrand', offsetMin: 2, connections: ['129', '322'], stopId: 'STIF:StopPoint:Q:480041:' },
          { name: 'Victor Beausse', offsetMin: 3, connections: ['322'], stopId: 'STIF:StopPoint:Q:25216:' },
          { name: 'Berlioz', offsetMin: 5, connections: ['322'], stopId: 'STIF:StopPoint:Q:26532:' },
          { name: 'Alexandre Dumas', offsetMin: 7, connections: ['322'], stopId: 'STIF:StopPoint:Q:495793:' },
          { name: 'Trois Communes', offsetMin: 9, connections: ['129', '301', '322'], stopId: 'STIF:StopPoint:Q:491542:' },
          { name: 'Fernand Lamaze', offsetMin: 11, connections: [], stopId: 'STIF:StopPoint:Q:25152:' },
          { name: 'Rue de Romainville', offsetMin: 13, connections: ['129'], stopId: 'STIF:StopPoint:Q:25150:' },
          { name: 'Montreuil - Hôpital', offsetMin: 15, connections: ['M 11', '102', '129', '301'], stopId: 'STIF:StopPoint:Q:491541:' },
        ],
      },
      {
        origin: 'Montreuil - Hôpital',
        headsign: 'Mairie de Montreuil',
        stops: [
          { name: 'Montreuil - Hôpital', offsetMin: 0, connections: ['M 11', '102', '129', '301'], stopId: 'STIF:StopPoint:Q:491737:' },
          { name: 'Rue de Romainville', offsetMin: 2, connections: ['129'], stopId: 'STIF:StopPoint:Q:25150:' },
          { name: 'Fernand Lamaze', offsetMin: 4, connections: [], stopId: 'STIF:StopPoint:Q:25152:' },
          { name: 'Trois Communes', offsetMin: 6, connections: ['129', '301', '322'], stopId: 'STIF:StopPoint:Q:491542:' },
          { name: 'Alexandre Dumas', offsetMin: 8, connections: ['322'], stopId: 'STIF:StopPoint:Q:495794:' },
          { name: 'Berlioz', offsetMin: 10, connections: ['322'], stopId: 'STIF:StopPoint:Q:26531:' },
          { name: 'Victor Beausse', offsetMin: 11, connections: ['322'], stopId: 'STIF:StopPoint:Q:25217:' },
          { name: 'Place François Mitterrand', offsetMin: 13, connections: ['129', '322'], stopId: 'STIF:StopPoint:Q:35878:' },
          { name: 'Mairie de Montreuil', offsetMin: 15, connections: ['M 9', '102', '115', '121', '124', '127', '129', '322', 'N16', 'N34'], stopId: 'STIF:StopPoint:Q:36950:' },
        ],
      },
    ],
  },
  {
    number: '122',
    city: 'Montreuil',
    operator: 'RATP',
    accentColor: '#0064b0',
    badgeTextColor: '#ffffff',
    directions: [
      {
        origin: 'Bagnolet - Gallieni',
        headsign: 'Gare de Val de Fontenay',
        stops: [
          { name: 'Bagnolet - Gallieni', offsetMin: 0, connections: ['M 3', '76', '102', '115', '318'], stopId: 'STIF:StopPoint:Q:493357:' },
          { name: 'Porte de Bagnolet', offsetMin: 3, connections: ['M 3', 'T 3b', '76', '102', '115'], stopId: 'STIF:StopPoint:Q:24859:' },
          { name: 'Croix de Chavaux', offsetMin: 8, connections: ['M 9', '102', '115', '127'], stopId: 'STIF:StopPoint:Q:18791:' },
          { name: 'Robespierre', offsetMin: 11, connections: ['M 9'], stopId: 'STIF:StopPoint:Q:491529:' },
          { name: 'Vincennes RER', offsetMin: 15, connections: ['RER A', '115', '118', '124', '215', '318'], stopId: 'STIF:StopPoint:Q:29460:' },
          { name: 'Gare de Val de Fontenay', offsetMin: 24, connections: ['RER A', 'RER E', '116', '118', '124', '301'], stopId: 'STIF:StopPoint:Q:22662:' },
        ],
      },
      {
        origin: 'Gare de Val de Fontenay',
        headsign: 'Bagnolet - Gallieni',
        stops: [
          { name: 'Gare de Val de Fontenay', offsetMin: 0, connections: ['RER A', 'RER E', '116', '118', '124', '301'], stopId: 'STIF:StopPoint:Q:22662:' },
          { name: 'Vincennes RER', offsetMin: 9, connections: ['RER A', '115', '118', '124', '215', '318'], stopId: 'STIF:StopPoint:Q:21695:' },
          { name: 'Robespierre', offsetMin: 13, connections: ['M 9'], stopId: 'STIF:StopPoint:Q:491529:' },
          { name: 'Croix de Chavaux', offsetMin: 16, connections: ['M 9', '102', '115', '127'], stopId: 'STIF:StopPoint:Q:25134:' },
          { name: 'Porte de Bagnolet', offsetMin: 21, connections: ['M 3', 'T 3b', '76', '102', '115'], stopId: 'STIF:StopPoint:Q:24859:' },
          { name: 'Bagnolet - Gallieni', offsetMin: 24, connections: ['M 3', '76', '102', '115', '318'], stopId: 'STIF:StopPoint:Q:37551:' },
        ],
      },
    ],
  },
  {
    number: '124',
    city: 'Montreuil',
    operator: 'RATP',
    accentColor: '#d55c19',
    badgeTextColor: '#ffffff',
    directions: [
      {
        origin: 'Montreuil - Boissière - Acacia',
        headsign: 'Château de Vincennes',
        stops: [
          { name: 'Montreuil - Boissière - Acacia', offsetMin: 0, connections: ['102', '116', '202'], stopId: 'STIF:StopPoint:Q:416546:' },
          { name: 'La Noue', offsetMin: 4, connections: [], stopId: 'STIF:StopPoint:Q:27052:' },
          { name: 'Mairie de Montreuil', offsetMin: 8, connections: ['M 9', '76', '102', '115', '121', '127', '129', '322'], stopId: 'STIF:StopPoint:Q:36136:' },
          { name: 'Bérault', offsetMin: 13, connections: ['M 1', '115', '215', '318'], stopId: 'STIF:StopPoint:Q:27881:' },
          { name: 'Château de Vincennes', offsetMin: 16, connections: ['M 1', 'RER A', '56', '112', '115', '118', '121', '215', '318'], stopId: 'STIF:StopPoint:Q:21174:' },
        ],
      },
      {
        origin: 'Château de Vincennes',
        headsign: 'Montreuil - Boissière - Acacia',
        stops: [
          { name: 'Château de Vincennes', offsetMin: 0, connections: ['M 1', 'RER A', '56', '112', '115', '118', '121', '215', '318'], stopId: 'STIF:StopPoint:Q:22584:' },
          { name: 'Bérault', offsetMin: 3, connections: ['M 1', '115', '215', '318'], stopId: 'STIF:StopPoint:Q:27881:' },
          { name: 'Mairie de Montreuil', offsetMin: 8, connections: ['M 9', '76', '102', '115', '121', '127', '129', '322'], stopId: 'STIF:StopPoint:Q:36136:' },
          { name: 'La Noue', offsetMin: 12, connections: [], stopId: 'STIF:StopPoint:Q:27053:' },
          { name: 'Montreuil - Boissière - Acacia', offsetMin: 16, connections: ['102', '116', '202'], stopId: 'STIF:StopPoint:Q:491538:' },
        ],
      },
    ],
  },
  {
    number: '127',
    city: 'Montreuil',
    operator: 'RATP',
    accentColor: '#82c8e6',
    badgeTextColor: '#04131c',
    directions: [
      {
        origin: 'Croix de Chavaux',
        headsign: 'Neuilly-sur-Marne - Place de la Résistance',
        stops: [
          { name: 'Croix de Chavaux', offsetMin: 0, connections: ['M 9', '102', '115', '122'], stopId: 'STIF:StopPoint:Q:493004:' },
          { name: 'Mairie de Montreuil', offsetMin: 3, connections: ['M 9', '76', '102', '115', '121', '124', '129', '322'], stopId: 'STIF:StopPoint:Q:27354:' },
          { name: 'Marche de Montreuil', offsetMin: 7, connections: [], stopId: 'STIF:StopPoint:Q:497687:' },
          { name: 'Fontenay-sous-Bois RER', offsetMin: 14, connections: ['RER A', '124'], stopId: 'STIF:StopPoint:Q:28747:' },
          { name: 'Neuilly-sur-Marne - Place de la Résistance', offsetMin: 28, connections: ['113', '203'], stopId: 'STIF:StopPoint:Q:37777:' },
        ],
      },
      {
        origin: 'Neuilly-sur-Marne - Place de la Résistance',
        headsign: 'Croix de Chavaux',
        stops: [
          { name: 'Neuilly-sur-Marne - Place de la Résistance', offsetMin: 0, connections: ['113', '203'], stopId: 'STIF:StopPoint:Q:36286:' },
          { name: 'Fontenay-sous-Bois RER', offsetMin: 14, connections: ['RER A', '124'], stopId: 'STIF:StopPoint:Q:28748:' },
          { name: 'Marche de Montreuil', offsetMin: 21, connections: [], stopId: 'STIF:StopPoint:Q:492215:' },
          { name: 'Mairie de Montreuil', offsetMin: 25, connections: ['M 9', '76', '102', '115', '121', '124', '129', '322'], stopId: 'STIF:StopPoint:Q:27354:' },
          { name: 'Croix de Chavaux', offsetMin: 28, connections: ['M 9', '102', '115', '122'], stopId: 'STIF:StopPoint:Q:493005:' },
        ],
      },
    ],
  },
  {
    number: '129',
    city: 'Montreuil',
    operator: 'RATP',
    accentColor: '#008c59',
    badgeTextColor: '#ffffff',
    directions: [
      {
        origin: 'Mairie de Montreuil',
        headsign: 'Romainville - Vassou',
        stops: [
          { name: 'Mairie de Montreuil', offsetMin: 0, connections: ['M 9', '76', '102', '115', '121', '124', '127', '322'], stopId: 'STIF:StopPoint:Q:35874:' },
          { name: 'Place François Mitterrand', offsetMin: 1, connections: ['76', '322'], stopId: 'STIF:StopPoint:Q:491548:' },
          { name: 'Trois Communes', offsetMin: 4, connections: ['76', '301', '322'], stopId: 'STIF:StopPoint:Q:35879:' },
          { name: 'Jean Moulin', offsetMin: 6, connections: ['76'], stopId: 'STIF:StopPoint:Q:25139:' },
          { name: 'Aristide Briand', offsetMin: 9, connections: ['102', '121'], stopId: 'STIF:StopPoint:Q:26439:' },
          { name: 'Romainville - Vassou', offsetMin: 14, connections: ['105', '318'], stopId: 'STIF:StopPoint:Q:27643:' },
        ],
      },
      {
        origin: 'Romainville - Vassou',
        headsign: 'Mairie de Montreuil',
        stops: [
          { name: 'Romainville - Vassou', offsetMin: 0, connections: ['105', '318'], stopId: 'STIF:StopPoint:Q:39576:' },
          { name: 'Aristide Briand', offsetMin: 5, connections: ['102', '121'], stopId: 'STIF:StopPoint:Q:26440:' },
          { name: 'Jean Moulin', offsetMin: 8, connections: ['76'], stopId: 'STIF:StopPoint:Q:25142:' },
          { name: 'Trois Communes', offsetMin: 10, connections: ['76', '301', '322'], stopId: 'STIF:StopPoint:Q:27408:' },
          { name: 'Place François Mitterrand', offsetMin: 13, connections: ['76', '322'], stopId: 'STIF:StopPoint:Q:35878:' },
          { name: 'Mairie de Montreuil', offsetMin: 14, connections: ['M 9', '76', '102', '115', '121', '124', '127', '322'], stopId: 'STIF:StopPoint:Q:35874:' },
        ],
      },
    ],
  },
];

export interface LatLngPoint {
  lat: number;
  lng: number;
}

export const STOP_COORDINATES: Record<string, LatLngPoint> = {
  'Mairie de Montreuil': { lat: 48.8622, lng: 2.4414 },
  'Place François Mitterrand': { lat: 48.8664, lng: 2.4436 },
  'Victor Beausse': { lat: 48.8698, lng: 2.4454 },
  'Berlioz': { lat: 48.8732, lng: 2.4472 },
  'Alexandre Dumas': { lat: 48.8768, lng: 2.4494 },
  'Trois Communes': { lat: 48.8806, lng: 2.4510 },
  'Fort de Noisy': { lat: 48.8852, lng: 2.4496 },
  'Danton': { lat: 48.8892, lng: 2.4490 },
  'Rue du Parc - Vaillant-Couturier': { lat: 48.8928, lng: 2.4494 },
  'Avenue de Bobigny': { lat: 48.8962, lng: 2.4504 },
  'La Folie': { lat: 48.8994, lng: 2.4512 },
  'Jean Jaurès': { lat: 48.9022, lng: 2.4506 },
  'Karl Marx': { lat: 48.9046, lng: 2.4500 },
  'Bobigny - Pablo Picasso': { lat: 48.9067, lng: 2.4496 },
  'Fernand Lamaze': { lat: 48.8811, lng: 2.4566 },
  'Rue de Romainville': { lat: 48.8815, lng: 2.4622 },
  'Montreuil - Hôpital': { lat: 48.8809, lng: 2.4686 },
  'Bagnolet - Gallieni': { lat: 48.8648, lng: 2.4162 },
  'Porte de Bagnolet': { lat: 48.8645, lng: 2.4085 },
  'Croix de Chavaux': { lat: 48.8580, lng: 2.4357 },
  'Robespierre': { lat: 48.8506, lng: 2.4446 },
  'Vincennes RER': { lat: 48.8473, lng: 2.4328 },
  'Gare de Val de Fontenay': { lat: 48.8542, lng: 2.4878 },
  'Montreuil - Boissière - Acacia': { lat: 48.8758, lng: 2.4660 },
  'La Noue': { lat: 48.8690, lng: 2.4535 },
  'Bérault': { lat: 48.8453, lng: 2.4290 },
  'Château de Vincennes': { lat: 48.8442, lng: 2.4395 },
  'Marche de Montreuil': { lat: 48.8576, lng: 2.4548 },
  'Fontenay-sous-Bois RER': { lat: 48.8435, lng: 2.4638 },
  'Neuilly-sur-Marne - Place de la Résistance': { lat: 48.8576, lng: 2.5315 },
  'Jean Moulin': { lat: 48.8840, lng: 2.4445 },
  'Aristide Briand': { lat: 48.8865, lng: 2.4385 },
  'Romainville - Vassou': { lat: 48.8878, lng: 2.4355 },
};

export function getStopCoordinate(stopName: string): LatLngPoint {
  return STOP_COORDINATES[stopName] ?? { lat: 48.8622, lng: 2.4414 };
}

export function getLineByNumber(lines: BusLine[], lineNumber: string): BusLine | undefined {
  return lines.find((l) => l.number === lineNumber);
}

export function formatScriptDigits(value: string | number, useAdlam: boolean): string {
  const str = String(value);
  if (!useAdlam) return str;
  return str.replace(/[0-9]/g, (d) => ADLAM_DIGITS[Number(d)]);
}

export function formatCountdownClock(totalSeconds: number, useAdlam: boolean): string {
  const clamped = Math.max(0, Math.floor(totalSeconds));
  const hours = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  if (hours > 0) {
    const hh = String(hours).padStart(2, '0');
    return formatScriptDigits(`${hh}:${mm}:${ss}`, useAdlam);
  }
  return formatScriptDigits(`${mm}:${ss}`, useAdlam);
}

export function addMinutes(dateObj: Date, mins: number): Date {
  return new Date(dateObj.getTime() + mins * 60_000);
}

export function normalizeStopQuery(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_'’]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface StopCatalogEntry {
  name: string;
  lineNumbers: string[];
}

export function getAllUniqueStops(lines: BusLine[]): StopCatalogEntry[] {
  const map = new Map<string, Set<string>>();
  for (const line of lines) {
    for (const dir of line.directions) {
      for (const stop of dir.stops) {
        if (!map.has(stop.name)) {
          map.set(stop.name, new Set());
        }
        map.get(stop.name)!.add(line.number);
      }
    }
  }
  return Array.from(map.entries()).map(([name, lineSet]) => ({
    name,
    lineNumbers: Array.from(lineSet),
  }));
}

export function resolveStopIndicesInStops(stops: BusStop[], query: string): number[] {
  const normQuery = normalizeStopQuery(query);
  if (!normQuery) return [];

  const exactIdx = stops.findIndex((s) => normalizeStopQuery(s.name) === normQuery);
  if (exactIdx !== -1) return [exactIdx];

  const startsWithIndices: number[] = [];
  const containsIndices: number[] = [];

  stops.forEach((s, idx) => {
    const normName = normalizeStopQuery(s.name);
    if (normName.startsWith(normQuery)) {
      startsWithIndices.push(idx);
    } else if (normName.includes(normQuery)) {
      containsIndices.push(idx);
    }
  });

  return startsWithIndices.length > 0 ? startsWithIndices : containsIndices;
}

export interface TripMatch {
  dirIdx: 0 | 1;
  departureIdx: number;
  destinationIdx: number;
}

export function findDirectionForTrip(
  line: BusLine,
  departureName: string,
  destinationName: string,
): TripMatch | null {
  for (const dirIdx of [0, 1] as const) {
    const stops = line.directions[dirIdx].stops;
    const depIndices = resolveStopIndicesInStops(stops, departureName);
    const destIndices = resolveStopIndicesInStops(stops, destinationName);
    for (const depIdx of depIndices) {
      for (const destIdx of destIndices) {
        if (depIdx < destIdx) {
          return { dirIdx, departureIdx: depIdx, destinationIdx: destIdx };
        }
      }
    }
  }
  return null;
}

export type LineSearchResult =
  | {
      kind: 'direct';
      lineIndex: number;
      dirIdx: 0 | 1;
      departureIdx: number;
      destinationIdx: number;
      departureName: string;
      destinationName: string;
    }
  | {
      kind: 'transfer';
      firstLineIndex: number;
      firstDirIdx: 0 | 1;
      secondLineIndex: number;
      secondDirIdx: 0 | 1;
      transferStopName: string;
      departureName: string;
      destinationName: string;
    }
  | {
      kind: 'same_stop';
      lineIndex: number;
      stopName: string;
    }
  | {
      kind: 'not_found';
      missingDeparture: boolean;
      missingDestination: boolean;
    };

export function findBestLineAndTrip(
  lines: BusLine[],
  preferredLineIndex: number,
  departureQuery: string,
  destinationQuery: string,
): LineSearchResult {
  const orderedIndices = [
    preferredLineIndex,
    ...lines.map((_, idx) => idx).filter((idx) => idx !== preferredLineIndex),
  ];

  // 1. Direct match on preferred line first, then all other lines
  for (const lineIdx of orderedIndices) {
    const line = lines[lineIdx];
    const match = findDirectionForTrip(line, departureQuery, destinationQuery);
    if (match) {
      const stops = line.directions[match.dirIdx].stops;
      return {
        kind: 'direct',
        lineIndex: lineIdx,
        dirIdx: match.dirIdx,
        departureIdx: match.departureIdx,
        destinationIdx: match.destinationIdx,
        departureName: stops[match.departureIdx].name,
        destinationName: stops[match.destinationIdx].name,
      };
    }
  }

  // 2. Gather all lines serving departure and destination stops
  const findAllMatchesForStop = (
    query: string,
  ): Array<{ lineIndex: number; stopName: string }> => {
    const results: Array<{ lineIndex: number; stopName: string }> = [];
    for (const lineIdx of orderedIndices) {
      const stops = lines[lineIdx].directions[0].stops;
      const matches = resolveStopIndicesInStops(stops, query);
      if (matches.length > 0) {
        results.push({ lineIndex: lineIdx, stopName: stops[matches[0]].name });
      }
    }
    return results;
  };

  const depMatches = findAllMatchesForStop(departureQuery);
  const destMatches = findAllMatchesForStop(destinationQuery);

  if (depMatches.length === 0 || destMatches.length === 0) {
    return {
      kind: 'not_found',
      missingDeparture: depMatches.length === 0,
      missingDestination: destMatches.length === 0,
    };
  }

  if (depMatches[0].stopName === destMatches[0].stopName) {
    return {
      kind: 'same_stop',
      lineIndex: depMatches[0].lineIndex,
      stopName: depMatches[0].stopName,
    };
  }

  // 3. Dynamic 1-transfer connection across any shared stop between the two lines
  for (const depItem of depMatches) {
    const firstLine = lines[depItem.lineIndex];
    const firstLineStopNames = firstLine.directions[0].stops.map((s) => s.name);

    for (const destItem of destMatches) {
      if (depItem.lineIndex === destItem.lineIndex) continue;
      const secondLine = lines[destItem.lineIndex];
      const secondLineStopSet = new Set(secondLine.directions[0].stops.map((s) => s.name));

      const sharedHubs = firstLineStopNames.filter((name) => secondLineStopSet.has(name));
      for (const hub of sharedHubs) {
        const leg1 = findDirectionForTrip(firstLine, depItem.stopName, hub);
        const leg2 = findDirectionForTrip(secondLine, hub, destItem.stopName);
        if (leg1 && leg2) {
          return {
            kind: 'transfer',
            firstLineIndex: depItem.lineIndex,
            firstDirIdx: leg1.dirIdx,
            secondLineIndex: destItem.lineIndex,
            secondDirIdx: leg2.dirIdx,
            transferStopName: hub,
            departureName: depItem.stopName,
            destinationName: destItem.stopName,
          };
        }
      }
    }
  }

  return {
    kind: 'not_found',
    missingDeparture: false,
    missingDestination: false,
  };
}

export const IDFM_LINE_CODES: Record<string, string> = {
  '322': 'C01286',
  '76': 'C01111',
  '122': 'C01151',
  '124': 'C01153',
  '127': 'C01156',
  '129': 'C01158',
};

type ServiceDayType = 'weekday' | 'friday' | 'saturday' | 'sunday';

interface HeadwayBand {
  untilMin: number;
  headwayMin: number;
}

interface DayScheduleProfile {
  firstBusMin: number;
  lastBusMin: number;
  bands: HeadwayBand[];
}

type LineScheduleTable = Record<ServiceDayType, DayScheduleProfile>;

const LINE_SCHEDULES: Record<string, LineScheduleTable> = {
  '322': {
    weekday: {
      firstBusMin: 5 * 60 + 30, // 05:30
      lastBusMin: 24 * 60 + 33, // 00:33
      bands: [
        { untilMin: 7 * 60, headwayMin: 12 },
        { untilMin: 9 * 60 + 30, headwayMin: 8 },
        { untilMin: 16 * 60 + 30, headwayMin: 12 },
        { untilMin: 20 * 60, headwayMin: 8 },
        { untilMin: 22 * 60, headwayMin: 18 },
        { untilMin: 26 * 60, headwayMin: 28 },
      ],
    },
    friday: {
      firstBusMin: 5 * 60 + 30,
      lastBusMin: 25 * 60 + 33, // 01:33
      bands: [
        { untilMin: 7 * 60, headwayMin: 12 },
        { untilMin: 9 * 60 + 30, headwayMin: 8 },
        { untilMin: 16 * 60 + 30, headwayMin: 12 },
        { untilMin: 20 * 60, headwayMin: 8 },
        { untilMin: 22 * 60, headwayMin: 18 },
        { untilMin: 26 * 60, headwayMin: 28 },
      ],
    },
    saturday: {
      firstBusMin: 5 * 60 + 45,
      lastBusMin: 25 * 60 + 33, // 01:33
      bands: [
        { untilMin: 9 * 60, headwayMin: 18 },
        { untilMin: 20 * 60, headwayMin: 15 },
        { untilMin: 22 * 60, headwayMin: 20 },
        { untilMin: 26 * 60, headwayMin: 25 },
      ],
    },
    sunday: {
      firstBusMin: 6 * 60 + 45, // 06:45
      lastBusMin: 24 * 60 + 33, // 00:33
      bands: [
        { untilMin: 10 * 60, headwayMin: 28 },
        { untilMin: 20 * 60, headwayMin: 22 },
        { untilMin: 26 * 60, headwayMin: 32 },
      ],
    },
  },
  '76': {
    weekday: {
      firstBusMin: 5 * 60 + 35,
      lastBusMin: 24 * 60 + 35,
      bands: [
        { untilMin: 7 * 60, headwayMin: 12 },
        { untilMin: 9 * 60 + 30, headwayMin: 7 },
        { untilMin: 16 * 60 + 30, headwayMin: 12 },
        { untilMin: 20 * 60, headwayMin: 8 },
        { untilMin: 22 * 60, headwayMin: 20 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
    friday: {
      firstBusMin: 5 * 60 + 35,
      lastBusMin: 25 * 60 + 15,
      bands: [
        { untilMin: 7 * 60, headwayMin: 12 },
        { untilMin: 9 * 60 + 30, headwayMin: 7 },
        { untilMin: 16 * 60 + 30, headwayMin: 12 },
        { untilMin: 20 * 60, headwayMin: 8 },
        { untilMin: 22 * 60, headwayMin: 20 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
    saturday: {
      firstBusMin: 5 * 60 + 45,
      lastBusMin: 25 * 60 + 15,
      bands: [
        { untilMin: 9 * 60, headwayMin: 16 },
        { untilMin: 20 * 60, headwayMin: 12 },
        { untilMin: 26 * 60, headwayMin: 22 },
      ],
    },
    sunday: {
      firstBusMin: 6 * 60 + 45,
      lastBusMin: 24 * 60 + 30,
      bands: [
        { untilMin: 10 * 60, headwayMin: 24 },
        { untilMin: 20 * 60, headwayMin: 18 },
        { untilMin: 26 * 60, headwayMin: 25 },
      ],
    },
  },
  '122': {
    weekday: {
      firstBusMin: 5 * 60 + 30,
      lastBusMin: 24 * 60 + 35,
      bands: [
        { untilMin: 7 * 60, headwayMin: 12 },
        { untilMin: 9 * 60 + 30, headwayMin: 8 },
        { untilMin: 16 * 60 + 30, headwayMin: 12 },
        { untilMin: 20 * 60, headwayMin: 9 },
        { untilMin: 22 * 60, headwayMin: 20 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
    friday: {
      firstBusMin: 5 * 60 + 30,
      lastBusMin: 25 * 60 + 35,
      bands: [
        { untilMin: 7 * 60, headwayMin: 12 },
        { untilMin: 9 * 60 + 30, headwayMin: 8 },
        { untilMin: 16 * 60 + 30, headwayMin: 12 },
        { untilMin: 20 * 60, headwayMin: 9 },
        { untilMin: 22 * 60, headwayMin: 20 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
    saturday: {
      firstBusMin: 5 * 60 + 45,
      lastBusMin: 25 * 60 + 35,
      bands: [
        { untilMin: 9 * 60, headwayMin: 18 },
        { untilMin: 20 * 60, headwayMin: 14 },
        { untilMin: 26 * 60, headwayMin: 25 },
      ],
    },
    sunday: {
      firstBusMin: 7 * 60,
      lastBusMin: 24 * 60 + 30,
      bands: [
        { untilMin: 10 * 60, headwayMin: 28 },
        { untilMin: 20 * 60, headwayMin: 22 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
  },
  '124': {
    weekday: {
      firstBusMin: 5 * 60 + 35,
      lastBusMin: 24 * 60 + 20,
      bands: [
        { untilMin: 7 * 60, headwayMin: 16 },
        { untilMin: 9 * 60 + 30, headwayMin: 12 },
        { untilMin: 16 * 60 + 30, headwayMin: 16 },
        { untilMin: 20 * 60, headwayMin: 12 },
        { untilMin: 22 * 60, headwayMin: 25 },
        { untilMin: 26 * 60, headwayMin: 35 },
      ],
    },
    friday: {
      firstBusMin: 5 * 60 + 35,
      lastBusMin: 25 * 60 + 7,
      bands: [
        { untilMin: 7 * 60, headwayMin: 16 },
        { untilMin: 9 * 60 + 30, headwayMin: 12 },
        { untilMin: 16 * 60 + 30, headwayMin: 16 },
        { untilMin: 20 * 60, headwayMin: 12 },
        { untilMin: 22 * 60, headwayMin: 25 },
        { untilMin: 26 * 60, headwayMin: 35 },
      ],
    },
    saturday: {
      firstBusMin: 5 * 60 + 40,
      lastBusMin: 25 * 60 + 7,
      bands: [
        { untilMin: 9 * 60, headwayMin: 24 },
        { untilMin: 20 * 60, headwayMin: 20 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
    sunday: {
      firstBusMin: 7 * 60,
      lastBusMin: 24 * 60,
      bands: [
        { untilMin: 10 * 60, headwayMin: 32 },
        { untilMin: 20 * 60, headwayMin: 26 },
        { untilMin: 26 * 60, headwayMin: 35 },
      ],
    },
  },
  '127': {
    weekday: {
      firstBusMin: 5 * 60 + 30,
      lastBusMin: 24 * 60 + 35,
      bands: [
        { untilMin: 7 * 60, headwayMin: 15 },
        { untilMin: 9 * 60 + 30, headwayMin: 10 },
        { untilMin: 16 * 60 + 30, headwayMin: 15 },
        { untilMin: 20 * 60, headwayMin: 10 },
        { untilMin: 22 * 60, headwayMin: 24 },
        { untilMin: 26 * 60, headwayMin: 35 },
      ],
    },
    friday: {
      firstBusMin: 5 * 60 + 30,
      lastBusMin: 25 * 60 + 55,
      bands: [
        { untilMin: 7 * 60, headwayMin: 15 },
        { untilMin: 9 * 60 + 30, headwayMin: 10 },
        { untilMin: 16 * 60 + 30, headwayMin: 15 },
        { untilMin: 20 * 60, headwayMin: 10 },
        { untilMin: 22 * 60, headwayMin: 24 },
        { untilMin: 26 * 60, headwayMin: 35 },
      ],
    },
    saturday: {
      firstBusMin: 5 * 60 + 30,
      lastBusMin: 25 * 60 + 55,
      bands: [
        { untilMin: 9 * 60, headwayMin: 22 },
        { untilMin: 20 * 60, headwayMin: 18 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
    sunday: {
      firstBusMin: 7 * 60,
      lastBusMin: 24 * 60 + 35,
      bands: [
        { untilMin: 10 * 60, headwayMin: 32 },
        { untilMin: 20 * 60, headwayMin: 24 },
        { untilMin: 26 * 60, headwayMin: 38 },
      ],
    },
  },
  '129': {
    weekday: {
      firstBusMin: 5 * 60 + 45,
      lastBusMin: 24 * 60 + 30,
      bands: [
        { untilMin: 7 * 60, headwayMin: 15 },
        { untilMin: 9 * 60 + 30, headwayMin: 10 },
        { untilMin: 16 * 60 + 30, headwayMin: 15 },
        { untilMin: 20 * 60, headwayMin: 11 },
        { untilMin: 22 * 60, headwayMin: 22 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
    friday: {
      firstBusMin: 5 * 60 + 45,
      lastBusMin: 25 * 60 + 30,
      bands: [
        { untilMin: 7 * 60, headwayMin: 15 },
        { untilMin: 9 * 60 + 30, headwayMin: 10 },
        { untilMin: 16 * 60 + 30, headwayMin: 15 },
        { untilMin: 20 * 60, headwayMin: 11 },
        { untilMin: 22 * 60, headwayMin: 22 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
    saturday: {
      firstBusMin: 6 * 60,
      lastBusMin: 25 * 60 + 30,
      bands: [
        { untilMin: 9 * 60, headwayMin: 20 },
        { untilMin: 20 * 60, headwayMin: 16 },
        { untilMin: 26 * 60, headwayMin: 26 },
      ],
    },
    sunday: {
      firstBusMin: 7 * 60,
      lastBusMin: 24 * 60 + 15,
      bands: [
        { untilMin: 10 * 60, headwayMin: 28 },
        { untilMin: 20 * 60, headwayMin: 22 },
        { untilMin: 26 * 60, headwayMin: 30 },
      ],
    },
  },
};

const PARIS_PARTS_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Paris',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false,
});

const PARIS_CLOCK_FORMATTER = new Intl.DateTimeFormat('fr-FR', {
  timeZone: 'Europe/Paris',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

export interface ParisDateParts {
  weekdayIdx: number;
  hour: number;
  minute: number;
  second: number;
  minutesFromMidnight: number;
}

export function getParisDateParts(now: Date): ParisDateParts {
  const parts = PARIS_PARTS_FORMATTER.formatToParts(now);
  let weekdayIdx = now.getDay();
  let hour = now.getHours();
  let minute = now.getMinutes();
  let second = now.getSeconds();

  for (const part of parts) {
    if (part.type === 'weekday' && part.value in WEEKDAY_MAP) {
      weekdayIdx = WEEKDAY_MAP[part.value];
    } else if (part.type === 'hour') {
      const parsed = Number(part.value);
      hour = parsed === 24 ? 0 : parsed;
    } else if (part.type === 'minute') {
      minute = Number(part.value);
    } else if (part.type === 'second') {
      second = Number(part.value);
    }
  }

  return {
    weekdayIdx,
    hour,
    minute,
    second,
    minutesFromMidnight: hour * 60 + minute,
  };
}

export function formatClockTime(dateObj: Date, useAdlam: boolean): string {
  let formatted = PARIS_CLOCK_FORMATTER.format(dateObj);
  if (formatted.startsWith('24:')) {
    formatted = `00:${formatted.slice(3)}`;
  }
  return formatScriptDigits(formatted, useAdlam);
}

function getServiceDayType(weekdayIdx: number): ServiceDayType {
  if (weekdayIdx === 0) return 'sunday';
  if (weekdayIdx === 5) return 'friday';
  if (weekdayIdx === 6) return 'saturday';
  return 'weekday';
}

function getBandHeadway(profile: DayScheduleProfile, serviceMin: number): number {
  for (const band of profile.bands) {
    if (serviceMin < band.untilMin) {
      return band.headwayMin;
    }
  }
  return profile.bands[profile.bands.length - 1]?.headwayMin ?? 20;
}

function generateDayTerminusDepartures(profile: DayScheduleProfile): number[] {
  const departures: number[] = [profile.firstBusMin];
  let cursor = profile.firstBusMin;
  let guard = 0;

  while (cursor < profile.lastBusMin && guard < 200) {
    guard += 1;
    const headway = getBandHeadway(profile, cursor);
    const next = cursor + headway;
    if (next <= profile.lastBusMin) {
      departures.push(next);
      cursor = next;
    } else {
      if (profile.lastBusMin - cursor >= 4) {
        departures.push(profile.lastBusMin);
      }
      break;
    }
  }

  return departures;
}

interface TheoreticalLookup {
  isServiceClosed: boolean;
  headwayMinutes: number;
  nextTerminusDeparture: Date;
  upcomingTerminusDepartures: Date[];
  firstBusAtTerminus: Date;
  lastBusAtTerminus: Date;
}

function resolveTheoreticalDepartures(
  lineNumber: string,
  now: Date,
  depOffsetMin: number,
  delayMinutes: number,
  forceNightMode: boolean,
): TheoreticalLookup {
  const table = LINE_SCHEDULES[lineNumber] ?? LINE_SCHEDULES['322'];
  const paris = getParisDateParts(now);
  const roundedMinuteMs = Math.floor(now.getTime() / 60_000) * 60_000;

  const todayType = getServiceDayType(paris.weekdayIdx);
  const prevType = getServiceDayType((paris.weekdayIdx + 6) % 7);
  const nextType = getServiceDayType((paris.weekdayIdx + 1) % 7);

  const todayProfile = table[todayType];
  const prevProfile = table[prevType];
  const nextProfile = table[nextType];

  const todayList = generateDayTerminusDepartures(todayProfile);
  const prevList = generateDayTerminusDepartures(prevProfile);
  const nextList = generateDayTerminusDepartures(nextProfile);

  const effectiveOffset = depOffsetMin + delayMinutes;

  // Case 1: Early morning (00:00 - 03:59) may belong to yesterday's late-night service
  if (paris.hour < 4) {
    const serviceMin = paris.minutesFromMidnight + 1440;
    const remainingFromPrev = prevList.filter((t) => t + effectiveOffset > serviceMin);

    if (!forceNightMode && remainingFromPrev.length > 0) {
      const headwayMinutes = getBandHeadway(prevProfile, serviceMin);
      const combinedTerminus = [
        ...remainingFromPrev,
        ...todayList.map((t) => t + 1440),
      ].slice(0, 3);

      return {
        isServiceClosed: false,
        headwayMinutes,
        nextTerminusDeparture: new Date(
          roundedMinuteMs + (combinedTerminus[0] - serviceMin) * 60_000,
        ),
        upcomingTerminusDepartures: combinedTerminus.map(
          (t) => new Date(roundedMinuteMs + (t - serviceMin) * 60_000),
        ),
        firstBusAtTerminus: new Date(
          roundedMinuteMs + (prevProfile.firstBusMin - serviceMin) * 60_000,
        ),
        lastBusAtTerminus: new Date(
          roundedMinuteMs + (prevProfile.lastBusMin - serviceMin) * 60_000,
        ),
      };
    }

    // Yesterday's service ended (or forced night): next bus is today's first service
    const upcomingToday = todayList.slice(0, 3);
    return {
      isServiceClosed: true,
      headwayMinutes: getBandHeadway(todayProfile, todayProfile.firstBusMin),
      nextTerminusDeparture: new Date(
        roundedMinuteMs + (upcomingToday[0] - paris.minutesFromMidnight) * 60_000,
      ),
      upcomingTerminusDepartures: upcomingToday.map(
        (t) => new Date(roundedMinuteMs + (t - paris.minutesFromMidnight) * 60_000),
      ),
      firstBusAtTerminus: new Date(
        roundedMinuteMs + (todayProfile.firstBusMin - paris.minutesFromMidnight) * 60_000,
      ),
      lastBusAtTerminus: new Date(
        roundedMinuteMs + (todayProfile.lastBusMin - paris.minutesFromMidnight) * 60_000,
      ),
    };
  }

  // Case 2: Daytime / evening (04:00 - 23:59)
  const serviceMin = paris.minutesFromMidnight;

  // Before first bus of today (e.g. Sunday at 06:10 before 06:45)
  if (!forceNightMode && serviceMin < todayProfile.firstBusMin) {
    const upcomingToday = todayList.slice(0, 3);
    return {
      isServiceClosed: true,
      headwayMinutes: getBandHeadway(todayProfile, todayProfile.firstBusMin),
      nextTerminusDeparture: new Date(
        roundedMinuteMs + (upcomingToday[0] - serviceMin) * 60_000,
      ),
      upcomingTerminusDepartures: upcomingToday.map(
        (t) => new Date(roundedMinuteMs + (t - serviceMin) * 60_000),
      ),
      firstBusAtTerminus: new Date(
        roundedMinuteMs + (todayProfile.firstBusMin - serviceMin) * 60_000,
      ),
      lastBusAtTerminus: new Date(
        roundedMinuteMs + (todayProfile.lastBusMin - serviceMin) * 60_000,
      ),
    };
  }

  const remainingToday = forceNightMode
    ? []
    : todayList.filter((t) => t + effectiveOffset > serviceMin);

  if (remainingToday.length === 0) {
    // After last bus of today (or forced night): show tomorrow's first buses
    const upcomingTomorrow = nextList.slice(0, 3);
    return {
      isServiceClosed: true,
      headwayMinutes: getBandHeadway(nextProfile, nextProfile.firstBusMin),
      nextTerminusDeparture: new Date(
        roundedMinuteMs + (1440 + upcomingTomorrow[0] - serviceMin) * 60_000,
      ),
      upcomingTerminusDepartures: upcomingTomorrow.map(
        (t) => new Date(roundedMinuteMs + (1440 + t - serviceMin) * 60_000),
      ),
      firstBusAtTerminus: new Date(
        roundedMinuteMs + (1440 + nextProfile.firstBusMin - serviceMin) * 60_000,
      ),
      lastBusAtTerminus: new Date(
        roundedMinuteMs + (1440 + nextProfile.lastBusMin - serviceMin) * 60_000,
      ),
    };
  }

  const combinedTerminus = [
    ...remainingToday,
    ...nextList.map((t) => t + 1440),
  ].slice(0, 3);

  return {
    isServiceClosed: false,
    headwayMinutes: getBandHeadway(todayProfile, serviceMin),
    nextTerminusDeparture: new Date(
      roundedMinuteMs + (combinedTerminus[0] - serviceMin) * 60_000,
    ),
    upcomingTerminusDepartures: combinedTerminus.map(
      (t) => new Date(roundedMinuteMs + (t - serviceMin) * 60_000),
    ),
    firstBusAtTerminus: new Date(
      roundedMinuteMs + (todayProfile.firstBusMin - serviceMin) * 60_000,
    ),
    lastBusAtTerminus: new Date(
      roundedMinuteMs + (todayProfile.lastBusMin - serviceMin) * 60_000,
    ),
  };
}

export interface UpcomingBusTrip {
  departureTime: Date;
  arrivalTime: Date;
  waitMinutes: number;
}

export type BusVehicleStatus =
  | 'moving'
  | 'stop_dwell'
  | 'red_light'
  | 'traffic_jam'
  | 'roadworks';

export type ScheduleDataMode = 'live_ratp' | 'theoretical' | 'simulation';

export interface LiveRoadLegGeometry {
  path: LatLngPoint[];
  cumDistancesMeters: number[];
  totalDistanceMeters: number;
  speedSegments?: Array<{ path: LatLngPoint[]; speed: 'NORMAL' | 'SLOW' | 'TRAFFIC_JAM' }>;
}

export interface RealTimeRatpDeparture {
  expectedTime: Date;
  status?: string;
  destinationName?: string;
  vehicleAtStop?: boolean;
  vehicleLocation?: LatLngPoint | null;
}

export interface RealTimeRatpOverride {
  departures: RealTimeRatpDeparture[];
}

export interface ScheduleSnapshot {
  dataSourceMode: ScheduleDataMode;
  liveVehiclePresent: boolean;
  isNightClosure: boolean;
  headwayMinutes: number;
  firstBusAtTerminus: Date;
  lastBusAtTerminus: Date;
  firstBusAtDeparture: Date;
  lastBusAtDeparture: Date;
  nextTerminusDeparture: Date;
  passageAtDeparture: Date;
  waitBeforeArrival: number;
  waitRemainingSeconds: number;
  waitMinutesPart: number;
  waitSecondsPart: number;
  waitProgressRatio: number;
  tripDurationMinutes: number;
  stopsCount: number;
  arrivalAtDestination: Date;
  activeBusStopIdx: number;
  liveBusPosition: LatLngPoint | null;
  liveBusCurrentStopName: string;
  liveBusNextStopName: string;
  liveBusBearingDeg: number;
  liveBusStatus: BusVehicleStatus;
  liveBusSpeedKmh: number;
  upcomingBuses: UpcomingBusTrip[];
}

function interpolateLatLng(a: LatLngPoint, b: LatLngPoint, t: number): LatLngPoint {
  const clamped = Math.max(0, Math.min(1, t));
  return {
    lat: a.lat + (b.lat - a.lat) * clamped,
    lng: a.lng + (b.lng - a.lng) * clamped,
  };
}

function computeBearingDeg(a: LatLngPoint, b: LatLngPoint): number {
  const dLng = b.lng - a.lng;
  const dLat = b.lat - a.lat;
  if (Math.abs(dLng) < 1e-7 && Math.abs(dLat) < 1e-7) return 0;
  const rad = Math.atan2(dLng, dLat);
  return ((rad * 180) / Math.PI + 360) % 360;
}

export function interpolateAlongRoadPath(
  path: LatLngPoint[],
  cumDistancesMeters: number[],
  totalDistanceMeters: number,
  fraction: number,
): { point: LatLngPoint; bearingDeg: number } {
  if (path.length === 0) {
    return { point: { lat: 48.8622, lng: 2.4414 }, bearingDeg: 0 };
  }
  if (path.length === 1 || totalDistanceMeters <= 0) {
    const pt = path[0];
    const bearing = path.length > 1 ? computeBearingDeg(path[0], path[1]) : 0;
    return { point: pt, bearingDeg: bearing };
  }

  const clampedFrac = Math.max(0, Math.min(1, fraction));
  const targetDist = clampedFrac * totalDistanceMeters;

  for (let i = 1; i < cumDistancesMeters.length; i += 1) {
    if (cumDistancesMeters[i] >= targetDist) {
      const prevDist = cumDistancesMeters[i - 1];
      const segLen = Math.max(0.001, cumDistancesMeters[i] - prevDist);
      const localT = (targetDist - prevDist) / segLen;
      const a = path[i - 1];
      const b = path[i];
      return {
        point: interpolateLatLng(a, b, localT),
        bearingDeg: computeBearingDeg(a, b),
      };
    }
  }

  const lastIdx = path.length - 1;
  return {
    point: path[lastIdx],
    bearingDeg: computeBearingDeg(path[lastIdx - 1], path[lastIdx]),
  };
}

export function detectTrafficSpeedOnLeg(
  leg: LiveRoadLegGeometry | undefined,
  fraction: number,
): 'NORMAL' | 'SLOW' | 'TRAFFIC_JAM' {
  if (!leg || !leg.speedSegments || leg.speedSegments.length === 0) {
    return 'NORMAL';
  }
  if (leg.speedSegments.length === 1) {
    return leg.speedSegments[0].speed;
  }
  const idx = Math.min(
    leg.speedSegments.length - 1,
    Math.max(0, Math.floor(fraction * leg.speedSegments.length)),
  );
  return leg.speedSegments[idx].speed;
}

export function getInitialBusProgressMin(
  now: Date,
  direction: BusDirection,
  departureStopIdx: number,
  delayMinutes: number,
  lineNumber = '322',
): number {
  const stops = direction.stops;
  const safeDepIdx = Math.min(Math.max(0, departureStopIdx), Math.max(0, stops.length - 2));
  const depStop = stops[safeDepIdx];
  const lookup = resolveTheoreticalDepartures(
    lineNumber,
    now,
    depStop.offsetMin,
    delayMinutes,
    false,
  );
  const totalRouteMin = Math.max(1, stops[stops.length - 1].offsetMin);
  let elapsed = (now.getTime() - lookup.nextTerminusDeparture.getTime()) / 60_000 - delayMinutes * 0.35;
  if (elapsed < 0) {
    elapsed = Math.min(
      Math.max(0.5, safeDepIdx > 0 ? stops[safeDepIdx].offsetMin - 2.5 : 1.5),
      totalRouteMin - 1,
    );
  }
  return Math.max(0, Math.min(totalRouteMin - 0.1, elapsed));
}

function positionBusAtRouteTime(
  stops: BusStop[],
  progressMin: number,
  roadLegs?: LiveRoadLegGeometry[],
): {
  activeBusStopIdx: number;
  liveBusPosition: LatLngPoint;
  liveBusCurrentStopName: string;
  liveBusNextStopName: string;
  liveBusBearingDeg: number;
} {
  let segIdx = 0;
  for (let i = 0; i < stops.length - 1; i += 1) {
    if (progressMin >= stops[i].offsetMin && progressMin <= stops[i + 1].offsetMin) {
      segIdx = i;
      break;
    }
    if (progressMin > stops[i + 1].offsetMin) {
      segIdx = i;
    }
  }

  const fromStop = stops[segIdx];
  const toStop = stops[Math.min(segIdx + 1, stops.length - 1)];
  const segSpanMin = Math.max(0.25, toStop.offsetMin - fromStop.offsetMin);
  const segFraction = Math.max(0, Math.min(1, (progressMin - fromStop.offsetMin) / segSpanMin));

  const roadLeg = roadLegs?.[segIdx];
  if (roadLeg && roadLeg.path.length >= 2) {
    const interp = interpolateAlongRoadPath(
      roadLeg.path,
      roadLeg.cumDistancesMeters,
      roadLeg.totalDistanceMeters,
      segFraction,
    );
    return {
      activeBusStopIdx: segIdx,
      liveBusPosition: interp.point,
      liveBusCurrentStopName: fromStop.name,
      liveBusNextStopName: toStop.name,
      liveBusBearingDeg: interp.bearingDeg,
    };
  }

  const fromCoord = getStopCoordinate(fromStop.name);
  const toCoord = getStopCoordinate(toStop.name);
  return {
    activeBusStopIdx: segIdx,
    liveBusPosition: interpolateLatLng(fromCoord, toCoord, segFraction),
    liveBusCurrentStopName: fromStop.name,
    liveBusNextStopName: toStop.name,
    liveBusBearingDeg: computeBearingDeg(fromCoord, toCoord),
  };
}

export function computeScheduleSnapshot(
  now: Date,
  direction: BusDirection,
  departureStopIdx: number,
  destinationStopIdx: number,
  delayMinutes: number,
  forceNightMode = false,
  statefulOverride?: {
    busRouteTimeMin: number;
    busStatus: BusVehicleStatus;
    roadLegs?: LiveRoadLegGeometry[];
    trafficSpeedOnSegment?: 'NORMAL' | 'SLOW' | 'TRAFFIC_JAM';
  },
  lineNumber = '322',
  realTimeRatpOverride?: RealTimeRatpOverride | null,
  liveRoadLegs?: LiveRoadLegGeometry[],
): ScheduleSnapshot {
  const stops = direction.stops;
  const safeDepIdx = Math.min(Math.max(0, departureStopIdx), Math.max(0, stops.length - 2));
  const safeDestIdx = Math.min(
    Math.max(safeDepIdx + 1, destinationStopIdx),
    stops.length - 1,
  );

  const depStop = stops[safeDepIdx];
  const destStop = stops[safeDestIdx];

  const theoretical = resolveTheoreticalDepartures(
    lineNumber,
    now,
    depStop.offsetMin,
    delayMinutes,
    forceNightMode,
  );

  const isNightClosure = theoretical.isServiceClosed;
  const headwayMinutes = theoretical.headwayMinutes;
  const nextTerminusDeparture = theoretical.nextTerminusDeparture;

  const baseTravelMin = destStop.offsetMin - depStop.offsetMin;
  const delayFactor = delayMinutes > 0 ? Math.max(1, Math.round(delayMinutes * 0.4)) : 0;
  const tripDurationMinutes = baseTravelMin + delayFactor;
  const stopsCount = safeDestIdx - safeDepIdx;

  // Determine real-time RATP vs Simulation vs Honest Theoretical mode
  const validLiveDepartures =
    !forceNightMode && realTimeRatpOverride && realTimeRatpOverride.departures.length > 0
      ? realTimeRatpOverride.departures
          .filter((d) => d.expectedTime.getTime() > now.getTime() - 15_000)
          .sort((a, b) => a.expectedTime.getTime() - b.expectedTime.getTime())
      : [];

  const dataSourceMode: ScheduleDataMode = statefulOverride
    ? 'simulation'
    : validLiveDepartures.length > 0
      ? 'live_ratp'
      : 'theoretical';

  let activeBusStopIdx = -1;
  let liveBusPosition: LatLngPoint | null = null;
  let liveBusCurrentStopName = stops[0].name;
  let liveBusNextStopName = stops[Math.min(1, stops.length - 1)].name;
  let liveBusBearingDeg = 0;
  let liveBusStatus: BusVehicleStatus = statefulOverride?.busStatus ?? 'moving';
  let liveBusSpeedKmh = 0;
  let liveVehiclePresent = false;

  let waitRemainingSeconds: number;
  let passageAtDeparture: Date;

  if (dataSourceMode === 'live_ratp' && validLiveDepartures.length > 0) {
    const nextReal = validLiveDepartures[0];
    passageAtDeparture = nextReal.expectedTime;
    const remainingMs = Math.max(0, passageAtDeparture.getTime() - now.getTime());
    waitRemainingSeconds = Math.ceil(remainingMs / 1_000);

    const remainingMin = waitRemainingSeconds / 60;
    const estimatedRouteMin = depStop.offsetMin - remainingMin;
    if (nextReal.vehicleLocation) {
      liveBusPosition = nextReal.vehicleLocation;
      liveVehiclePresent = true;
      activeBusStopIdx = safeDepIdx;
      liveBusCurrentStopName = depStop.name;
      liveBusNextStopName = depStop.name;
      liveBusStatus = nextReal.vehicleAtStop || waitRemainingSeconds <= 35 ? 'stop_dwell' : 'moving';
      liveBusSpeedKmh = liveBusStatus === 'stop_dwell' ? 0 : 22;
    } else if (
      stops.length >= 2 &&
      estimatedRouteMin >= -0.25 &&
      estimatedRouteMin <= stops[stops.length - 1].offsetMin
    ) {
      const clampedMin = Math.max(0, estimatedRouteMin);
      const pos = positionBusAtRouteTime(
        stops,
        clampedMin,
        statefulOverride?.roadLegs ?? liveRoadLegs,
      );
      activeBusStopIdx = pos.activeBusStopIdx;
      liveBusPosition = pos.liveBusPosition;
      liveBusCurrentStopName = pos.liveBusCurrentStopName;
      liveBusNextStopName = pos.liveBusNextStopName;
      liveBusBearingDeg = pos.liveBusBearingDeg;
      liveVehiclePresent = true;
      liveBusStatus = nextReal.vehicleAtStop || waitRemainingSeconds <= 35 ? 'stop_dwell' : 'moving';
      liveBusSpeedKmh = liveBusStatus === 'stop_dwell' ? 0 : 22;
    }
  } else if (isNightClosure) {
    passageAtDeparture = addMinutes(nextTerminusDeparture, depStop.offsetMin);
    const remainingMs = Math.max(0, passageAtDeparture.getTime() - now.getTime());
    waitRemainingSeconds = Math.ceil(remainingMs / 1_000);
    liveBusStatus = 'stop_dwell';
    liveBusSpeedKmh = 0;
    liveVehiclePresent = false;
  } else if (dataSourceMode === 'simulation' && statefulOverride && stops.length >= 2) {
    const totalRouteMin = Math.max(1, stops[stops.length - 1].offsetMin);
    const progressMin = Math.max(0, Math.min(totalRouteMin - 0.01, statefulOverride.busRouteTimeMin));

    let remainingMinToDep: number;
    if (progressMin <= depStop.offsetMin) {
      remainingMinToDep = depStop.offsetMin - progressMin;
    } else {
      remainingMinToDep = Math.max(0.2, headwayMinutes - (progressMin - depStop.offsetMin));
    }

    const effectiveDelaySec = delayMinutes * 60;
    const rawWaitSec = Math.ceil(remainingMinToDep * 60 + effectiveDelaySec * 0.5);
    waitRemainingSeconds = Math.max(0, rawWaitSec);
    passageAtDeparture = new Date(now.getTime() + waitRemainingSeconds * 1_000);

    const pos = positionBusAtRouteTime(stops, progressMin, statefulOverride.roadLegs);
    activeBusStopIdx = pos.activeBusStopIdx;
    liveBusPosition = pos.liveBusPosition;
    liveBusCurrentStopName = pos.liveBusCurrentStopName;
    liveBusNextStopName = pos.liveBusNextStopName;
    liveBusBearingDeg = pos.liveBusBearingDeg;
    liveVehiclePresent = true;

    if (
      liveBusStatus === 'red_light' ||
      liveBusStatus === 'roadworks' ||
      liveBusStatus === 'stop_dwell' ||
      liveBusStatus === 'traffic_jam'
    ) {
      liveBusSpeedKmh =
        liveBusStatus === 'traffic_jam' && statefulOverride.trafficSpeedOnSegment === 'SLOW'
          ? 7
          : 0;
    } else if (statefulOverride.trafficSpeedOnSegment === 'TRAFFIC_JAM') {
      liveBusSpeedKmh = 4;
    } else if (statefulOverride.trafficSpeedOnSegment === 'SLOW') {
      liveBusSpeedKmh = 11;
    } else {
      liveBusSpeedKmh = 24;
    }
  } else {
    // Honest theoretical timetable mode: no fake bus marker, no fake live GPS speed
    passageAtDeparture = addMinutes(nextTerminusDeparture, depStop.offsetMin + delayMinutes);
    const remainingMs = Math.max(0, passageAtDeparture.getTime() - now.getTime());
    waitRemainingSeconds = Math.ceil(remainingMs / 1_000);
    liveVehiclePresent = false;
    liveBusPosition = null;
    activeBusStopIdx = -1;
    liveBusSpeedKmh = 0;
  }

  const waitMinutesPart = Math.floor(waitRemainingSeconds / 60);
  const waitSecondsPart = waitRemainingSeconds % 60;
  const waitBeforeArrival = Math.max(0, Math.round(waitRemainingSeconds / 60));
  const headwaySeconds = Math.max(60, headwayMinutes * 60);
  const waitProgressRatio = isNightClosure
    ? 0
    : Math.max(0, Math.min(1, 1 - waitRemainingSeconds / headwaySeconds));

  const arrivalAtDestination = addMinutes(passageAtDeparture, tripDurationMinutes);

  let upcomingBuses: UpcomingBusTrip[];
  if (dataSourceMode === 'live_ratp' && validLiveDepartures.length > 0) {
    upcomingBuses = validLiveDepartures.slice(0, 3).map((dep) => {
      const wait = Math.max(0, Math.round((dep.expectedTime.getTime() - now.getTime()) / 60_000));
      return {
        departureTime: dep.expectedTime,
        arrivalTime: addMinutes(dep.expectedTime, tripDurationMinutes),
        waitMinutes: wait,
      };
    });
  } else {
    upcomingBuses = theoretical.upcomingTerminusDepartures.slice(0, 3).map((termDep, slotOffset) => {
      if (slotOffset === 0 && !isNightClosure) {
        return {
          departureTime: passageAtDeparture,
          arrivalTime: arrivalAtDestination,
          waitMinutes: waitBeforeArrival,
        };
      }
      const depTime = addMinutes(termDep, depStop.offsetMin + (isNightClosure ? 0 : delayMinutes));
      const arrTime = addMinutes(depTime, tripDurationMinutes);
      const wait = Math.max(0, Math.round((depTime.getTime() - now.getTime()) / 60_000));
      return {
        departureTime: depTime,
        arrivalTime: arrTime,
        waitMinutes: wait,
      };
    });
  }

  return {
    dataSourceMode,
    liveVehiclePresent,
    isNightClosure,
    headwayMinutes,
    firstBusAtTerminus: theoretical.firstBusAtTerminus,
    lastBusAtTerminus: theoretical.lastBusAtTerminus,
    firstBusAtDeparture: addMinutes(theoretical.firstBusAtTerminus, depStop.offsetMin),
    lastBusAtDeparture: addMinutes(theoretical.lastBusAtTerminus, depStop.offsetMin),
    nextTerminusDeparture,
    passageAtDeparture,
    waitBeforeArrival,
    waitRemainingSeconds,
    waitMinutesPart,
    waitSecondsPart,
    waitProgressRatio,
    tripDurationMinutes,
    stopsCount,
    arrivalAtDestination,
    activeBusStopIdx,
    liveBusPosition,
    liveBusCurrentStopName,
    liveBusNextStopName,
    liveBusBearingDeg,
    liveBusStatus,
    liveBusSpeedKmh,
    upcomingBuses,
  };
}


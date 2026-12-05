export interface BusStop {
  name: string;
  offsetMin: number;
  connections: string[];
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
          { name: 'Mairie de Montreuil', offsetMin: 0, connections: ['M 9', '76', '102', '115', '121', '124', '127', '129', 'N16', 'N34'] },
          { name: 'Place François Mitterrand', offsetMin: 1, connections: ['76', '129'] },
          { name: 'Victor Beausse', offsetMin: 2, connections: ['76'] },
          { name: 'Berlioz', offsetMin: 3, connections: ['76'] },
          { name: 'Alexandre Dumas', offsetMin: 6, connections: ['76'] },
          { name: 'Trois Communes', offsetMin: 8, connections: ['76', '129', '301'] },
          { name: 'Fort de Noisy', offsetMin: 10, connections: ['301'] },
          { name: 'Danton', offsetMin: 12, connections: [] },
          { name: 'Rue du Parc - Vaillant-Couturier', offsetMin: 14, connections: ['245', '301'] },
          { name: 'Avenue de Bobigny', offsetMin: 16, connections: ['245', '301'] },
          { name: 'La Folie', offsetMin: 18, connections: ['301'] },
          { name: 'Jean Jaurès', offsetMin: 20, connections: ['N45'] },
          { name: 'Karl Marx', offsetMin: 22, connections: ['N45'] },
          { name: 'Bobigny - Pablo Picasso', offsetMin: 25, connections: ['M 5', 'T 1', 'RER E', '146', '148', '234'] },
        ],
      },
      {
        origin: 'Bobigny - Pablo Picasso',
        headsign: 'Mairie de Montreuil',
        stops: [
          { name: 'Bobigny - Pablo Picasso', offsetMin: 0, connections: ['M 5', 'T 1', 'RER E', '146', '148', '234'] },
          { name: 'Karl Marx', offsetMin: 3, connections: ['N45'] },
          { name: 'Jean Jaurès', offsetMin: 5, connections: ['N45'] },
          { name: 'La Folie', offsetMin: 6, connections: ['301'] },
          { name: 'Avenue de Bobigny', offsetMin: 7, connections: ['245', '301'] },
          { name: 'Rue du Parc - Vaillant-Couturier', offsetMin: 9, connections: ['245', '301'] },
          { name: 'Danton', offsetMin: 11, connections: [] },
          { name: 'Fort de Noisy', offsetMin: 13, connections: ['301'] },
          { name: 'Trois Communes', offsetMin: 15, connections: ['76', '129', '301'] },
          { name: 'Alexandre Dumas', offsetMin: 17, connections: ['76'] },
          { name: 'Berlioz', offsetMin: 20, connections: ['76'] },
          { name: 'Victor Beausse', offsetMin: 21, connections: ['76'] },
          { name: 'Place François Mitterrand', offsetMin: 22, connections: ['76', '129'] },
          { name: 'Mairie de Montreuil', offsetMin: 24, connections: ['M 9', '76', '102', '115', '121', '124', '127', '129', 'N16', 'N34'] },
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
          { name: 'Mairie de Montreuil', offsetMin: 0, connections: ['M 9', '102', '115', '121', '124', '127', '129', '322', 'N16', 'N34'] },
          { name: 'Place François Mitterrand', offsetMin: 2, connections: ['129', '322'] },
          { name: 'Victor Beausse', offsetMin: 3, connections: ['322'] },
          { name: 'Berlioz', offsetMin: 5, connections: ['322'] },
          { name: 'Alexandre Dumas', offsetMin: 7, connections: ['322'] },
          { name: 'Trois Communes', offsetMin: 9, connections: ['129', '301', '322'] },
          { name: 'Fernand Lamaze', offsetMin: 11, connections: [] },
          { name: 'Rue de Romainville', offsetMin: 13, connections: ['129'] },
          { name: 'Montreuil - Hôpital', offsetMin: 15, connections: ['M 11', '102', '129', '301'] },
        ],
      },
      {
        origin: 'Montreuil - Hôpital',
        headsign: 'Mairie de Montreuil',
        stops: [
          { name: 'Montreuil - Hôpital', offsetMin: 0, connections: ['M 11', '102', '129', '301'] },
          { name: 'Rue de Romainville', offsetMin: 2, connections: ['129'] },
          { name: 'Fernand Lamaze', offsetMin: 4, connections: [] },
          { name: 'Trois Communes', offsetMin: 6, connections: ['129', '301', '322'] },
          { name: 'Alexandre Dumas', offsetMin: 8, connections: ['322'] },
          { name: 'Berlioz', offsetMin: 10, connections: ['322'] },
          { name: 'Victor Beausse', offsetMin: 11, connections: ['322'] },
          { name: 'Place François Mitterrand', offsetMin: 13, connections: ['129', '322'] },
          { name: 'Mairie de Montreuil', offsetMin: 15, connections: ['M 9', '102', '115', '121', '124', '127', '129', '322', 'N16', 'N34'] },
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
          { name: 'Bagnolet - Gallieni', offsetMin: 0, connections: ['M 3', '76', '102', '115', '318'] },
          { name: 'Porte de Bagnolet', offsetMin: 3, connections: ['M 3', 'T 3b', '76', '102', '115'] },
          { name: 'Croix de Chavaux', offsetMin: 8, connections: ['M 9', '102', '115', '127'] },
          { name: 'Robespierre', offsetMin: 11, connections: ['M 9'] },
          { name: 'Vincennes RER', offsetMin: 15, connections: ['RER A', '115', '118', '124', '215', '318'] },
          { name: 'Gare de Val de Fontenay', offsetMin: 24, connections: ['RER A', 'RER E', '116', '118', '124', '301'] },
        ],
      },
      {
        origin: 'Gare de Val de Fontenay',
        headsign: 'Bagnolet - Gallieni',
        stops: [
          { name: 'Gare de Val de Fontenay', offsetMin: 0, connections: ['RER A', 'RER E', '116', '118', '124', '301'] },
          { name: 'Vincennes RER', offsetMin: 9, connections: ['RER A', '115', '118', '124', '215', '318'] },
          { name: 'Robespierre', offsetMin: 13, connections: ['M 9'] },
          { name: 'Croix de Chavaux', offsetMin: 16, connections: ['M 9', '102', '115', '127'] },
          { name: 'Porte de Bagnolet', offsetMin: 21, connections: ['M 3', 'T 3b', '76', '102', '115'] },
          { name: 'Bagnolet - Gallieni', offsetMin: 24, connections: ['M 3', '76', '102', '115', '318'] },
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
          { name: 'Montreuil - Boissière - Acacia', offsetMin: 0, connections: ['102', '116', '202'] },
          { name: 'La Noue', offsetMin: 4, connections: [] },
          { name: 'Mairie de Montreuil', offsetMin: 8, connections: ['M 9', '76', '102', '115', '121', '127', '129', '322'] },
          { name: 'Bérault', offsetMin: 13, connections: ['M 1', '115', '215', '318'] },
          { name: 'Château de Vincennes', offsetMin: 16, connections: ['M 1', 'RER A', '56', '112', '115', '118', '121', '215', '318'] },
        ],
      },
      {
        origin: 'Château de Vincennes',
        headsign: 'Montreuil - Boissière - Acacia',
        stops: [
          { name: 'Château de Vincennes', offsetMin: 0, connections: ['M 1', 'RER A', '56', '112', '115', '118', '121', '215', '318'] },
          { name: 'Bérault', offsetMin: 3, connections: ['M 1', '115', '215', '318'] },
          { name: 'Mairie de Montreuil', offsetMin: 8, connections: ['M 9', '76', '102', '115', '121', '127', '129', '322'] },
          { name: 'La Noue', offsetMin: 12, connections: [] },
          { name: 'Montreuil - Boissière - Acacia', offsetMin: 16, connections: ['102', '116', '202'] },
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
          { name: 'Croix de Chavaux', offsetMin: 0, connections: ['M 9', '102', '115', '122'] },
          { name: 'Mairie de Montreuil', offsetMin: 3, connections: ['M 9', '76', '102', '115', '121', '124', '129', '322'] },
          { name: 'Marche de Montreuil', offsetMin: 7, connections: [] },
          { name: 'Fontenay-sous-Bois RER', offsetMin: 14, connections: ['RER A', '124'] },
          { name: 'Neuilly-sur-Marne - Place de la Résistance', offsetMin: 28, connections: ['113', '203'] },
        ],
      },
      {
        origin: 'Neuilly-sur-Marne - Place de la Résistance',
        headsign: 'Croix de Chavaux',
        stops: [
          { name: 'Neuilly-sur-Marne - Place de la Résistance', offsetMin: 0, connections: ['113', '203'] },
          { name: 'Fontenay-sous-Bois RER', offsetMin: 14, connections: ['RER A', '124'] },
          { name: 'Marche de Montreuil', offsetMin: 21, connections: [] },
          { name: 'Mairie de Montreuil', offsetMin: 25, connections: ['M 9', '76', '102', '115', '121', '124', '129', '322'] },
          { name: 'Croix de Chavaux', offsetMin: 28, connections: ['M 9', '102', '115', '122'] },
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
          { name: 'Mairie de Montreuil', offsetMin: 0, connections: ['M 9', '76', '102', '115', '121', '124', '127', '322'] },
          { name: 'Place François Mitterrand', offsetMin: 1, connections: ['76', '322'] },
          { name: 'Trois Communes', offsetMin: 4, connections: ['76', '301', '322'] },
          { name: 'Jean Moulin', offsetMin: 6, connections: ['76'] },
          { name: 'Aristide Briand', offsetMin: 9, connections: ['102', '121'] },
          { name: 'Romainville - Vassou', offsetMin: 14, connections: ['105', '318'] },
        ],
      },
      {
        origin: 'Romainville - Vassou',
        headsign: 'Mairie de Montreuil',
        stops: [
          { name: 'Romainville - Vassou', offsetMin: 0, connections: ['105', '318'] },
          { name: 'Aristide Briand', offsetMin: 5, connections: ['102', '121'] },
          { name: 'Jean Moulin', offsetMin: 8, connections: ['76'] },
          { name: 'Trois Communes', offsetMin: 10, connections: ['76', '301', '322'] },
          { name: 'Place François Mitterrand', offsetMin: 13, connections: ['76', '322'] },
          { name: 'Mairie de Montreuil', offsetMin: 14, connections: ['M 9', '76', '102', '115', '121', '124', '127', '322'] },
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

export function formatClockTime(dateObj: Date, useAdlam: boolean): string {
  const hh = String(dateObj.getHours()).padStart(2, '0');
  const mm = String(dateObj.getMinutes()).padStart(2, '0');
  return formatScriptDigits(`${hh}:${mm}`, useAdlam);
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

export interface LiveRoadLegGeometry {
  path: LatLngPoint[];
  cumDistancesMeters: number[];
  totalDistanceMeters: number;
  speedSegments?: Array<{ path: LatLngPoint[]; speed: 'NORMAL' | 'SLOW' | 'TRAFFIC_JAM' }>;
}

export interface ScheduleSnapshot {
  isNightClosure: boolean;
  headwayMinutes: number;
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
): number {
  const stops = direction.stops;
  const safeDepIdx = Math.min(Math.max(0, departureStopIdx), Math.max(0, stops.length - 2));
  const depStop = stops[safeDepIdx];
  const hour = now.getHours();
  const min = now.getMinutes();
  const headwayMinutes = hour >= 7 && hour <= 19 ? 10 : 15;

  const baseMinute = new Date(now);
  baseMinute.setSeconds(0, 0);
  const minsToNextSlot = headwayMinutes - (min % headwayMinutes);
  const futureTerminusSlot = addMinutes(baseMinute, minsToNextSlot);

  const depTotalOffsetMs = (depStop.offsetMin + delayMinutes) * 60_000;
  let candidate = futureTerminusSlot;
  for (let step = 1; step <= 6; step += 1) {
    const earlier = addMinutes(futureTerminusSlot, -step * headwayMinutes);
    if (earlier.getTime() + depTotalOffsetMs > now.getTime()) {
      candidate = earlier;
    } else {
      break;
    }
  }

  const totalRouteMin = Math.max(1, stops[stops.length - 1].offsetMin);
  let elapsed = (now.getTime() - candidate.getTime()) / 60_000 - delayMinutes * 0.35;
  if (elapsed < 0) {
    // Bus hasn't departed terminus yet for this slot: place active preceding bus on the route
    elapsed = Math.min(Math.max(0.5, safeDepIdx > 0 ? stops[safeDepIdx].offsetMin - 2.5 : 1.5), totalRouteMin - 1);
  }
  return Math.max(0, Math.min(totalRouteMin - 0.1, elapsed));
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
): ScheduleSnapshot {
  const hour = now.getHours();
  const min = now.getMinutes();
  const stops = direction.stops;

  const isNightClosure =
    forceNightMode ||
    (hour === 0 && min >= 30) ||
    (hour >= 1 && hour < 5) ||
    (hour === 5 && min < 30);

  const headwayMinutes = hour >= 7 && hour <= 19 ? 10 : 15;

  const safeDepIdx = Math.min(Math.max(0, departureStopIdx), Math.max(0, stops.length - 2));
  const safeDestIdx = Math.min(
    Math.max(safeDepIdx + 1, destinationStopIdx),
    stops.length - 1,
  );

  const depStop = stops[safeDepIdx];
  const destStop = stops[safeDestIdx];

  const baseMinute = new Date(now);
  baseMinute.setSeconds(0, 0);

  let nextTerminusDeparture: Date;

  if (isNightClosure) {
    nextTerminusDeparture = new Date(baseMinute);
    nextTerminusDeparture.setHours(5, 30, 0, 0);
    if (hour >= 12) {
      nextTerminusDeparture.setDate(nextTerminusDeparture.getDate() + 1);
    }
  } else {
    const minsToNextSlot = headwayMinutes - (min % headwayMinutes);
    const futureTerminusSlot = addMinutes(baseMinute, minsToNextSlot);

    const depTotalOffsetMs = (depStop.offsetMin + delayMinutes) * 60_000;
    let candidate = futureTerminusSlot;
    for (let step = 1; step <= 6; step += 1) {
      const earlier = addMinutes(futureTerminusSlot, -step * headwayMinutes);
      if (earlier.getTime() + depTotalOffsetMs > now.getTime()) {
        candidate = earlier;
      } else {
        break;
      }
    }
    nextTerminusDeparture = candidate;
  }

  const baseTravelMin = destStop.offsetMin - depStop.offsetMin;
  const delayFactor = delayMinutes > 0 ? Math.max(1, Math.round(delayMinutes * 0.4)) : 0;
  const tripDurationMinutes = baseTravelMin + delayFactor;
  const stopsCount = safeDestIdx - safeDepIdx;

  // Determine live bus progress along the route
  let activeBusStopIdx = 0;
  let liveBusPosition: LatLngPoint | null = null;
  let liveBusCurrentStopName = stops[0].name;
  let liveBusNextStopName = stops[Math.min(1, stops.length - 1)].name;
  let liveBusBearingDeg = 0;
  let liveBusStatus: BusVehicleStatus = statefulOverride?.busStatus ?? 'moving';
  let liveBusSpeedKmh = 22;

  let waitRemainingSeconds: number;
  let passageAtDeparture: Date;

  if (isNightClosure) {
    passageAtDeparture = addMinutes(nextTerminusDeparture, depStop.offsetMin);
    const remainingMs = Math.max(0, passageAtDeparture.getTime() - now.getTime());
    waitRemainingSeconds = Math.ceil(remainingMs / 1_000);
    liveBusStatus = 'stop_dwell';
    liveBusSpeedKmh = 0;
  } else if (statefulOverride && stops.length >= 2) {
    const totalRouteMin = Math.max(1, stops[stops.length - 1].offsetMin);
    const progressMin = Math.max(0, Math.min(totalRouteMin - 0.01, statefulOverride.busRouteTimeMin));

    // Remaining time from current bus position to departureStop
    let remainingMinToDep: number;
    if (progressMin <= depStop.offsetMin) {
      remainingMinToDep = depStop.offsetMin - progressMin;
    } else {
      // Bus just passed departureStop: next bus is headwayMinutes behind
      remainingMinToDep = Math.max(0.2, headwayMinutes - (progressMin - depStop.offsetMin));
    }

    // Account for traffic/stoppage delay multiplier on remaining time
    const effectiveDelaySec = delayMinutes * 60;
    const rawWaitSec = Math.ceil(remainingMinToDep * 60 + effectiveDelaySec * 0.5);
    waitRemainingSeconds = Math.max(0, rawWaitSec);
    passageAtDeparture = new Date(now.getTime() + waitRemainingSeconds * 1_000);

    // Find segment on the route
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

    const roadLeg = statefulOverride.roadLegs?.[segIdx];
    if (roadLeg && roadLeg.path.length >= 2) {
      const interp = interpolateAlongRoadPath(
        roadLeg.path,
        roadLeg.cumDistancesMeters,
        roadLeg.totalDistanceMeters,
        segFraction,
      );
      liveBusPosition = interp.point;
      liveBusBearingDeg = interp.bearingDeg;
    } else {
      const fromCoord = getStopCoordinate(fromStop.name);
      const toCoord = getStopCoordinate(toStop.name);
      liveBusPosition = interpolateLatLng(fromCoord, toCoord, segFraction);
      liveBusBearingDeg = computeBearingDeg(fromCoord, toCoord);
    }

    activeBusStopIdx = segIdx;
    liveBusCurrentStopName = fromStop.name;
    liveBusNextStopName = toStop.name;

    if (
      liveBusStatus === 'red_light' ||
      liveBusStatus === 'roadworks' ||
      liveBusStatus === 'stop_dwell' ||
      liveBusStatus === 'traffic_jam'
    ) {
      liveBusSpeedKmh = liveBusStatus === 'traffic_jam' && statefulOverride.trafficSpeedOnSegment === 'SLOW' ? 7 : 0;
    } else if (statefulOverride.trafficSpeedOnSegment === 'TRAFFIC_JAM') {
      liveBusSpeedKmh = 4;
    } else if (statefulOverride.trafficSpeedOnSegment === 'SLOW') {
      liveBusSpeedKmh = 11;
    } else {
      liveBusSpeedKmh = 24;
    }
  } else {
    passageAtDeparture = addMinutes(nextTerminusDeparture, depStop.offsetMin + delayMinutes);
    const remainingMs = Math.max(0, passageAtDeparture.getTime() - now.getTime());
    waitRemainingSeconds = Math.ceil(remainingMs / 1_000);

    if (stops.length >= 2) {
      const totalRouteDurationMin = Math.max(1, stops[stops.length - 1].offsetMin + delayMinutes);
      const delayScale =
        stops[stops.length - 1].offsetMin > 0
          ? totalRouteDurationMin / stops[stops.length - 1].offsetMin
          : 1;

      let elapsedMin = (now.getTime() - nextTerminusDeparture.getTime()) / 60_000;
      if (elapsedMin < 0) {
        elapsedMin = ((elapsedMin % headwayMinutes) + headwayMinutes) % headwayMinutes;
      }
      const effectiveProgressMin = Math.min(totalRouteDurationMin - 0.01, Math.max(0, elapsedMin));

      let segIdx = 0;
      for (let i = 0; i < stops.length - 1; i += 1) {
        const startTimeMin = stops[i].offsetMin * delayScale;
        const endTimeMin = stops[i + 1].offsetMin * delayScale;
        if (effectiveProgressMin >= startTimeMin && effectiveProgressMin <= endTimeMin) {
          segIdx = i;
          break;
        }
        if (effectiveProgressMin > endTimeMin) {
          segIdx = i;
        }
      }

      const fromStop = stops[segIdx];
      const toStop = stops[Math.min(segIdx + 1, stops.length - 1)];
      const segStartMin = fromStop.offsetMin * delayScale;
      const segEndMin = toStop.offsetMin * delayScale;
      const segSpanMin = Math.max(0.25, segEndMin - segStartMin);
      const segFraction = Math.max(0, Math.min(1, (effectiveProgressMin - segStartMin) / segSpanMin));

      const fromCoord = getStopCoordinate(fromStop.name);
      const toCoord = getStopCoordinate(toStop.name);

      activeBusStopIdx = segIdx;
      liveBusPosition = interpolateLatLng(fromCoord, toCoord, segFraction);
      liveBusCurrentStopName = fromStop.name;
      liveBusNextStopName = toStop.name;
      liveBusBearingDeg = computeBearingDeg(fromCoord, toCoord);
    }
  }

  const waitMinutesPart = Math.floor(waitRemainingSeconds / 60);
  const waitSecondsPart = waitRemainingSeconds % 60;
  const waitBeforeArrival = Math.max(0, Math.round(waitRemainingSeconds / 60));
  const headwaySeconds = headwayMinutes * 60;
  const waitProgressRatio = isNightClosure
    ? 0
    : Math.max(0, Math.min(1, 1 - waitRemainingSeconds / headwaySeconds));

  const arrivalAtDestination = addMinutes(passageAtDeparture, tripDurationMinutes);

  const upcomingBuses: UpcomingBusTrip[] = [0, 1, 2].map((slotOffset) => {
    if (slotOffset === 0 && !isNightClosure) {
      return {
        departureTime: passageAtDeparture,
        arrivalTime: arrivalAtDestination,
        waitMinutes: waitBeforeArrival,
      };
    }
    const slotDelay = slotOffset === 0 ? delayMinutes : Math.max(0, delayMinutes - slotOffset * 2);
    const slotDuration = baseTravelMin + (slotDelay > 0 ? Math.max(1, Math.round(slotDelay * 0.4)) : 0);
    const depTime = addMinutes(passageAtDeparture, slotOffset * headwayMinutes);
    const arrTime = addMinutes(depTime, slotDuration);
    const wait = Math.max(0, Math.round((depTime.getTime() - now.getTime()) / 60_000));
    return {
      departureTime: depTime,
      arrivalTime: arrTime,
      waitMinutes: wait,
    };
  });

  return {
    isNightClosure,
    headwayMinutes,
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

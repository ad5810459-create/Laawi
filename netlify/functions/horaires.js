const IDFM_LINE_CODES = {
  '322': 'C01286',
  '76': 'C01111',
  '122': 'C01151',
  '124': 'C01153',
  '127': 'C01156',
  '129': 'C01158',
};

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, apiKey, apikey, Authorization',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store',
};

const stopLookupCache = new Map();

function normalizeText(text) {
  return String(text || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_'’]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeMonitoringRef(rawStopId) {
  const trimmed = String(rawStopId || '').trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('STIF:')) {
    return trimmed.endsWith(':') ? trimmed : `${trimmed}:`;
  }
  const cleanNum = trimmed.replace(/^IDFM:/i, '').replace(/:+$/, '').trim();
  if (!cleanNum) return '';
  return `STIF:StopPoint:Q:${cleanNum}:`;
}

async function resolveStopPointFromOpenData(lineCode, stopName) {
  if (!lineCode || !stopName) return '';
  let records = stopLookupCache.get(lineCode);

  if (!records) {
    const whereClause = encodeURIComponent(`id='IDFM:${lineCode}'`);
    const url = `https://data.iledefrance-mobilites.fr/api/explore/v2.1/catalog/datasets/arrets-lignes/records?where=${whereClause}&limit=100`;
    const res = await fetch(url);
    if (!res.ok) return '';

    const data = await res.json();
    records = (data.results || [])
      .filter((r) => typeof r.stop_id === 'string' && typeof r.stop_name === 'string')
      .map((r) => ({
        stopIdNum: String(r.stop_id).replace(/^IDFM:/i, '').trim(),
        stopName: String(r.stop_name),
      }));
    stopLookupCache.set(lineCode, records);
  }

  const target = normalizeText(stopName);
  const exact = records.find((r) => normalizeText(r.stopName) === target);
  if (exact) return `STIF:StopPoint:Q:${exact.stopIdNum}:`;

  const partial = records.find(
    (r) =>
      normalizeText(r.stopName).includes(target) ||
      target.includes(normalizeText(r.stopName)),
  );
  return partial ? `STIF:StopPoint:Q:${partial.stopIdNum}:` : '';
}

function buildResponse(statusCode, payload) {
  return {
    statusCode,
    headers: CORS_HEADERS,
    body: JSON.stringify(payload),
  };
}

export async function handler(event) {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: CORS_HEADERS,
      body: '',
    };
  }

  const apiKey = process.env.PRIM_API_KEY || process.env.IDFM_API_KEY;
  if (!apiKey) {
    return buildResponse(200, {
      available: false,
      reason: 'NO_PRIM_API_KEY',
      departures: [],
    });
  }

  const params = event.queryStringParameters || {};
  const rawStopId = params.stopId || '';
  const lineNumber = String(params.line || '').trim();
  const stopName = String(params.stop || '').trim();
  const headsign = String(params.headsign || '').trim();
  const lineCode = IDFM_LINE_CODES[lineNumber] || '';

  let monitoringRef = normalizeMonitoringRef(rawStopId);
  if (!monitoringRef && lineCode && stopName) {
    monitoringRef = await resolveStopPointFromOpenData(lineCode, stopName);
  }

  if (!monitoringRef) {
    return buildResponse(400, {
      available: false,
      reason: 'MISSING_STOP_ID',
      departures: [],
    });
  }

  try {
    const primParams = new URLSearchParams({ MonitoringRef: monitoringRef });
    if (lineCode) {
      primParams.set('LineRef', `STIF:Line::${lineCode}:`);
    }

    const primUrl = `https://prim.iledefrance-mobilites.fr/marketplace/stop-monitoring?${primParams.toString()}`;
    const primRes = await fetch(primUrl, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        apiKey: apiKey,
      },
    });

    if (!primRes.ok) {
      return buildResponse(primRes.status, {
        available: false,
        reason: `PRIM_HTTP_${primRes.status}`,
        monitoringRef,
        departures: [],
      });
    }

    const primJson = await primRes.json();
    const visits =
      primJson?.Siri?.ServiceDelivery?.StopMonitoringDelivery?.[0]?.MonitoredStopVisit ?? [];

    const normHeadsign = normalizeText(headsign);
    const headsignTokens = normHeadsign.split(' ').filter((tok) => tok.length >= 4);

    const allParsed = visits
      .map((visit) => {
        const journey = visit?.MonitoredVehicleJourney;
        const call = journey?.MonitoredCall;
        const destVal =
          journey?.DestinationName?.[0]?.value ??
          journey?.DirectionName?.[0]?.value ??
          '';
        const expectedIso =
          call?.ExpectedDepartureTime ??
          call?.ExpectedArrivalTime ??
          call?.AimedDepartureTime ??
          '';
        const aimedIso = call?.AimedDepartureTime ?? '';
        const status = call?.DepartureStatus ?? call?.ArrivalStatus ?? 'onTime';
        const vehicleAtStop = Boolean(call?.VehicleAtStop);
        const rawLat = journey?.VehicleLocation?.Latitude;
        const rawLng = journey?.VehicleLocation?.Longitude;
        const vehicleLocation =
          typeof rawLat === 'number' && typeof rawLng === 'number'
            ? { lat: rawLat, lng: rawLng }
            : null;

        return {
          expectedTimeIso: expectedIso,
          aimedTimeIso: aimedIso,
          destinationName: destVal,
          status,
          vehicleAtStop,
          vehicleLocation,
        };
      })
      .filter((item) => Boolean(item.expectedTimeIso));

    const directionFiltered =
      normHeadsign && allParsed.length > 0
        ? allParsed.filter((item) => {
            if (!item.destinationName) return true;
            const normDest = normalizeText(item.destinationName);
            if (normDest.includes(normHeadsign) || normHeadsign.includes(normDest)) {
              return true;
            }
            return headsignTokens.some((tok) => normDest.includes(tok));
          })
        : allParsed;

    const finalDepartures = (directionFiltered.length > 0 ? directionFiltered : allParsed)
      .sort(
        (a, b) =>
          new Date(a.expectedTimeIso).getTime() - new Date(b.expectedTimeIso).getTime(),
      )
      .slice(0, 4);

    return buildResponse(200, {
      available: finalDepartures.length > 0,
      reason: finalDepartures.length > 0 ? 'OK' : 'NO_UPCOMING_VISITS',
      monitoringRef,
      departures: finalDepartures,
    });
  } catch (error) {
    return buildResponse(500, {
      available: false,
      reason: error instanceof Error ? error.message : 'FETCH_ERROR',
      monitoringRef,
      departures: [],
    });
  }
}

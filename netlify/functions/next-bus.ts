const IDFM_LINE_CODES: Record<string, string> = {
  '322': 'C01286',
  '76': 'C01111',
  '122': 'C01151',
  '124': 'C01153',
  '127': 'C01156',
  '129': 'C01158',
};

interface CachedStopRecord {
  stopIdNum: string;
  stopName: string;
}

const stopLookupCache = new Map<string, CachedStopRecord[]>();

function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[-_'’]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function getEnvVar(name: string): string | undefined {
  const g = globalThis as {
    Netlify?: { env?: { get?: (key: string) => string | undefined } };
    process?: { env?: Record<string, string | undefined> };
  };
  return g.Netlify?.env?.get?.(name) ?? g.process?.env?.[name];
}

function jsonResponse(payload: unknown, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function resolveIdfmStopId(lineCode: string, stopName: string): Promise<string | null> {
  let records = stopLookupCache.get(lineCode);

  if (!records) {
    const whereClause = encodeURIComponent(`id='IDFM:${lineCode}'`);
    const url = `https://data.iledefrance-mobilites.fr/api/explore/v2.1/catalog/datasets/arrets-lignes/records?where=${whereClause}&limit=100`;
    const res = await fetch(url);
    if (!res.ok) return null;

    const data = (await res.json()) as {
      results?: Array<{ stop_id?: string; stop_name?: string }>;
    };

    records = (data.results ?? [])
      .filter((r) => typeof r.stop_id === 'string' && typeof r.stop_name === 'string')
      .map((r) => ({
        stopIdNum: String(r.stop_id).replace(/^IDFM:/i, '').trim(),
        stopName: String(r.stop_name),
      }));

    stopLookupCache.set(lineCode, records);
  }

  const target = normalizeText(stopName);
  const exact = records.find((r) => normalizeText(r.stopName) === target);
  if (exact) return exact.stopIdNum;

  const partial = records.find(
    (r) => normalizeText(r.stopName).includes(target) || target.includes(normalizeText(r.stopName)),
  );
  return partial ? partial.stopIdNum : null;
}

export default async function handler(req: Request): Promise<Response> {
  const apiKey = getEnvVar('IDFM_API_KEY');
  if (!apiKey) {
    return jsonResponse({
      available: false,
      reason: 'NO_IDFM_API_KEY',
      departures: [],
    });
  }

  const reqUrl = new URL(req.url);
  const lineNumber = (reqUrl.searchParams.get('line') ?? '').trim();
  const stopName = (reqUrl.searchParams.get('stop') ?? '').trim();
  const headsign = (reqUrl.searchParams.get('headsign') ?? '').trim();

  const lineCode = IDFM_LINE_CODES[lineNumber];
  if (!lineCode || !stopName) {
    return jsonResponse({
      available: false,
      reason: 'INVALID_PARAMS',
      departures: [],
    });
  }

  try {
    const stopIdNum = await resolveIdfmStopId(lineCode, stopName);
    if (!stopIdNum) {
      return jsonResponse({
        available: false,
        reason: 'STOP_NOT_FOUND',
        departures: [],
      });
    }

    const monitoringRef = encodeURIComponent(`STIF:StopPoint:Q:${stopIdNum}:`);
    const lineRef = encodeURIComponent(`STIF:Line::${lineCode}:`);
    const primUrl = `https://prim.iledefrance-mobilites.fr/marketplace/stop-monitoring?MonitoringRef=${monitoringRef}&LineRef=${lineRef}`;

    const primRes = await fetch(primUrl, {
      headers: {
        Accept: 'application/json',
        apikey: apiKey,
      },
    });

    if (!primRes.ok) {
      return jsonResponse({
        available: false,
        reason: `PRIM_HTTP_${primRes.status}`,
        departures: [],
      });
    }

    const primJson = (await primRes.json()) as {
      Siri?: {
        ServiceDelivery?: {
          StopMonitoringDelivery?: Array<{
            MonitoredStopVisit?: Array<{
              MonitoredVehicleJourney?: {
                DestinationName?: Array<{ value?: string }>;
                DirectionName?: Array<{ value?: string }>;
                MonitoredCall?: {
                  ExpectedDepartureTime?: string;
                  ExpectedArrivalTime?: string;
                  AimedDepartureTime?: string;
                  DepartureStatus?: string;
                  ArrivalStatus?: string;
                };
              };
            }>;
          }>;
        };
      };
    };

    const visits =
      primJson.Siri?.ServiceDelivery?.StopMonitoringDelivery?.[0]?.MonitoredStopVisit ?? [];

    const normHeadsign = normalizeText(headsign);
    const headsignTokens = normHeadsign.split(' ').filter((tok) => tok.length >= 4);

    const parsed = visits
      .map((visit) => {
        const journey = visit.MonitoredVehicleJourney;
        const call = journey?.MonitoredCall;
        const destVal =
          journey?.DestinationName?.[0]?.value ?? journey?.DirectionName?.[0]?.value ?? '';
        const expectedIso =
          call?.ExpectedDepartureTime ?? call?.ExpectedArrivalTime ?? call?.AimedDepartureTime ?? '';
        const status = call?.DepartureStatus ?? call?.ArrivalStatus ?? 'onTime';
        return { expectedIso, destVal, status };
      })
      .filter((item) => Boolean(item.expectedIso))
      .filter((item) => {
        if (!normHeadsign || !item.destVal) return true;
        const normDest = normalizeText(item.destVal);
        if (normDest.includes(normHeadsign) || normHeadsign.includes(normDest)) {
          return true;
        }
        return headsignTokens.some((tok) => normDest.includes(tok));
      })
      .sort((a, b) => new Date(a.expectedIso).getTime() - new Date(b.expectedIso).getTime())
      .slice(0, 4)
      .map((item) => ({
        expectedTimeIso: item.expectedIso,
        destinationName: item.destVal,
        status: item.status,
      }));

    return jsonResponse({
      available: parsed.length > 0,
      reason: parsed.length > 0 ? 'OK' : 'NO_UPCOMING_VISITS',
      departures: parsed,
    });
  } catch {
    return jsonResponse({
      available: false,
      reason: 'FETCH_ERROR',
      departures: [],
    });
  }
}

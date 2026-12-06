import { useEffect, useState } from 'react';
import { RealTimeRatpOverride } from '../data/busLines';

interface NextBusApiResponse {
  available?: boolean;
  reason?: string;
  departures?: Array<{
    expectedTimeIso: string;
    destinationName?: string;
    status?: string;
  }>;
}

export interface RealTimeRatpState {
  isLiveRatp: boolean;
  liveOverride: RealTimeRatpOverride | null;
}

export function useRealTimeRatp(
  lineNumber: string,
  departureStopName: string,
  directionHeadsign: string,
  enabled: boolean,
): RealTimeRatpState {
  const [state, setState] = useState<RealTimeRatpState>({
    isLiveRatp: false,
    liveOverride: null,
  });

  useEffect(() => {
    if (!enabled || !lineNumber || !departureStopName) {
      setState({ isLiveRatp: false, liveOverride: null });
      return;
    }

    let cancelled = false;

    const fetchDepartures = async () => {
      try {
        const params = new URLSearchParams({
          line: lineNumber,
          stop: departureStopName,
          headsign: directionHeadsign,
        });
        const res = await fetch(`/.netlify/functions/next-bus?${params.toString()}`);
        if (!res.ok) {
          if (!cancelled) setState({ isLiveRatp: false, liveOverride: null });
          return;
        }
        const contentType = res.headers.get('content-type') ?? '';
        if (!contentType.includes('application/json')) {
          if (!cancelled) setState({ isLiveRatp: false, liveOverride: null });
          return;
        }
        const data = (await res.json()) as NextBusApiResponse;
        if (cancelled) return;

        if (data.available && Array.isArray(data.departures) && data.departures.length > 0) {
          const valid = data.departures
            .map((d) => ({
              expectedTime: new Date(d.expectedTimeIso),
              status: d.status,
              destinationName: d.destinationName,
            }))
            .filter((d) => !Number.isNaN(d.expectedTime.getTime()));

          if (valid.length > 0) {
            setState({
              isLiveRatp: true,
              liveOverride: { departures: valid },
            });
            return;
          }
        }
        setState({ isLiveRatp: false, liveOverride: null });
      } catch {
        if (!cancelled) {
          setState({ isLiveRatp: false, liveOverride: null });
        }
      }
    };

    fetchDepartures();
    const poll = window.setInterval(fetchDepartures, 30_000);

    return () => {
      cancelled = true;
      window.clearInterval(poll);
    };
  }, [lineNumber, departureStopName, directionHeadsign, enabled]);

  return state;
}

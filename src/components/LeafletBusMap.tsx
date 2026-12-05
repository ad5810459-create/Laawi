import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  addMinutes,
  BusDirection,
  BusLine,
  formatClockTime,
  formatScriptDigits,
  getStopCoordinate,
  ScheduleSnapshot,
} from '../data/busLines';
import { ComputedBusRoute } from '../hooks/useBusRoadRoute';
import { getStrings } from '../i18n/translations';

interface LeafletBusMapProps {
  line: BusLine;
  direction: BusDirection;
  schedule: ScheduleSnapshot;
  roadRoute: ComputedBusRoute;
  departureStopIdx: number;
  destinationStopIdx: number;
  delayMinutes: number;
  useAdlam: boolean;
  followBus: boolean;
  fitTrigger: number;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function LeafletBusMap({
  line,
  direction,
  schedule,
  roadRoute,
  departureStopIdx,
  destinationStopIdx,
  delayMinutes,
  useAdlam,
  followBus,
  fitTrigger,
}: LeafletBusMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const fullLineRef = useRef<L.Polyline | null>(null);
  const tripLineRef = useRef<L.Polyline | null>(null);
  const stopsLayerRef = useRef<L.LayerGroup | null>(null);
  const busMarkerRef = useRef<L.Marker | null>(null);

  const t = getStrings(useAdlam);
  const routeKey = `${line.number}-${direction.origin}-${direction.headsign}`;

  const {
    isNightClosure,
    nextTerminusDeparture,
    liveBusPosition,
    liveBusCurrentStopName,
    liveBusNextStopName,
    liveBusStatus,
    liveBusSpeedKmh,
  } = schedule;

  const isStoppedObstacle =
    liveBusStatus === 'red_light' ||
    liveBusStatus === 'traffic_jam' ||
    liveBusStatus === 'roadworks';

  // Initialize Leaflet map once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const initialCenter = getStopCoordinate(
      direction.stops[departureStopIdx]?.name ?? direction.origin,
    );

    const map = L.map(el, {
      center: [initialCenter.lat, initialCenter.lng],
      zoom: 13,
      zoomControl: true,
      attributionControl: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    fullLineRef.current = L.polyline([], {
      color: '#64748b',
      opacity: 0.45,
      weight: 4,
    }).addTo(map);

    tripLineRef.current = L.polyline([], {
      color: line.accentColor,
      opacity: 0.95,
      weight: 6,
    }).addTo(map);

    stopsLayerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    const resizeObserver = new ResizeObserver(() => {
      map.invalidateSize();
    });
    resizeObserver.observe(el);

    return () => {
      resizeObserver.disconnect();
      map.remove();
      mapRef.current = null;
      fullLineRef.current = null;
      tripLineRef.current = null;
      stopsLayerRef.current = null;
      busMarkerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Update polylines and fit bounds when route or selected trip changes
  const pathCount = roadRoute.fullPath.length;
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !fullLineRef.current || !tripLineRef.current) return;

    const fullLatLngs: L.LatLngExpression[] = roadRoute.fullPath.map((pt) => [pt.lat, pt.lng]);
    const tripLegs = roadRoute.legs.slice(departureStopIdx, destinationStopIdx);
    const tripPoints =
      tripLegs.length > 0 ? tripLegs.flatMap((leg) => leg.path) : roadRoute.fullPath;
    const tripLatLngs: L.LatLngExpression[] = tripPoints.map((pt) => [pt.lat, pt.lng]);

    fullLineRef.current.setLatLngs(fullLatLngs);
    tripLineRef.current.setStyle({ color: line.accentColor });
    tripLineRef.current.setLatLngs(tripLatLngs);

    const boundsTarget = tripLatLngs.length >= 2 ? tripLatLngs : fullLatLngs;
    if (boundsTarget.length >= 2) {
      const bounds = L.latLngBounds(boundsTarget);
      if (bounds.isValid()) {
        map.fitBounds(bounds, { padding: [44, 44] });
      }
    }
  }, [routeKey, pathCount, roadRoute, departureStopIdx, destinationStopIdx, line.accentColor, fitTrigger]);

  // Update stop markers & popups
  useEffect(() => {
    const stopsLayer = stopsLayerRef.current;
    if (!stopsLayer) return;

    stopsLayer.clearLayers();

    direction.stops.forEach((stop, idx) => {
      const pos = getStopCoordinate(stop.name);
      const isDeparture = idx === departureStopIdx;
      const isDestination = idx === destinationStopIdx;
      const isInTrip = idx >= departureStopIdx && idx <= destinationStopIdx;
      const passageTime = addMinutes(nextTerminusDeparture, stop.offsetMin + delayMinutes);

      let iconHtml = '';
      let iconSize: [number, number] = [14, 14];
      let iconAnchor: [number, number] = [7, 7];

      if (isDeparture) {
        iconHtml = `
          <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
            <div style="margin-bottom:4px;border-radius:6px;background:#10b981;color:#020617;padding:2px 7px;font-size:10px;font-weight:800;white-space:nowrap;box-shadow:0 4px 10px rgba(0,0,0,0.45);${
              useAdlam ? "font-family:'Noto Sans Adlam',sans-serif;" : ''
            }">${escapeHtml(t.tagDeparture)}</div>
            <div style="width:16px;height:16px;border-radius:9999px;border:3px solid #ffffff;background:#34d399;box-shadow:0 0 0 4px rgba(52,211,153,0.35);"></div>
          </div>`;
        iconSize = [0, 0];
        iconAnchor = [0, 0];
      } else if (isDestination) {
        iconHtml = `
          <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
            <div style="margin-bottom:4px;border-radius:6px;background:${escapeHtml(
              line.accentColor,
            )};color:#04131c;padding:2px 7px;font-size:10px;font-weight:800;white-space:nowrap;box-shadow:0 4px 10px rgba(0,0,0,0.45);${
              useAdlam ? "font-family:'Noto Sans Adlam',sans-serif;" : ''
            }">${escapeHtml(t.tagDestination)}</div>
            <div style="width:16px;height:16px;border-radius:9999px;border:3px solid #ffffff;background:${escapeHtml(
              line.accentColor,
            )};box-shadow:0 0 0 4px rgba(56,189,248,0.35);"></div>
          </div>`;
        iconSize = [0, 0];
        iconAnchor = [0, 0];
      } else {
        iconHtml = `<div style="width:12px;height:12px;border-radius:9999px;border:2px solid ${
          isInTrip ? escapeHtml(line.accentColor) : '#64748b'
        };background:${isInTrip ? '#090d12' : '#1e293b'};box-shadow:0 2px 6px rgba(0,0,0,0.45);"></div>`;
      }

      const marker = L.marker([pos.lat, pos.lng], {
        icon: L.divIcon({
          className: '',
          html: iconHtml,
          iconSize,
          iconAnchor,
        }),
        zIndexOffset: isDeparture || isDestination ? 500 : isInTrip ? 200 : 100,
      });

      const connectionsHtml =
        stop.connections.length > 0
          ? `<div style="margin-top:6px;display:flex;flex-wrap:wrap;gap:4px;">${stop.connections
              .slice(0, 5)
              .map(
                (conn) =>
                  `<span style="border-radius:4px;background:#e2e8f0;padding:1px 6px;font-size:10px;font-weight:700;color:#1e293b;${
                    useAdlam
                      ? "font-family:'Noto Sans Adlam',monospace;direction:ltr;unicode-bidi:isolate;display:inline-block;"
                      : ''
                  }">${escapeHtml(formatScriptDigits(conn, useAdlam))}</span>`,
              )
              .join('')}</div>`
          : '';

      const popupHtml = `
        <div style="color:#0f172a;font-family:'DM Sans',sans-serif;min-width:140px;">
          <div style="font-size:12px;font-weight:800;color:#020617;">${escapeHtml(stop.name)}</div>
          <div style="margin-top:4px;font-size:11px;font-weight:700;color:#0369a1;">
            <span>${escapeHtml(t.passagePrefix)}:</span>
            <span style="${
              useAdlam
                ? "font-family:'Noto Sans Adlam',monospace;direction:ltr;unicode-bidi:isolate;display:inline-block;"
                : ''
            }">${escapeHtml(formatClockTime(passageTime, useAdlam))}</span>
          </div>
          ${connectionsHtml}
        </div>
      `;

      marker.bindPopup(popupHtml);
      marker.addTo(stopsLayer);
    });
  }, [
    direction,
    departureStopIdx,
    destinationStopIdx,
    delayMinutes,
    nextTerminusDeparture,
    line.accentColor,
    useAdlam,
    t.tagDeparture,
    t.tagDestination,
    t.passagePrefix,
  ]);

  // Update real-time bus marker
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (isNightClosure || !liveBusPosition) {
      if (busMarkerRef.current) {
        busMarkerRef.current.remove();
        busMarkerRef.current = null;
      }
      return;
    }

    const obstacleLabel =
      liveBusStatus === 'red_light'
        ? t.btnRedLight
        : liveBusStatus === 'roadworks'
          ? t.btnRoadworks
          : t.btnTrafficJam;

    const obstacleBadgeHtml = isStoppedObstacle
      ? `<div style="margin-bottom:4px;border-radius:6px;padding:2px 7px;font-size:10px;font-weight:800;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,0.5);background:${
          liveBusStatus === 'red_light' ? '#ef4444' : '#fbbf24'
        };color:${liveBusStatus === 'red_light' ? '#ffffff' : '#020617'};${
          useAdlam ? "font-family:'Noto Sans Adlam',sans-serif;" : ''
        }">${escapeHtml(obstacleLabel)}</div>`
      : '';

    const busSvg = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="16" cy="18" r="2"/></svg>`;

    const busHtml = `
      <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-50%);">
        ${obstacleBadgeHtml}
        <div style="position:relative;display:flex;align-items:center;justify-content:center;">
          ${
            !isStoppedObstacle
              ? `<span class="animate-ping" style="position:absolute;width:40px;height:40px;border-radius:9999px;opacity:0.4;background:${escapeHtml(
                  line.accentColor,
                )};"></span>`
              : ''
          }
          <div style="position:relative;display:flex;align-items:center;gap:5px;border-radius:9999px;border:2px solid ${
            isStoppedObstacle ? '#fcd34d' : '#ffffff'
          };background:${escapeHtml(line.accentColor)};color:${escapeHtml(
            line.badgeTextColor,
          )};padding:4px 9px;font-size:12px;font-weight:800;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,0.55);">
            ${busSvg}
            <span style="${
              useAdlam
                ? "font-family:'Noto Sans Adlam',monospace;direction:ltr;unicode-bidi:isolate;display:inline-block;"
                : ''
            }">${escapeHtml(formatScriptDigits(line.number, useAdlam))}</span>
            <span style="font-size:10px;opacity:0.85;${
              useAdlam
                ? "font-family:'Noto Sans Adlam',monospace;direction:ltr;unicode-bidi:isolate;display:inline-block;"
                : ''
            }">${escapeHtml(formatScriptDigits(liveBusSpeedKmh, useAdlam))}</span>
          </div>
        </div>
      </div>
    `;

    const icon = L.divIcon({
      className: '',
      html: busHtml,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    if (!busMarkerRef.current) {
      busMarkerRef.current = L.marker([liveBusPosition.lat, liveBusPosition.lng], {
        icon,
        zIndexOffset: 1000,
        title: `${t.busWord} ${line.number} — ${liveBusCurrentStopName} ➔ ${liveBusNextStopName}`,
      }).addTo(map);
    } else {
      busMarkerRef.current.setLatLng([liveBusPosition.lat, liveBusPosition.lng]);
      busMarkerRef.current.setIcon(icon);
    }

    if (followBus) {
      map.panTo([liveBusPosition.lat, liveBusPosition.lng], { animate: true });
    }
  }, [
    isNightClosure,
    liveBusPosition,
    liveBusStatus,
    liveBusSpeedKmh,
    liveBusCurrentStopName,
    liveBusNextStopName,
    isStoppedObstacle,
    followBus,
    line.accentColor,
    line.badgeTextColor,
    line.number,
    useAdlam,
    t.btnRedLight,
    t.btnRoadworks,
    t.btnTrafficJam,
    t.busWord,
  ]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full bg-[#090e15]"
      aria-label={t.liveMapTitle}
    />
  );
}

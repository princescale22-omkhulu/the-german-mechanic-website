/// <reference types="google.maps" />
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useApiLoadingStatus,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';

interface LatLngLiteral {
  lat: number;
  lng: number;
}

function useMarkerRef() {
  const [marker, setMarker] =
    useState<google.maps.marker.AdvancedMarkerElement | null>(null);

  const refCallback = useCallback(
    (m: google.maps.marker.AdvancedMarkerElement | null) => {
      setMarker(m);
    },
    []
  );

  return [refCallback, marker] as const;
}

function MapFallbackCard({ message }: { message: string }) {
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_INFO.mapSearchQuery
  )}`;

  return (
    <div className="h-full w-full flex flex-col items-center justify-center p-6 text-center bg-[#13161A] border border-white/10 rounded-lg">
      <MapPin className="w-7 h-7 text-[#E87A1E] mb-3" aria-hidden="true" />
      <p className="text-sm font-semibold text-white">{BUSINESS_INFO.name}</p>
      <p className="mt-1 text-xs text-zinc-300 max-w-xs">
        {BUSINESS_INFO.address}
      </p>
      <p className="mt-3 text-xs text-zinc-400">{message}</p>
      <a
        href={mapsDirectionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#0B0C0E] bg-[#E87A1E] hover:bg-[#F58C33] rounded-md transition-colors"
      >
        <span>Open in Google Maps</span>
        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}

function WorkshopMapInner() {
  const loadingStatus = useApiLoadingStatus();
  const placesLib = useMapsLibrary('places');
  const [markerRef, marker] = useMarkerRef();
  const [location, setLocation] = useState<LatLngLiteral | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const lastFetchedKeyRef = useRef<string | null>(null);

  useEffect(() => {
    if (!placesLib) return;

    const queryKey = `${BUSINESS_INFO.mapSearchQuery}|${BUSINESS_INFO.mapFallbackQuery}`;
    if (lastFetchedKeyRef.current === queryKey) return;

    let cancelled = false;
    lastFetchedKeyRef.current = queryKey;

    async function resolveAddress() {
      if (!placesLib) return;
      try {
        const primaryRes = await placesLib.Place.searchByText({
          textQuery: BUSINESS_INFO.mapSearchQuery,
          fields: ['location', 'displayName', 'formattedAddress'],
          region: 'za',
          language: 'en',
          maxResultCount: 1,
        });

        let loc = primaryRes.places?.[0]?.location;

        if (!loc) {
          const fallbackRes = await placesLib.Place.searchByText({
            textQuery: BUSINESS_INFO.mapFallbackQuery,
            fields: ['location', 'displayName', 'formattedAddress'],
            region: 'za',
            language: 'en',
            maxResultCount: 1,
          });
          loc = fallbackRes.places?.[0]?.location;
        }

        if (cancelled) return;

        if (loc) {
          setLocation({
            lat: typeof loc.lat === 'function' ? loc.lat() : Number(loc.lat),
            lng: typeof loc.lng === 'function' ? loc.lng() : Number(loc.lng),
          });
          setLookupError(null);
        } else {
          setLookupError('Interactive map view is currently unavailable.');
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = err instanceof Error ? err.message : '';
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        setLookupError('Unable to load map location right now.');
      }
    }

    void resolveAddress();

    return () => {
      cancelled = true;
    };
  }, [placesLib]);

  if (
    loadingStatus === APILoadingStatus.FAILED ||
    loadingStatus === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <MapFallbackCard message="Unable to load interactive map. Use the link below to open directions." />
    );
  }

  if (lookupError) {
    return <MapFallbackCard message={lookupError} />;
  }

  if (!location) {
    return (
      <div className="h-full w-full flex items-center justify-center bg-[#13161A] border border-white/10 rounded-lg text-xs text-zinc-400">
        Loading map for Kwa-Guqa, eMalahleni...
      </div>
    );
  }

  return (
    <GoogleMap
      mapId="DEMO_MAP_ID"
      defaultCenter={location}
      defaultZoom={15}
      gestureHandling="cooperative"
      internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      style={{ width: '100%', height: '100%' }}
    >
      <AdvancedMarker
        ref={markerRef}
        position={location}
        title={BUSINESS_INFO.name}
        onClick={() => setInfoOpen(true)}
      >
        <Pin
          background="#E87A1E"
          borderColor="#0B0C0E"
          glyphColor="#0B0C0E"
          scale={1.15}
        />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="text-[#111315] p-0.5">
            <p className="font-bold text-xs">{BUSINESS_INFO.name}</p>
            <p className="text-xs text-zinc-700 mt-1">
              {BUSINESS_INFO.address}
            </p>
            <p className="text-xs font-mono text-zinc-800 mt-1">
              {BUSINESS_INFO.phoneDisplay}
            </p>
          </div>
        </InfoWindow>
      )}
    </GoogleMap>
  );
}

export function WorkshopMap() {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_INFO.mapSearchQuery
  )}`;

  return (
    <div className="mt-6">
      <div className="flex items-center justify-between gap-4 mb-2.5">
        <span className="text-xs font-medium text-zinc-400">
          Location Map — Kwa-Guqa, eMalahleni
        </span>
        <a
          href={mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#E87A1E] hover:text-[#F58C33] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3 h-3" aria-hidden="true" />
        </a>
      </div>

      <div className="h-[300px] w-full rounded-lg overflow-hidden border border-white/15 bg-[#13161A]">
        {apiKey ? (
          <APIProvider
            apiKey={apiKey}
            region="ZA"
            language="en"
            libraries={['marker', 'places']}
          >
            <WorkshopMapInner />
          </APIProvider>
        ) : (
          <MapFallbackCard message="View our address directly on Google Maps." />
        )}
      </div>
    </div>
  );
}

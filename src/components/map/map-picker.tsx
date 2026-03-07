"use client";

import { GoogleMap, Marker, useLoadScript } from "@react-google-maps/api";
import { useCallback, useMemo } from "react";

interface MapPickerProps {
  value?: google.maps.LatLngLiteral;
  onChange: (coords: google.maps.LatLngLiteral) => void;
}

const jakartaCenter = { lat: -6.2088, lng: 106.8456 };

export const MapPicker = ({ value, onChange }: MapPickerProps) => {
  const apiKey =
    process.env.NEXT_PUBLIC_GMAPS_KEY ?? "AIzaSyAv5Q57l9DabLUrIpnleZ7O2P8fitvMpUk";

  const { isLoaded } = useLoadScript({ googleMapsApiKey: apiKey });

  const handleClick = useCallback(
    (event: google.maps.MapMouseEvent) => {
      if (event.latLng) {
        onChange({ lat: event.latLng.lat(), lng: event.latLng.lng() });
      }
    },
    [onChange],
  );

  const markerPosition = useMemo(() => value ?? jakartaCenter, [value]);

  if (!isLoaded) {
    return (
      <div className="flex h-[280px] w-full items-center justify-center rounded-2xl bg-[var(--muted)] text-sm text-[var(--muted-foreground)]">
        Loading map…
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-[var(--border)]">
      <GoogleMap
        center={markerPosition}
        zoom={14}
        onClick={handleClick}
        mapContainerStyle={{ width: "100%", height: 320 }}
        options={{ disableDefaultUI: true }}
      >
        <Marker position={markerPosition} draggable onDragEnd={handleClick} />
      </GoogleMap>
    </div>
  );
};

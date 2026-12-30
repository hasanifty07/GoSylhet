import { GoogleMap, Marker, useJsApiLoader } from '@react-google-maps/api'

const SYLHET = { lat: 24.8949, lng: 91.8687 }

export default function MapPicker({ value, onChange }) {
  const { isLoaded, loadError } = useJsApiLoader({ googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '' })
  if (!import.meta.env.VITE_GOOGLE_MAPS_API_KEY) return <p className="rounded-lg bg-tea-50 p-3 text-sm">Add VITE_GOOGLE_MAPS_API_KEY to show the pickup map.</p>
  if (loadError) return <p className="text-sm text-red-700">Google Maps failed to load.</p>
  if (!isLoaded) return <p className="text-sm">Loading map…</p>
  return (
    <GoogleMap
      mapContainerClassName="h-64 w-full rounded-xl"
      center={value || SYLHET} zoom={13}
      onClick={(e) => onChange({ lat: e.latLng.lat(), lng: e.latLng.lng() })}
      options={{ streetViewControl: false, mapTypeControl: false }}>
      {value && <Marker position={value} draggable onDragEnd={(e) => onChange({ lat: e.latLng.lat(), lng: e.latLng.lng() })} />}
    </GoogleMap>
  )
}

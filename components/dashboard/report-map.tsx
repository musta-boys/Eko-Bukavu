'use client'

import { useEffect, useRef, useState } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// Fix for default marker icon
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
})

interface LocationData {
  latitude: number
  longitude: number
}

interface ReportMapProps {
  center: [number, number]
  onLocationSelect: (location: LocationData) => void
}

function LocationMarker({ position, onLocationSelect }: { 
  position: [number, number]
  onLocationSelect: (location: LocationData) => void 
}) {
  const [markerPosition, setMarkerPosition] = useState<[number, number]>(position)
  const markerRef = useRef<L.Marker>(null)

  useMapEvents({
    click(e) {
      const newPos: [number, number] = [e.latlng.lat, e.latlng.lng]
      setMarkerPosition(newPos)
      onLocationSelect({ latitude: e.latlng.lat, longitude: e.latlng.lng })
    },
  })

  useEffect(() => {
    setMarkerPosition(position)
  }, [position])

  return (
    <Marker
      ref={markerRef}
      position={markerPosition}
      icon={defaultIcon}
      draggable={true}
      eventHandlers={{
        dragend() {
          const marker = markerRef.current
          if (marker != null) {
            const newPos = marker.getLatLng()
            setMarkerPosition([newPos.lat, newPos.lng])
            onLocationSelect({ latitude: newPos.lat, longitude: newPos.lng })
          }
        },
      }}
    />
  )
}

function RecenterMap({ center }: { center: [number, number] }) {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, map.getZoom())
  }, [center, map])
  
  return null
}

export default function ReportMap({ center, onLocationSelect }: ReportMapProps) {
  return (
    <MapContainer
      center={center}
      zoom={15}
      className="w-full h-[300px] rounded-lg z-0"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <LocationMarker position={center} onLocationSelect={onLocationSelect} />
      <RecenterMap center={center} />
    </MapContainer>
  )
}

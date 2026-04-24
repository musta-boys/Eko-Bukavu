'use client'

import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { useEffect } from 'react'
import type { Report, ReportStatus } from '@/lib/types'
import { STATUS_LABELS, WASTE_TYPE_LABELS, type WasteType } from '@/lib/types'

// Create custom icons for different statuses
const createIcon = (color: string) => L.divIcon({
  className: 'custom-marker',
  html: `<div style="
    width: 24px;
    height: 24px;
    background: ${color};
    border: 3px solid white;
    border-radius: 50%;
    box-shadow: 0 2px 6px rgba(0,0,0,0.3);
  "></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
  popupAnchor: [0, -12]
})

const statusColors: Record<ReportStatus, string> = {
  pending: '#eab308',
  assigned: '#3b82f6',
  in_progress: '#f97316',
  collected: '#22c55e',
  cancelled: '#ef4444'
}

interface AdminMapProps {
  reports: Report[]
  onSelectReport: (report: Report | null) => void
  selectedReport: Report | null
}

function MapController({ reports, selectedReport }: { reports: Report[], selectedReport: Report | null }) {
  const map = useMap()

  useEffect(() => {
    if (selectedReport) {
      map.setView([selectedReport.latitude, selectedReport.longitude], 16)
    } else if (reports.length > 0) {
      const bounds = L.latLngBounds(reports.map(r => [r.latitude, r.longitude]))
      map.fitBounds(bounds, { padding: [50, 50] })
    }
  }, [reports, selectedReport, map])

  return null
}

export default function AdminMap({ reports, onSelectReport, selectedReport }: AdminMapProps) {
  // Center on Bukavu
  const center: [number, number] = [-2.5083, 28.8608]

  return (
    <MapContainer
      center={center}
      zoom={13}
      className="w-full h-[500px]"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapController reports={reports} selectedReport={selectedReport} />
      
      {reports.map((report) => (
        <Marker
          key={report.id}
          position={[report.latitude, report.longitude]}
          icon={createIcon(statusColors[report.status as ReportStatus] || '#666')}
          eventHandlers={{
            click: () => onSelectReport(report)
          }}
        >
          <Popup>
            <div className="min-w-[200px]">
              <div className="flex items-center justify-between mb-2">
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  report.status === 'collected' ? 'bg-green-100 text-green-700' :
                  report.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {STATUS_LABELS[report.status as ReportStatus]?.label}
                </span>
                <span className="text-xs text-gray-500">
                  {WASTE_TYPE_LABELS[report.waste_type as WasteType]?.label}
                </span>
              </div>
              <p className="text-sm font-medium text-gray-900">
                {report.address || `${report.commune}, ${report.quartier}`}
              </p>
              {report.description && (
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{report.description}</p>
              )}
              <p className="text-xs text-gray-400 mt-2">
                {new Date(report.created_at).toLocaleDateString('fr-FR')}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  )
}

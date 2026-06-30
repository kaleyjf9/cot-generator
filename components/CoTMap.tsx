'use client'

import { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { CoTOutput } from '@/lib/cot'

const AFFIL_COLORS: Record<string, string> = {
  f: '#3b82f6',
  h: '#ef4444',
  n: '#22c55e',
  u: '#eab308',
  s: '#f97316',
}

function makeIcon(color: string) {
  return L.divIcon({
    className: '',
    html: `<div style="
      width:14px;height:14px;
      background:${color};
      border:2px solid white;
      border-radius:50%;
      box-shadow:0 0 6px ${color};
    "></div>`,
    iconSize:   [14, 14],
    iconAnchor: [7, 7],
  })
}

function Recenter({ lat, lon }: { lat: number; lon: number }) {
  const map = useMap()
  useEffect(() => { map.setView([lat, lon], 10) }, [lat, lon, map])
  return null
}

interface Props {
  lat: number
  lon: number
  output: CoTOutput
}

export default function CoTMap({ lat, lon, output }: Props) {
  const affil  = output.type.split('-')[1] ?? 'u'
  const color  = AFFIL_COLORS[affil] ?? '#eab308'
  const icon   = makeIcon(color)

  return (
    <MapContainer
      center={[lat, lon]}
      zoom={10}
      className="w-full h-64 rounded border border-gray-700"
      zoomControl={true}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      />
      <Recenter lat={lat} lon={lon} />
      <Marker position={[lat, lon]} icon={icon}>
        <Popup>
          <div className="font-mono text-xs space-y-0.5">
            <div><strong>{output.uid}</strong></div>
            <div>Type: {output.type}</div>
            <div>Lat: {lat.toFixed(6)}</div>
            <div>Lon: {lon.toFixed(6)}</div>
          </div>
        </Popup>
      </Marker>
    </MapContainer>
  )
}

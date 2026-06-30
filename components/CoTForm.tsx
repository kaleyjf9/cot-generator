'use client'

import { useState } from 'react'
import {
  CoTInput, CoTOutput, Affiliation, Domain, HowCode,
  AFFILIATION_LABELS, DOMAIN_LABELS, HOW_LABELS,
  generateCoT,
} from '@/lib/cot'

const AFFILIATIONS = Object.entries(AFFILIATION_LABELS) as [Affiliation, string][]
const DOMAINS      = Object.entries(DOMAIN_LABELS) as [Domain, string][]
const HOWS         = Object.entries(HOW_LABELS) as [HowCode, string][]

const AFFIL_COLORS: Record<Affiliation, string> = {
  f: 'bg-blue-600 text-white',
  h: 'bg-red-600 text-white',
  n: 'bg-green-600 text-white',
  u: 'bg-yellow-500 text-black',
  s: 'bg-orange-500 text-white',
}

interface Props {
  onGenerate: (output: CoTOutput) => void
}

export default function CoTForm({ onGenerate }: Props) {
  const [form, setForm] = useState<Omit<CoTInput, 'uid'>>({
    callsign:    '',
    lat:         0,
    lon:         0,
    hae:         0,
    affiliation: 'f',
    domain:      'G',
    how:         'm-g',
    staleMins:   5,
    speed:       0,
    course:      0,
    remarks:     '',
  })

  const set = (k: keyof typeof form, v: string | number) =>
    setForm(prev => ({ ...prev, [k]: v }))

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.callsign.trim()) return
    onGenerate(generateCoT(form))
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {/* Callsign */}
      <div>
        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
          Callsign
        </label>
        <input
          required
          value={form.callsign}
          onChange={e => set('callsign', e.target.value)}
          placeholder="ALPHA-1"
          className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white font-mono focus:outline-none focus:border-green-500"
        />
      </div>

      {/* Affiliation */}
      <div>
        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
          Affiliation
        </label>
        <div className="flex flex-wrap gap-2">
          {AFFILIATIONS.map(([code, label]) => (
            <button
              key={code}
              type="button"
              onClick={() => set('affiliation', code)}
              className={`px-3 py-1.5 rounded text-sm font-semibold border transition-all ${
                form.affiliation === code
                  ? AFFIL_COLORS[code] + ' border-transparent'
                  : 'bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Domain */}
      <div>
        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
          Domain
        </label>
        <div className="flex flex-wrap gap-2">
          {DOMAINS.map(([code, label]) => (
            <button
              key={code}
              type="button"
              onClick={() => set('domain', code)}
              className={`px-3 py-1.5 rounded text-sm font-semibold border transition-all ${
                form.domain === code
                  ? 'bg-green-700 text-white border-transparent'
                  : 'bg-gray-800 text-gray-400 border-gray-700 hover:border-gray-500'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Coordinates */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Latitude', key: 'lat' as const, placeholder: '34.0522' },
          { label: 'Longitude', key: 'lon' as const, placeholder: '-118.2437' },
          { label: 'HAE (m)', key: 'hae' as const, placeholder: '0' },
        ].map(({ label, key, placeholder }) => (
          <div key={key}>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
              {label}
            </label>
            <input
              type="number"
              step="any"
              value={form[key]}
              onChange={e => set(key, parseFloat(e.target.value) || 0)}
              placeholder={placeholder}
              className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white font-mono focus:outline-none focus:border-green-500"
            />
          </div>
        ))}
      </div>

      {/* Speed / Course / Stale */}
      <div className="grid grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
            Speed (m/s)
          </label>
          <input
            type="number"
            step="any"
            min="0"
            value={form.speed}
            onChange={e => set('speed', parseFloat(e.target.value) || 0)}
            className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white font-mono focus:outline-none focus:border-green-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
            Course (°)
          </label>
          <input
            type="number"
            step="any"
            min="0"
            max="360"
            value={form.course}
            onChange={e => set('course', parseFloat(e.target.value) || 0)}
            className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white font-mono focus:outline-none focus:border-green-500"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
            Stale (min)
          </label>
          <input
            type="number"
            min="1"
            value={form.staleMins}
            onChange={e => set('staleMins', parseInt(e.target.value) || 5)}
            className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white font-mono focus:outline-none focus:border-green-500"
          />
        </div>
      </div>

      {/* How */}
      <div>
        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
          Source (How)
        </label>
        <select
          value={form.how}
          onChange={e => set('how', e.target.value as HowCode)}
          className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-green-500"
        >
          {HOWS.map(([code, label]) => (
            <option key={code} value={code}>{code} — {label}</option>
          ))}
        </select>
      </div>

      {/* Remarks */}
      <div>
        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
          Remarks (optional)
        </label>
        <textarea
          value={form.remarks}
          onChange={e => set('remarks', e.target.value)}
          rows={2}
          placeholder="Free text notes..."
          className="w-full bg-gray-800 border border-gray-700 rounded px-3 py-2 text-white focus:outline-none focus:border-green-500 resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-green-600 hover:bg-green-500 text-white font-bold py-2.5 rounded transition-colors tracking-wide"
      >
        Generate CoT
      </button>
    </form>
  )
}

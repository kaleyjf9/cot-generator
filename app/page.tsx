'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import CoTForm from '@/components/CoTForm'
import CoTOutputPanel from '@/components/CoTOutput'
import { CoTOutput } from '@/lib/cot'

const CoTMap = dynamic(() => import('@/components/CoTMap'), { ssr: false })

export default function Home() {
  const [output, setOutput] = useState<CoTOutput | null>(null)
  const [coords, setCoords] = useState<{ lat: number; lon: number } | null>(null)

  function handleGenerate(result: CoTOutput) {
    setOutput(result)
    const match = result.xml.match(/lat="([\d.\-]+)"\s+lon="([\d.\-]+)"/)
    if (match) setCoords({ lat: parseFloat(match[1]), lon: parseFloat(match[2]) })
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* Header */}
      <header className="border-b border-gray-800 px-6 py-4 flex items-center gap-3">
        <div className="w-2 h-6 bg-green-500 rounded-sm" />
        <div>
          <h1 className="text-lg font-bold tracking-wide font-mono">CoT Generator</h1>
          <p className="text-xs text-gray-500 font-mono">Cursor on Target · ATAK Compatible · MIL-STD CoT 2.0</p>
        </div>
      </header>

      <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Left — Form */}
        <div>
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
            <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 font-mono">
              Event Parameters
            </h2>
            <CoTForm onGenerate={handleGenerate} />
          </div>

          {/* Type reference */}
          <div className="mt-4 bg-gray-900 border border-gray-800 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3 font-mono">
              CoT Type Reference
            </h3>
            <div className="grid grid-cols-2 gap-1 text-xs font-mono">
              {[
                ['a-f-G', 'Friendly Ground'],
                ['a-f-A', 'Friendly Air'],
                ['a-f-S', 'Friendly Sea'],
                ['a-h-G', 'Hostile Ground'],
                ['a-h-A', 'Hostile Air'],
                ['a-n-G', 'Neutral Ground'],
                ['a-u-G', 'Unknown Ground'],
                ['a-s-G', 'Suspect Ground'],
              ].map(([code, label]) => (
                <div key={code} className="flex gap-2">
                  <span className="text-green-400 w-16 shrink-0">{code}</span>
                  <span className="text-gray-500">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Output */}
        <div className="space-y-4">
          {output && coords ? (
            <>
              <div className="bg-gray-900 border border-gray-800 rounded-lg p-5">
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4 font-mono">
                  Generated Message
                </h2>
                <CoTOutputPanel output={output} />
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-lg p-4">
                <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3 font-mono">
                  Map Preview
                </h2>
                <CoTMap lat={coords.lat} lon={coords.lon} output={output} />
              </div>
            </>
          ) : (
            <div className="h-full min-h-64 flex items-center justify-center border border-dashed border-gray-700 rounded-lg p-10 text-center">
              <div>
                <div className="text-4xl mb-3 opacity-30">📡</div>
                <p className="text-gray-500 text-sm font-mono">
                  Fill in the parameters and click<br />
                  <span className="text-green-500">Generate CoT</span> to build your message.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

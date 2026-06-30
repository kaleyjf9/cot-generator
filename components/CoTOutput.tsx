'use client'

import { useState } from 'react'
import { CoTOutput } from '@/lib/cot'

interface Props {
  output: CoTOutput
}

export default function CoTOutputPanel({ output }: Props) {
  const [copied, setCopied] = useState(false)

  function copy() {
    navigator.clipboard.writeText(output.xml)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  function download() {
    const blob = new Blob([output.xml], { type: 'application/xml' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href     = url
    a.download = `${output.uid}.xml`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-3">
      {/* Meta row */}
      <div className="grid grid-cols-2 gap-2 text-xs font-mono">
        <div className="bg-gray-800 rounded p-2">
          <span className="text-gray-500">TYPE </span>
          <span className="text-green-400">{output.type}</span>
        </div>
        <div className="bg-gray-800 rounded p-2">
          <span className="text-gray-500">UID  </span>
          <span className="text-green-400 break-all">{output.uid}</span>
        </div>
        <div className="bg-gray-800 rounded p-2">
          <span className="text-gray-500">TIME </span>
          <span className="text-yellow-400">{output.time}</span>
        </div>
        <div className="bg-gray-800 rounded p-2">
          <span className="text-gray-500">STALE </span>
          <span className="text-red-400">{output.stale}</span>
        </div>
      </div>

      {/* XML block */}
      <div className="relative">
        <pre className="bg-gray-950 border border-gray-700 rounded p-4 text-xs text-green-300 font-mono overflow-x-auto whitespace-pre leading-relaxed">
          {output.xml}
        </pre>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={copy}
          className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 rounded transition-colors text-sm"
        >
          {copied ? '✓ Copied' : 'Copy XML'}
        </button>
        <button
          onClick={download}
          className="flex-1 bg-green-700 hover:bg-green-600 text-white font-semibold py-2 rounded transition-colors text-sm"
        >
          Download .xml
        </button>
      </div>
    </div>
  )
}

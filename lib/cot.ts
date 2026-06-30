export type Affiliation = 'f' | 'h' | 'n' | 'u' | 's'
export type Domain = 'G' | 'A' | 'S' | 'U'
export type HowCode = 'm-g' | 'h-g' | 'h-e' | 'h-f'

export interface CoTInput {
  callsign: string
  lat: number
  lon: number
  hae: number
  affiliation: Affiliation
  domain: Domain
  how: HowCode
  staleMins: number
  speed?: number
  course?: number
  remarks?: string
  uid?: string
}

export interface CoTOutput {
  xml: string
  uid: string
  type: string
  time: string
  stale: string
}

const AFFILIATION_LABELS: Record<Affiliation, string> = {
  f: 'Friendly',
  h: 'Hostile',
  n: 'Neutral',
  u: 'Unknown',
  s: 'Suspect',
}

const DOMAIN_LABELS: Record<Domain, string> = {
  G: 'Ground',
  A: 'Air',
  S: 'Sea / Surface',
  U: 'Subsurface',
}

const HOW_LABELS: Record<HowCode, string> = {
  'm-g': 'Machine — GPS',
  'h-g': 'Human — GPS',
  'h-e': 'Human — Estimated',
  'h-f': 'Human — Fused',
}

export { AFFILIATION_LABELS, DOMAIN_LABELS, HOW_LABELS }

function toCoTTime(date: Date): string {
  return date.toISOString().replace('.', '.').slice(0, 23) + 'Z'
}

export function buildCoTType(affiliation: Affiliation, domain: Domain): string {
  return `a-${affiliation}-${domain}`
}

export function generateCoT(input: CoTInput): CoTOutput {
  const now = new Date()
  const stale = new Date(now.getTime() + input.staleMins * 60 * 1000)
  const type = buildCoTType(input.affiliation, input.domain)
  const uid = input.uid ?? `${input.callsign.replace(/\s+/g, '-').toUpperCase()}-${Date.now()}`

  const time = toCoTTime(now)
  const staleStr = toCoTTime(stale)

  const remarksXml = input.remarks
    ? `\n      <remarks>${escapeXml(input.remarks)}</remarks>`
    : ''

  const trackXml =
    input.speed !== undefined && input.course !== undefined
      ? `\n      <track speed="${input.speed.toFixed(2)}" course="${input.course.toFixed(2)}"/>`
      : ''

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<event version="2.0"
       uid="${escapeXml(uid)}"
       type="${type}"
       how="${input.how}"
       time="${time}"
       start="${time}"
       stale="${staleStr}">
  <point lat="${input.lat.toFixed(7)}"
         lon="${input.lon.toFixed(7)}"
         hae="${input.hae.toFixed(1)}"
         ce="9999999.0"
         le="9999999.0"/>
  <detail>
    <contact callsign="${escapeXml(input.callsign)}"/>${trackXml}${remarksXml}
  </detail>
</event>`

  return { xml, uid, type, time, stale: staleStr }
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

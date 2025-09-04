import postalToCity from '../data/postalSample.json'
import schedules from '../data/schedules.json'

export type LookupResult = {
  postal: string
  city: string
  schedule: Record<string, string[] | string>
}

function normalizePostal(p: string): string {
  return p.replace(/[^0-9]/g, '')
}

export async function lookupByPostal(postal7: string): Promise<LookupResult | null> {
  const zip = normalizePostal(postal7)
  const hit = (postalToCity as Record<string, any>)[zip]
  if (!hit) return null
  const areaKey = hit.areaKey as string
  const sched = (schedules as Record<string, any>)[areaKey]
  if (!sched) return null
  return {
    postal: zip,
    city: hit.city,
    schedule: sched.schedule
  }
}

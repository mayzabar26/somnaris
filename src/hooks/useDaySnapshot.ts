import { useSyncExternalStore } from 'react'
import { getDaySnapshot, subscribeDayCycle, type DaySnapshot } from '../theme/dayCycle'

export function useDaySnapshot(): DaySnapshot {
  return useSyncExternalStore(subscribeDayCycle, getDaySnapshot, getDaySnapshot)
}

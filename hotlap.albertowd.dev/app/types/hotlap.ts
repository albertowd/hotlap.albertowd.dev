/** One timed lap from /results/results.json. */
export interface Entry {
  brand: string
  car: string | null
  edition: number
  event: string
  name: string | null
  time: string | null
  video: string | null
  year: number | null
}

/** One event from /results/editions.json. */
export interface Edition {
  bugs: boolean
  clouds: boolean
  date: string
  edition: number
  event: string
  img: string
  light: boolean
  rain: boolean
  results: string[]
  snow: boolean
  tempMax: number
  tempMin: number
  track: string
}

/** An entry joined to the edition it was set in, used by the video lists. */
export interface EntryWithEdition extends Omit<Entry, 'edition'> {
  edition: Edition
}

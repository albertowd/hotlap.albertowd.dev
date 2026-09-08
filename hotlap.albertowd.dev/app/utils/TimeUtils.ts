/**
 * Converts milliseconds to a timestamp string.
 * @param milli Number of milliseconds.
 * @param def Default string on invalid milliseconds.
 * @returns The formatted time string as M:ss.mmmm
 */
export function milliToStr (milli: number, def = '-'): string {
  let str = def
  if (milli) {
    const min = Math.floor(milli / 60000)
    const sec = Math.floor((milli - (min * 60000)) / 1000)
    const secStr = sec.toString().padStart(2, '0')
    const milliStr = Math.floor(milli % 1000).toString().padStart(3, '0')
    str = `${min}:${secStr}.${milliStr}`
  }
  return str
}

/**
 * Converts a date objet into a string with only the Date
 * pattern.
 * @param date Date object.
 * @returns Date as dd/mm/aaaa
 */
export function onlyDate (date: Date): string {
  const day = date.getDate().toString()
  const month = (date.getMonth() + 1).toString()
  return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${date.getFullYear()}`
}

/**
 * Converts a timestamp string into milliseconds.
 * @param str Timestamp string.
 * @param def Default value on invalid string.
 * @returns The number of milliseconds in the string.
 */
export function strToMilli (str: string, def = 9999999): number {
  const parse = str ? str.match(/(\d+):(\d+)\.(\d+)/) : null
  if (!parse) {
    return def
  }
  const [, minutes = '0', seconds = '0', millis = '0'] = parse
  return parseInt(minutes) * 60000 + parseInt(seconds) * 1000 + parseInt(millis)
}

export function toDate (date: string): string {
  return onlyDate(new Date(date))
}

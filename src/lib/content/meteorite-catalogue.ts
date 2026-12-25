/**
 * Meteorites whose location is the same (within 40 km) in two open databases,
 * Wikidata (CC0) and DBpedia (CC BY-SA, from Wikipedia), read on 24 December 2026.
 * NASA removed the « Meteorite Landings » file SolarScope used to read.
 * For Ensisheim and Karoonda, one base only had the town, which matches.
 * A mass is given only when a second source agrees (the other base or the list
 * this catalogue replaced); otherwise it is null.
 */
export type MeteoriteFamily = 'stone' | 'iron' | 'mixed' | 'space'

export interface Meteorite {
  fr: string
  en: string
  family: MeteoriteFamily
  lat: number
  lon: number
  /** true: seen falling; false: found on the ground; null: the sources do not say. */
  fell: boolean | null
  year: number | null
  massG: number | null
}

type Row = [fr: string, en: string, family: MeteoriteFamily, lat: number, lon: number, fell: boolean | null, year: number | null, massG: number | null]

const ROWS: Row[] = [
  ["Aarhus", "Aarhus", "stone", 56.18, 10.23, true, 1951, 720],
  ["Abee", "Abee", "stone", 54.24, -113.02, true, 1952, null],
  ["Ackerly", "Ackerly", "stone", 32.59, -101.77, false, 1995, null],
  ["Adelie Land", "Adelie Land", "stone", -67.18, 142.38, false, 1912, null],
  ["Adhi Kot", "Adhi Kot", "stone", 32.1, 71.8, true, 1919, 4240],
  ["Adzhi-Bogdo", "Adzhi-Bogdo", "stone", 44.83, 95.17, false, 1949, null],
  ["Agen", "Agen", "stone", 44.22, 0.62, true, 1814, 30000],
  ["Akbarpur", "Akbarpur", "stone", 29.72, 77.95, true, 1838, 1800],
  ["Alais", "Alais", "stone", 44.12, 4.08, true, 1806, null],
  ["Albareto", "Albareto", "stone", 44.65, 11.02, true, 1766, 2000],
  ["Albin", "Albin", "mixed", 41.5, -104.1, false, 1915, 37600],
  ["Allan Hills 81005", "Allan Hills 81005", "space", -76.83, 158.26, false, 1982, null],
  ["ALH 84001", "Allan Hills 84001", "space", -76.92, 156.77, false, 1984, 1931],
  ["Allan Hills 77005", "Allan Hills A77005", "space", -76.72, 159.67, false, 1977, 482],
  ["Allegan", "Allegan", "stone", 42.53, -85.88, true, 1899, 32000],
  ["Allende", "Allende", "stone", 26.97, -105.32, true, 1969, 2000000],
  ["Ambapur Nagla", "Ambapur Nagla", "stone", 27.67, 78.25, true, 1895, 6400],
  ["Andura", "Andura", "stone", 20.88, 76.87, true, null, null],
  ["Angers", "Angers", "stone", 47.37, -0.55, true, 1822, null],
  ["Angra dos Reis", "Angra dos Reis", "stone", -22.97, -44.32, true, 1869, null],
  ["Ankober", "Ankober", "stone", 9.53, 39.72, true, 1942, null],
  ["Anlong", "Anlong", "stone", 25.15, 105.18, true, 1971, null],
  ["Annaheim", "Annaheim", "iron", 52.4, -104.85, true, 1914, null],
  ["Appley Bridge", "Appley Bridge", "stone", 53.58, -2.72, true, 1914, null],
  ["Arbol Solo", "Arbol Solo", "stone", -33.0, -66.0, true, 1954, null],
  ["Archie", "Archie", "stone", 38.5, -94.3, true, null, null],
  ["Arroyo Aguiar", "Arroyo Aguiar", "stone", -31.42, -60.67, true, 1950, null],
  ["Assisi", "Assisi", "stone", 43.03, 12.55, true, null, null],
  ["Avanhandava", "Avanhandava", "stone", -21.46, -49.95, true, 1952, 9330],
  ["Bacubirito", "Bacubirito", "iron", 26.2, -107.83, null, 1863, null],
  ["Baszkówka", "Baszkówka", "stone", 52.03, 20.93, true, 1994, null],
  ["Bear Creek", "Bear Creek", "iron", 39.6, -105.3, false, null, null],
  ["Beardsley", "Beardsley", "stone", 39.8, -101.2, null, 1929, null],
  ["Bellsbank", "Bellsbank", "iron", -28.08, 24.08, false, 1955, null],
  ["Bendegó", "Bendegó", "iron", -10.12, -39.26, false, 1784, 5360000],
  ["Benton", "Benton", "stone", 45.95, -67.55, true, null, null],
  ["Bialystok", "Bialystok", "stone", 53.1, 23.2, true, 1827, null],
  ["Blithfield", "Blithfield", "stone", 45.51, -76.97, null, 1910, null],
  ["Bovedy", "Bovedy", "stone", 54.57, -6.33, true, 1969, 5460],
  ["Brachina", "Brachina", "stone", -31.3, 138.38, false, 1974, null],
  ["Brahine", "Brahin", "mixed", 52.5, 30.33, false, 1807, null],
  ["Braunschweig", "Braunschweig", "stone", 52.23, 10.52, true, 2013, null],
  ["Brenham", "Brenham", "mixed", 37.58, -99.16, false, 1882, 4300000],
  ["Buzzard Coulee", "Buzzard Coulee", "stone", 53.0, -109.85, null, 2008, 41000],
  ["Campo del Cielo", "Campo del Cielo", "iron", -27.63, -61.7, false, 1576, null],
  ["Canyon Diablo", "Canyon Diablo", "iron", 35.05, -111.03, false, 1891, 30000000],
  ["Cap York", "Cape York", "iron", 76.13, -64.93, null, 1894, null],
  ["Chambord", "Chambord", "iron", 48.42, -72.03, null, 1904, null],
  ["Chassigny", "Chassigny", "space", 47.72, 5.37, null, 1815, null],
  ["Chelyabinsk", "Chelyabinsk", "stone", 54.95, 60.33, true, 2013, null],
  ["Chergach", "Chergach", "stone", 23.7, -5.01, true, null, null],
  ["Chinga", "Chinga", "iron", 51.06, 94.4, false, 1913, null],
  ["Claxton", "Claxton", "stone", 32.15, -81.9, true, 1984, null],
  ["Coahuila", "Coahuila", "iron", 28.7, -102.73, false, 1837, null],
  ["Cranbourne", "Cranbourne", "iron", -38.1, 145.3, false, 1854, null],
  ["D'Orbigny", "D'Orbigny", "stone", -37.67, -61.65, false, 1979, null],
  ["Dimmitt", "Dimmitt", "stone", 34.58, -102.17, false, 1942, 200000],
  ["Dingle Dell", "Dingle Dell", "stone", -29.21, 116.22, true, 2016, null],
  ["Dronino", "Dronino", "iron", 54.75, 41.42, false, 2002, null],
  ["Eagle Station", "Eagle Station", "mixed", 38.62, -84.97, false, 1880, null],
  ["Elbogen", "Elbogen", "iron", 50.18, 12.75, null, 1400, null],
  ["Ensisheim", "Ensisheim", "stone", 47.87, 7.35, true, 1492, null],
  ["EC 002", "Erg Chech 002", "stone", 26.03, -1.61, false, 2020, null],
  ["Esquel", "Esquel", "mixed", -42.9, -71.33, false, 1951, 755000],
  ["Faith", "Faith", "stone", 45.33, -102.08, false, 1952, null],
  ["Fukang", "Fukang", "mixed", 44.43, 87.63, false, 2000, 1003000],
  ["Gao-Guenie", "Gao-Guenie", "stone", 11.65, -2.18, true, 1960, null],
  ["Gay Gulch", "Gay Gulch", "iron", 63.92, -139.33, null, 1901, null],
  ["Gebel Kamil", "Gebel Kamil", "iron", 22.02, 26.09, false, 2009, null],
  ["Gibeon", "Gibeon", "iron", -25.12, 17.77, false, 1838, 26000000],
  ["Goose Lake", "Goose Lake", "iron", 41.98, -120.54, false, 1938, null],
  ["Hoba", "Hoba", "iron", -19.59, 17.93, null, 1920, 60000000],
  ["Homestead", "Homestead", "stone", 41.8, -91.87, true, 1875, null],
  ["Hraschina", "Hraschina", "iron", 46.1, 16.33, true, 1751, null],
  ["Huckitta", "Huckitta", "mixed", -22.37, 135.77, false, 1924, null],
  ["Imilac", "Imilac", "mixed", -24.21, -68.81, false, 1822, null],
  ["Itqiy", "Itqiy", "stone", 26.59, -12.95, true, 1990, null],
  ["Jbilet Winselwan", "Jbilet Winselwan", "stone", 20.67, -11.68, false, 2013, null],
  ["Jodzie", "Jodzie", "stone", 55.45, 24.35, true, 1877, null],
  ["Kaidun", "Kaidun", "stone", 15.0, 48.3, true, 1980, 2000],
  ["Kainsaz", "Kainsaz", "stone", 55.43, 53.25, true, 1937, null],
  ["Karoonda", "Karoonda", "stone", -35.1, 139.93, true, 1930, null],
  ["Kesen", "Kesen", "stone", 38.99, 141.62, null, 1850, null],
  ["Khatyrka", "Khatyrka", "stone", 62.65, 174.5, false, 2011, null],
  ["Krasnoïarsk", "Krasnojarsk", "mixed", 54.9, 91.8, false, 1749, null],
  ["L'Aigle", "L'Aigle", "stone", 48.8, 0.6, true, 1803, null],
  ["Lac Dodon", "Lac Dodon", "iron", 45.95, -73.92, null, 1993, null],
  ["Loreto", "Loreto", "iron", 26.01, -111.34, false, 1896, null],
  ["Marilia", "Marilia", "stone", -22.25, -49.93, true, 1971, 2500],
  ["Maryborough", "Maryborough", "stone", -37.09, 143.74, false, 2015, null],
  ["Middlesbrough", "Middlesbrough", "stone", 54.55, -1.21, true, 1881, null],
  ["Millbillillie", "Millbillillie", "stone", -26.45, 120.37, true, 1960, null],
  ["Mineo", "Mineo", "mixed", 37.28, 14.7, true, 1826, null],
  ["Monte Milone", "Monte Milone", "stone", 43.27, 13.35, true, 1846, null],
  ["Moss", "Moss", "stone", 59.43, 10.7, true, null, null],
  ["Mundrabilla", "Mundrabilla", "iron", -30.78, 127.55, null, 1911, null],
  ["Muonionalusta", "Muonionalusta", "iron", 67.8, 23.11, false, 1906, null],
  ["Murchison", "Murchison", "stone", -36.62, 145.2, true, 1969, 100000],
  ["Murrili", "Murrili", "stone", -29.26, 137.54, true, 2015, null],
  ["Nakhla", "Nakhla", "space", 31.15, 30.35, true, 1911, null],
  ["Nantan", "Nantan", "iron", 25.1, 107.7, null, 1958, null],
  ["Neuschwanstein", "Neuschwanstein", "stone", 47.56, 10.75, true, 2002, null],
  ["Nōgata", "Nogata", "stone", 33.73, 130.75, true, null, null],
  ["Norton County", "Norton County", "stone", 39.68, -99.87, true, 1948, 1100000],
  ["Novato", "Novato", "stone", 38.1, -122.6, true, 2012, null],
  ["Old Woman", "Old Woman", "iron", 34.58, -115.23, false, 1975, null],
  ["Oldenburg (1930)", "Oldenburg (1930)", "stone", 52.95, 8.17, true, 1930, null],
  ["Omolon", "Omolon", "mixed", 64.02, 161.81, true, null, null],
  ["Orgueil", "Orgueil", "stone", 43.88, 1.38, true, 1864, 14000],
  ["Ornans", "Ornans", "stone", 47.12, 6.15, true, 1868, null],
  ["Osseo", "Osseo", "iron", 47.65, -80.08, null, 1931, null],
  ["Ourique", "Ourique", "stone", 37.61, -8.28, true, 1998, null],
  ["Padvarninkai", "Padvarninkai", "stone", 55.67, 25.0, true, 1929, null],
  ["Pallasovka", "Pallasovka", "mixed", 49.87, 46.61, false, 1990, null],
  ["Paragould", "Paragould", "stone", 36.0, -90.52, null, 1930, null],
  ["Park Forest", "Park Forest", "stone", 41.48, -87.68, true, 2003, 18000],
  ["Patos de Minas", "Patos de Minas", "iron", -18.58, -46.53, false, 1925, 218400],
  ["Pavlovka", "Pavlovka", "stone", 52.03, 43.0, true, 1882, null],
  ["Peace River", "Peace River", "stone", 56.13, -117.93, true, 1963, null],
  ["Peekskill", "Peekskill", "stone", 41.29, -73.92, true, 1992, null],
  ["Penouille", "Penouille", "iron", 48.85, -64.43, null, 1984, null],
  ["Příbram", "Pribram", "stone", 49.66, 14.2, true, 1959, null],
  ["Pultusk", "Pultusk", "stone", 52.77, 21.27, true, 1868, null],
  ["Qidong", "Qidong", "stone", 32.08, 121.5, null, null, null],
  ["Richardton", "Richardton", "stone", 46.62, -102.27, true, 1918, null],
  ["Santa Vitoria do Palmar", "Santa Vitoria do Palmar", "stone", -33.51, -53.41, true, 1997, null],
  ["Sayh al Uhaymir 169", "Sayh al Uhaymir 169", "space", 20.57, 57.32, false, 2002, null],
  ["Serra Pelada", "Serra Pelada", "stone", -5.95, -49.65, true, 2010, null],
  ["Seymchan", "Seymchan", "mixed", 62.9, 152.43, false, 1967, null],
  ["Shergotty", "Shergotty", "space", 24.57, 84.79, null, 1865, null],
  ["Sikhote-Aline", "Sikhote-Alin", "iron", 46.16, 134.65, true, 1947, null],
  ["Sołtmany", "Sołtmany", "stone", 54.0, 22.0, true, 2011, null],
  ["Springwater", "Springwater", "mixed", 51.97, -108.37, false, 1931, null],
  ["St-Robert", "St-Robert", "stone", 45.97, -73.0, true, null, null],
  ["Stannern", "Stannern", "stone", 49.28, 15.57, true, 1808, null],
  ["Strathmore", "Strathmore", "stone", 56.58, -3.25, true, 1917, null],
  ["Suizhou", "Suizhou", "stone", 31.62, 113.47, true, 1986, null],
  ["Sulagiri", "Sulagiri", "stone", 12.03, 78.03, true, null, null],
  ["Sylacauga", "Sylacauga", "stone", 33.19, -86.29, true, 1954, null],
  ["Tagish Lake", "Tagish Lake", "stone", 59.7, -134.2, true, 2000, null],
  ["Tamdakht", "Tamdakht", "stone", 31.16, -7.01, true, 2008, null],
  ["Tenham", "Tenham", "stone", -25.73, 142.95, null, 1879, null],
  ["Tlacotepec", "Tlacotepec", "iron", 18.65, -97.55, false, 1903, null],
  ["Toluca", "Toluca", "iron", 19.57, -99.57, false, 1776, null],
  ["Treysa", "Treysa", "iron", 50.94, 9.16, true, 1916, null],
  ["Tucson ring", "Tucson ring", "iron", 31.85, -110.97, false, 1850, null],
  ["Twannberg", "Twannberg", "iron", 47.12, 7.18, false, 1984, null],
  ["Varre-Sai", "Varre-Sai", "stone", -20.85, -41.75, true, 2010, null],
  ["Vermillion", "Vermillion", "mixed", 39.74, -96.36, false, 1991, null],
  ["Wedderburn", "Wedderburn", "iron", -36.43, 143.63, false, 1951, null],
  ["Weston", "Weston", "stone", 41.23, -73.37, true, 1807, null],
  ["Willamette", "Willamette", "iron", 45.37, -122.58, false, 1902, null],
  ["Winchcombe", "Winchcombe", "stone", 51.95, -1.98, true, 2021, 602],
  ["Winona", "Winona", "stone", 35.2, -111.4, false, 1928, null],
  ["Wold Cottage", "Wold Cottage", "stone", 54.14, -0.41, true, 1795, null],
  ["Yamato 000593", "Yamato 000593", "space", -71.5, 35.67, false, 2000, null],
  ["Yamato 691", "Yamato 691", "stone", -71.83, 36.25, false, 1969, null],
  ["Yamato 791197", "Yamato 791197", "space", -71.5, 35.67, false, 1979, null],
  ["Yardymly", "Yardymly", "iron", 38.93, 48.25, true, 1959, null],
  ["Zagami", "Zagami", "space", 11.73, 7.08, true, 1962, null],
  ["Zaklodzie", "Zaklodzie", "stone", 50.76, 22.87, false, 1998, null],
  ["Łowicz", "Łowicz", "mixed", 52.0, 19.92, true, 1935, null],
  ["Žemaitkiemis", "Žemaitkiemis", "stone", 55.3, 25.0, true, 1933, null],
]

export const METEORITES: Meteorite[] = ROWS.map(([fr, en, family, lat, lon, fell, year, massG]) => ({ fr, en, family, lat, lon, fell, year, massG }))

const EARTH_RADIUS_KM = 6_371

export function distanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const rad = Math.PI / 180
  const a = Math.sin(((lat2 - lat1) * rad) / 2) ** 2 + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(((lon2 - lon1) * rad) / 2) ** 2
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a))
}

/** Closest meteorites of the catalogue, worked out in the browser: the position never leaves the device. */
export function nearestMeteorites(lat: number, lon: number, limit = 5): (Meteorite & { km: number })[] {
  return METEORITES.map(meteorite => ({ ...meteorite, km: Math.round(distanceKm(lat, lon, meteorite.lat, meteorite.lon)) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, limit)
}

export function massLabel(grams: number, locale: 'fr' | 'en'): string {
  const format = (value: number, digits: number) => value.toLocaleString(locale === 'en' ? 'en-GB' : 'fr-FR', { maximumFractionDigits: digits })
  if (grams >= 1_000_000) return `${format(grams / 1_000_000, 1)} ${grams >= 2_000_000 ? 'tonnes' : 'tonne'}`
  if (grams >= 1_000) return `${format(grams / 1_000, 1)} kg`
  return `${format(grams, 0)} g`
}

/** « Vue tomber en 1864 », « Trouvée en 1920 »… only what the sources say. */
export function meteoriteStory({ fell, year }: Meteorite, locale: 'fr' | 'en'): string {
  const verb = locale === 'en'
    ? (fell ? 'Seen falling' : fell === false ? 'Found on the ground' : 'Discovered')
    : (fell ? 'Vue en train de tomber' : fell === false ? 'Trouvée au sol' : 'Découverte')
  if (year === null) return fell === null ? (locale === 'en' ? 'Unknown year' : 'Année inconnue') : verb
  return `${verb} ${locale === 'en' ? 'in' : 'en'} ${year}`
}

export interface AirportType {
  code: string;
  description: string;
}

export interface Country {
  id: number;
  code: string;
  name: string;
  continent: string;
  wikipedia_link: string;
  keywords: string;
}

export interface Region {
  id: number;
  code: string;
  local_code: string;
  name: string;
  continent: string;
  iso_country: string;
  wikipedia_link: string;
  keywords: string;
}

export interface Runway {
  id: number;
  airport_ref: number;
  airport_ident: string;
  length_ft: number;
  width_ft: number;
  surface: string;
  lighted: number;
  closed: number;
  le_ident: string;
  le_latitude_deg: number | null;
  le_longitude_deg: number | null;
  le_elevation_ft: number | null;
  le_heading_degt: number;
  le_displaced_threshold_ft: number | null;
  he_ident: string;
  he_latitude_deg: number | null;
  he_longitude_deg: number | null;
  he_elevation_ft: number | null;
  he_heading_degt: number;
  he_displaced_threshold_ft: number | null;
}

export interface Frequency {
  id: number;
  airport_ref: number;
  airport_ident: string;
  type: string;
  description: string;
  frequency_mhz: number;
}

export interface Navaid {
  id: number;
  filename: string;
  ident: string;
  name: string;
  type: string;
  frequency_khz: number;
  latitude_deg: number;
  longitude_deg: number;
  elevation_ft: number | null;
  iso_country: string;
  dme_frequency_khz: number | null;
  dme_channel: string;
  dme_latitude_deg: number | null;
  dme_longitude_deg: number | null;
  dme_elevation_ft: number | null;
  slaved_variation_deg: string;
  magnetic_variation_deg: number;
  usagetype: string;
  power: string;
  associated_airport: string;
}

export interface Airport {
  id: number;
  ident: string;
  type: string;
  name: string;
  latitude_deg: number;
  longitude_deg: number;
  elevation_ft: number;
  continent: string;
  iso_country: string;
  iso_region: string;
  municipality: string;
  scheduled_service: string;
  gps_code: string;
  iata_code: string;
  local_code: string;
  home_link: string;
  wikipedia_link: string;
  keywords: string;
  airport_type: AirportType;
  country: Country;
  region: Region;
  runways: Runway[];
  frequencies: Frequency[];
  navaids: Navaid[];
}

export type AirportResponse = Airport[] | Airport;

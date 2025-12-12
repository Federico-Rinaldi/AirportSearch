'use client';

import { atom, PrimitiveAtom } from 'jotai';
import { AirportResponse } from '@/data/airport-data.model';
import { AppData } from '@/data/app.store';

export const airportState: PrimitiveAtom<AirportResponse[]> = atom([] as AirportResponse[]);
export const appState: PrimitiveAtom<AppData> = atom({} as AppData);
export const selectedAirportState: PrimitiveAtom<AirportResponse | null> = atom(
  null as AirportResponse | null
);

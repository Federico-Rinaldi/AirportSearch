'use client';

import { ChangeEvent, useRef, useState } from 'react';
import { IconSearch } from '@tabler/icons-react';
import type { AxiosResponse } from 'axios';
import { useAtom } from 'jotai';
import { isNull } from 'lodash';
import { Autocomplete, AutocompleteProps, CloseButton, Loader } from '@mantine/core';
import { AirportResponse } from '@/data/airport-data.model';
import { airportState, appState, selectedAirportState } from '@/data/store';
import { api } from '@/services/http-service';

const MIN_CHARS = 2;
const DEBOUNCE_MS = 800;

const Search = (props: AutocompleteProps) => {
  const [data, setData] = useAtom(airportState);
  const [getAppState, setAppState] = useAtom(appState);
  const [selected, setSelected] = useAtom(selectedAirportState);

  const timeoutRef = useRef<number | undefined>(undefined);
  const lastQueryRef = useRef<string>(''); // ultima query effettiva già chiamata
  const [value, setValue] = useState('');
  //const { onChange: propOnChange, value: propValue, ...rest } = props;
  const {
    onChange: propOnChange,
    value: propValue,
    defaultValue: propDefaultValue,
    ...rest
  } = props;

  const changeLoader = (val: boolean) => {
    setAppState((currentState) => ({
      ...currentState,
      isLoading: val,
    }));
  };

  const loadDataFromAPI = async (val: string) => {
    try {
      const response: AxiosResponse = await api.get(`airportByName/${encodeURIComponent(val)}`);
      if (!response.status || response.status !== 200) {
        throw new Error('Network response was not ok');
      }
      const airports: AirportResponse[] = response.data;
      setData(airports);
      lastQueryRef.current = val; // segna l'ultima query eseguita con successo
    } catch (error) {
      setData([]);
      setValue('');
      setAppState((currentState) => ({
        ...currentState,
        isModalOpen: true,
        modalData: {
          isError: true,
          title: 'Error',
          message: error instanceof Error ? error.message : 'Unknown error',
          color: 'red',
        },
      }));
      lastQueryRef.current = ''; // reset su errore
    }
  };

  const handleChange = (val: string) => {
    // Cancella timeout precedente
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
    }

    setValue(val);

    // Se il valore è vuoto resetta tutto
    if (val.trim().length === 0) {
      changeLoader(false);
      setData([]);
      return;
    }

    const airportsData = Array.isArray(data) ? data : data ? [data] : [];
    // Se l'utente ha digitato qualcosa che corrisponde esattamente a una voce già caricata,
    // probabilmente è una selezione: NON chiamare l'API.
    // Nota: confrontiamo con la rappresentazione che mostri nell'autocomplete.
    const formattedData = airportsData.map((a: any) => `${a.name} (${a.ident})`);
    if (formattedData.includes(val)) {
      // valore corrisponde ad una voce esistente — non fare chiamata
      changeLoader(false);
      return;
    }

    // Se abbiamo già fatto la stessa query, evita di rifare la richiesta
    if (val === lastQueryRef.current) {
      changeLoader(false);
      return;
    }

    // Se la lunghezza è sotto la soglia, non chiamare l'API
    if (val.trim().length < MIN_CHARS) {
      changeLoader(false);
      return;
    }

    // Altrimenti debounce e chiama API
    changeLoader(true);
    timeoutRef.current = window.setTimeout(() => {
      changeLoader(false);
      loadDataFromAPI(val);
    }, DEBOUNCE_MS) as unknown as number;
  };

  const handleChangeWrapper = (val: string) => {
    handleChange(val);
    if (!propOnChange) {
      return;
    }

    const fn = propOnChange as unknown;
    if (typeof fn === 'function') {
      // prova a chiamare la versione (v: string) => void
      try {
        (fn as (v: string) => void)(val);
        return;
      } catch {
        // fallthrough verso il fallback evento
      }

      // fallback: chiama come ChangeEventHandler<HTMLInputElement>
      const ev = { target: { value: val } } as unknown as ChangeEvent<HTMLInputElement>;
      (fn as (e: ChangeEvent<HTMLInputElement>) => void)(ev);
    }
  };

  const handleSelect = (item: string) => {
    const airportsData = Array.isArray(data) ? data : data ? [data] : [];
    const selectedAirport = airportsData.find((a: any) => `${a.name} (${a.ident})` === item);
    if (selectedAirport) {
      setSelected(selectedAirport);
    }
  };

  const handleClear = () => {
    setValue('');
    setData([]);
    setSelected(null);
  };

  const airportsData = Array.isArray(data) ? data : data ? [data] : [];
  return (
    <Autocomplete
      value={value}
      onChange={handleChangeWrapper}
      onOptionSubmit={handleSelect}
      data={airportsData.map((airport: any) => `${airport.name} (${airport.ident})`)}
      radius="xl"
      size="lg"
      placeholder="Search airports by city or ICAO code"
      rightSectionWidth={42}
      leftSection={<IconSearch size={18} stroke={1.5} />}
      rightSection={
        getAppState.isLoading && isNull(selected) ? (
          <Loader size={16} />
        ) : (
          <CloseButton onClick={handleClear} />
        )
      }
      {...rest}
    />
  );
};

export default Search;

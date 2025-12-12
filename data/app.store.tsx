import { Parametri } from '@/props/Parametri';

export interface AppStore {
  isLoading: boolean;
  isError: boolean;
  isModalOpen: boolean;
  modalData: Parametri;
  pageSelected: string;
}

export type AppData = AppStore;

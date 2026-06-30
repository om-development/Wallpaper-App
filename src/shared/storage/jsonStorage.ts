import { StateStorage } from 'zustand/middleware';
import { storage } from './mmkv';

/**
 * Zustand-compatible custom storage wrapper around MMKV.
 * This satisfies StateStorage interface requirements for persist middleware.
 */
export const jsonStorage: StateStorage = {
  getItem: (name: string): string | null => {
    return storage.getString(name) ?? null;
  },
  setItem: (name: string, value: string): void => {
    storage.set(name, value);
  },
  removeItem: (name: string): void => {
    storage.delete(name);
  },
};

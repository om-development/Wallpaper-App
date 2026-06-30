import { MMKV } from 'react-native-mmkv';

export const storage = new MMKV({ id: 'wallpaper-app-storage' });

/**
 * Retrieve a string value from MMKV.
 */
export function getString(key: string, fallback: string = ''): string {
  try {
    return storage.getString(key) ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * Persist a string value to MMKV.
 */
export function setString(key: string, value: string): void {
  try {
    storage.set(key, value);
  } catch (error) {
    console.error(`MMKV setString failed for key "${key}":`, error);
  }
}

/**
 * Retrieve a parsed JSON object from MMKV.
 */
export function getJson<T>(key: string, fallback: T): T {
  const raw = storage.getString(key);
  if (!raw) return fallback;

  try {
    return JSON.parse(raw) as T;
  } catch (error) {
    console.warn(`MMKV parsing JSON failed for key "${key}":`, error);
    return fallback;
  }
}

/**
 * Persist a JSON object to MMKV.
 */
export function setJson<T>(key: string, value: T): void {
  try {
    storage.set(key, JSON.stringify(value));
  } catch (error) {
    console.error(`MMKV setJson failed for key "${key}":`, error);
  }
}

/**
 * Remove an item from storage.
 */
export function remove(key: string): void {
  try {
    storage.delete(key);
  } catch (error) {
    console.error(`MMKV delete failed for key "${key}":`, error);
  }
}

/**
 * Clear all stored keys.
 */
export function clearAll(): void {
  try {
    storage.clearAll();
  } catch (error) {
    console.error('MMKV clearAll failed:', error);
  }
}

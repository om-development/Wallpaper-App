import { MMKV } from '@react-native-mmkv/storage';
import { initializeApp } from '@react-native-firebase/app'; // placeholder if needed

// Initialize any async resources needed before app starts.
export const bootstrap = async (): Promise<void> => {
  // MMKV storage is ready by default, but we can perform any migration here.
  // Example: ensure a default namespace exists.
  // No async work currently; kept for future extensions.
  return;
};

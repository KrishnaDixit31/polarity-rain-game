import AsyncStorage from "@react-native-async-storage/async-storage";

const BEST_KEY = "polarity-rain:best";
const SETTINGS_KEY = "polarity-rain:settings";

export const DEFAULT_SETTINGS = {
  sound: true,
  music: true,
  haptics: true,
  shake: false,
};

export async function getBest() {
  try {
    const value = await AsyncStorage.getItem(BEST_KEY);
    return value ? Number(value) || 0 : 0;
  } catch {
    return 0;
  }
}

export async function saveBest(score) {
  try {
    const best = await getBest();
    if (score > best) {
      await AsyncStorage.setItem(BEST_KEY, String(score));
      return true;
    }
  } catch {}
  return false;
}

export async function resetBest() {
  try {
    await AsyncStorage.removeItem(BEST_KEY);
  } catch {}
}

export async function getSettings() {
  try {
    const raw = await AsyncStorage.getItem(SETTINGS_KEY);
    return { ...DEFAULT_SETTINGS, ...(raw ? JSON.parse(raw) : {}) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function saveSettings(settings) {
  try {
    await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {}
}

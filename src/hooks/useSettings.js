import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { DEFAULT_SETTINGS, getSettings, saveSettings } from "../libs/storage";
import { DeviceEventEmitter } from "react-native";

export const SETTINGS_CHANGED_EVENT = "settingsChanged";

// Settings ko load, toggle aur save karta hai. Screen par wapas aane par dobara load hota hai.
export function useSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getSettings().then((s) => {
        if (alive) {
          setSettings(s);
          setLoaded(true);
        }
      });
      return () => {
        alive = false;
      };
    }, []),
  );

  // load hone ke baad save, warna defaults saved values ko overwrite kar denge
  useEffect(() => {
    if (loaded) {
      saveSettings(settings);
      DeviceEventEmitter.emit(SETTINGS_CHANGED_EVENT, settings);
    }
  }, [settings, loaded]);

  const toggle = useCallback((key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return { settings, loaded, toggle };
}

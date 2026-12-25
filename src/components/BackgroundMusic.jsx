import { useAudioPlayer } from "expo-audio";
import { usePathname } from "expo-router";
import { useEffect, useState } from "react";
import { DeviceEventEmitter } from "react-native";
import { SETTINGS_CHANGED_EVENT } from "../hooks/useSettings";

export default function BackgroundMusic({ enabled, settingsLoaded }) {
  const pathname = usePathname();

  const player = useAudioPlayer(require("../../assets/audio/music.mp3"));
  const [musicEnabled, setMusicEnabled] = useState(enabled);

  useEffect(() => {
    const subscription = DeviceEventEmitter.addListener(
      SETTINGS_CHANGED_EVENT,
      (settings) => {
        if (typeof settings?.music === "boolean") {
          setMusicEnabled(settings.music);
        }
      },
    );

    return () => subscription.remove();
  }, []);

  useEffect(() => {
    setMusicEnabled(enabled);
  }, [enabled]);

  useEffect(() => {
    player.loop = true;
    player.volume = 0.3;

    if (!settingsLoaded) return;

    if (musicEnabled && pathname !== "/game") {
      player.play();
    } else {
      player.pause();
    }
  }, [musicEnabled, player, pathname, settingsLoaded]);

  return null;
}

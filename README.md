# Polarity Rain

A fast-paced polarity-switching arcade game built with Expo and React Native. Move your magnet, flip its charge, and catch falling orbs with the opposite sign to build your score. One wrong match costs a heart.

## Screenshots

<table>
  <tr>
    <td align="center"><img src="assets/images/demoHome.jpeg" width="140" alt="Polarity Rain home screen" /><br /><sub>Home</sub></td>
    <td align="center"><img src="assets/images/demoGame.jpeg" width="140" alt="Polarity Rain gameplay screen" /><br /><sub>Gameplay</sub></td>
    <td align="center"><img src="assets/images/demoGuide.jpeg" width="140" alt="Polarity Rain instructions screen" /><br /><sub>How to play</sub></td>
    <td align="center"><img src="assets/images/demoSetting.jpeg" width="140" alt="Polarity Rain settings screen" /><br /><sub>Settings</sub></td>
  </tr>
</table>

## Features

- **Polarity-based arcade gameplay:** catch opposite-sign orbs to score; matching signs cost a heart.
- **Simple touch controls:** drag to move the player and tap to switch between positive and negative polarity.
- **Three-heart challenge:** keep playing while you have hearts left, then try again from the game-over screen.
- **Pause and resume:** pause a round at any time; gameplay also pauses when the app leaves the foreground.
- **Personal best:** your best score is saved on the device and can be reset from Settings.
- **Audio and feedback controls:** independently toggle sound effects, background music, haptics, and screen shake.
- **Quick-start guide:** learn the rules and controls from the in-app How to play screen.
- **Arcade presentation:** animated falling orbs, score and heart indicators, a dark dotted playfield, and polarity-colored effects.

## How to play

1. Press **Play** on the home screen.
2. **Drag** the player horizontally to position it beneath falling orbs.
3. **Tap** the player to switch its polarity.
4. Catch an orb with the **opposite** sign to earn a point.
5. Avoid orbs with the **same** sign: each collision costs one of your three hearts.
6. When the round ends, play again or return home and compare your score with your personal best.

## Learning journey

Polarity Rain is a practical journey through building a small, complete mobile game—from organizing screens to implementing a responsive real-time game loop.

1. **Set up an Expo app** — configure the app identity, assets, platform settings, and Expo Router entry point.
2. **Build a screen-based experience** — create the home, game, guide, and settings screens, then connect them with file-based navigation.
3. **Design touch controls** — use gestures for horizontal movement and polarity switching, with movement constrained to the play area.
4. **Create the game loop** — update falling-orb movement with gravity on animation frames and check collisions between circular game objects.
5. **Keep gameplay animated** — use Reanimated shared values and animated styles for player movement, color changes, and hit feedback.
6. **Connect gameplay to React Native UI** — display score, remaining hearts, pause controls, and end-of-round actions while keeping frame-by-frame work off the regular React render path.
7. **Add native-feeling feedback** — integrate sound effects, looping music, and optional haptics using Expo modules.
8. **Persist player preferences and progress** — store settings and the best score locally with AsyncStorage, and provide a reset action.
9. **Handle real app states** — pause gameplay when the app goes into the background and respect the player's audio and feedback preferences.
10. **Polish the experience** — add safe-area-aware layouts, accessible button labels, visual instructions, and a consistent theme.

### Core hands-on learning

- **Real-time game loop with Reanimated:** use `useFrameCallback` to advance falling orbs frame by frame, apply gravity, and detect collisions. Reanimated shared values keep fast-changing game state and player animations responsive.
- **Bridging game events to React:** use Worklets and `scheduleOnRN` to send discrete events—such as score changes, lost hearts, and sound triggers—from the animation loop to React Native.
- **Game audio with Expo Audio:** play a looping background track and event-based effects for collecting, collisions, and polarity flips; connect playback to the player's sound and music settings.
- **Tactile feedback with Expo Haptics:** trigger optional impact feedback during gameplay and let players turn haptics on or off in Settings.

## Topics and technologies

| Area | What the project uses |
|---|---|
| App framework | React Native 0.86 and Expo SDK 57 |
| Navigation | Expo Router with file-based routes |
| Language | JavaScript with JSX |
| Gestures | React Native Gesture Handler |
| Animation and game timing | Reanimated `useFrameCallback`, shared values, animated styles, and Worklets |
| Game mechanics | Gravity-based movement, circle collision detection, score, lives, pause, and restart |
| Audio | Expo Audio for background music and sound effects |
| Haptics | Expo Haptics for optional impact feedback |
| Local persistence | AsyncStorage for settings and best score |
| UI and visuals | Safe Area Context, React Native SVG, Lucide icons, and project assets |

## Getting started

### Prerequisites

- Node.js and npm
- A device or emulator for Android/iOS, or a browser for web

### Install and run

```bash
git clone https://github.com/KrishnaDixit31/polarity-rain-game.git
cd polarity-rain-game
npm install
npx expo start
```

Use the Expo CLI prompts to open the app on a connected device or emulator, or run one of the platform scripts below.

### Available scripts

| Command | Description |
|---|---|
| `npm start` | Start the Expo development server |
| `npm run android` | Start Expo and open the Android target |
| `npm run ios` | Start Expo and open the iOS target |
| `npm run web` | Start the web target |
| `npm run lint` | Run Expo's ESLint checks |

## Project structure

```text
assets/
  audio/                  Background music and game sound effects
  images/                 App artwork and README screenshots
src/
  app/                    Expo Router screens: home, game, guide, settings
  components/             Reusable game and screen components
  constants/              Game configuration and theme
  hooks/                  Settings hook
  libs/                   Local storage helpers
```

## Configuration

App metadata, icons, splash screen, URL scheme, and Expo plugins are configured in [`app.json`](app.json). EAS build profiles are defined in [`eas.json`](eas.json).

## License

See [`LICENSE`](LICENSE) for license details.

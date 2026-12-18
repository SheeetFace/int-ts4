import { useDisclosure } from '@mantine/hooks';
import { Header } from './components/Header';
import { SettingsDialog } from './features/settings/SettingsDialog';
import { GameScreen } from './features/game/GameScreen/GameScreen';

export default function App() {
  const [settingsOpened, { open: openSettings, close: closeSettings }] = useDisclosure(false);

  return (
    <>
      <Header onOpenSettings={openSettings} />
      <GameScreen/>
      <SettingsDialog opened={settingsOpened} onClose={closeSettings} />
    </>
  );
}

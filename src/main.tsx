import { createRoot } from 'react-dom/client';
import { MantineProvider, createTheme } from '@mantine/core';
import '@mantine/core/styles.css';
import './styles/global.css';
import App from './App';
import { MovesProvider } from './state/MovesProvider';

const theme = createTheme({cursorType: 'pointer'});

createRoot(document.getElementById('root')!).render(
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <MovesProvider><App /></MovesProvider>
    </MantineProvider>
);
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CONFIG_SCRIPT_ID } from '@tiaui/screens';
import { Viewer } from './Viewer';

const root = document.getElementById('root');
const configJson = document.getElementById(CONFIG_SCRIPT_ID)?.textContent ?? '';
if (root) {
  createRoot(root).render(
    <StrictMode>
      <Viewer configJson={configJson} />
    </StrictMode>,
  );
}

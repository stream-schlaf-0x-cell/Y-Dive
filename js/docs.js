// Ydive Audio — Documentation Hub Controller (27-Plugin Guide + EN/DE Live Manual)
import { initJamManual } from './jam-interactive.js';
import { initPluginsSuite } from './plugin-guide.js';
import { initMantaDialog, initNavigation } from './shared-ui.js';

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initMantaDialog();
  initPluginsSuite();
  initJamManual();
});

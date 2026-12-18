import { initNav, initHelpForm } from './ui.js';
initNav();
initHelpForm(() => '');
const row = document.getElementById('h-join-row');
if (row) row.hidden = true;

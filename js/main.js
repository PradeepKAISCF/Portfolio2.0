// ============================================================
//  MAIN — App entry point
// ============================================================

import { renderAll } from './renderer.js';
import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
    // 1. Render all sections from data files
    renderAll();

    // 2. Initialize features
    initTheme();
    initNavigation();
    initAnimations();
});

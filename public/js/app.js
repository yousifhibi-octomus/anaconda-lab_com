/**
 * @file app.js
 * @description Main application bootstrapper.
 * Instantiates site-wide components (Header, Footer) on every page,
 * then delegates to page-specific controllers based on the current route.
 *
 * Architecture: OOP + Single Responsibility Principle.
 *   - SiteApp       → global orchestrator
 *   - PageRegistry  → maps URL paths to page-specific init functions
 */

// ---------------------------------------------------------------------------
// Page Registry — maps pathname patterns to initializer functions
// ---------------------------------------------------------------------------

const PageRegistry = Object.freeze({
  '/projects': () => {
    const tags = ['All', 'Architecture', 'Interior', 'Research'];
    new FilterTags(tags, '.projects-list-grid');
  },
});

// ---------------------------------------------------------------------------
// SiteApp — global bootstrapper, runs on every page
// ---------------------------------------------------------------------------

class SiteApp {
  constructor() {
    this._init();
  }

  _init() {
    if (typeof SiteConfig === 'undefined') {
      console.error('[SiteApp] SiteConfig not found. Shared components will not initialize.');
      return;
    }
    // 1. Mount shared components
    new Header();
    new Footer();

    // 2. Run page-specific initializers
    this._runPageController();
  }

  /**
   * Matches the current URL path against PageRegistry and runs the handler.
   */
  _runPageController() {
    const path = window.location.pathname.replace(/\/$/, '') || '/';

    const handler = PageRegistry[path];
    if (typeof handler === 'function') {
      handler();
    }
  }
}

// ---------------------------------------------------------------------------
// Bootstrap
// Scripts are placed at the bottom of <body>, so the DOM is already fully
// parsed by the time this runs. Call SiteApp directly — no event needed.
// ---------------------------------------------------------------------------

new SiteApp();

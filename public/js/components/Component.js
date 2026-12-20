/**
 * @file Component.js
 * @description Abstract base class for all UI components.
 * Enforces a consistent lifecycle: render → mount → (optional) destroy.
 * All components must implement the `render()` method.
 */

class Component {
  /**
   * @param {string} selector - CSS selector of the host element in the DOM.
   */
  constructor(selector) {
    this.host = document.querySelector(selector);

    if (!this.host) {
      console.warn(`[Component] Host element not found for selector: "${selector}"`);
      return;
    }

    this.mount();
  }

  /**
   * Lifecycle: Inject HTML and run post-render logic.
   */
  mount() {
    try {
      const newHTML = this.render();
      if (newHTML) {
        this.host.innerHTML = newHTML;
      }
      this.afterMount();
    } catch (error) {
      console.error(`[Component] Failed to render "${this.constructor.name}":`, error);
      // Failsafe: if render fails, keep existing static HTML and try to run afterMount anyway
      this.afterMount();
    }
  }

  /**
   * @abstract
   * Must be implemented by every subclass.
   * @returns {string} HTML string for this component.
   */
  render() {
    throw new Error(`[Component] "${this.constructor.name}" must implement render()`);
  }

  /**
   * Optional hook called after HTML is injected into the DOM.
   * Override in subclasses for event listeners, third-party init, etc.
   */
  afterMount() {}

  /**
   * Utility: Escape HTML special characters to prevent XSS.
   * @param {string} str
   * @returns {string}
   */
  static escape(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
}

/**
 * @file FilterTags.js
 * @description Tag-based filter component for the Projects grid.
 *
 * NOTE: This class intentionally does NOT extend Component because its
 * constructor requires arguments (tags, gridSelector) that must be set
 * BEFORE render() is called. Extending Component would trigger render()
 * via super() before those properties exist, causing a crash.
 *
 * FilterTags follows the same lifecycle interface (mount → render → afterMount)
 * and is considered a first-class component in the system.
 */

class FilterTags {
  /** @type {string} — currently active filter tag */
  #activeTag = 'All';

  /**
   * @param {string[]} tags         - Tag labels, e.g. ['All', 'Architecture', ...]
   * @param {string}   gridSelector - CSS selector for the project grid container.
   */
  constructor(tags, gridSelector) {
    this.tags         = tags;
    this.gridSelector = gridSelector;
    this.host         = document.querySelector('.filter-tags');

    if (!this.host) {
      console.warn('[FilterTags] Host element ".filter-tags" not found.');
      return;
    }

    this.mount();
  }

  // ── Lifecycle ────────────────────────────────────────────────────────────

  /** Injects HTML and binds events. */
  mount() {
    this.host.innerHTML = this.render();
    this.#bindEvents();
  }

  /** Returns the HTML string for all tag buttons. */
  render() {
    return this.tags
      .map(tag => {
        const activeClass = tag === this.#activeTag ? 'tag active' : 'tag';
        return `<span class="${activeClass}" data-tag="${tag}">${tag}</span>`;
      })
      .join('\n');
  }

  // ── Private Methods ───────────────────────────────────────────────────────

  /**
   * Filters the project grid by matching each item's `data-category` attribute.
   * @param {string} selectedTag
   */
  #filterGrid(selectedTag) {
    const grid = document.querySelector(this.gridSelector);
    if (!grid) return;

    grid.querySelectorAll('[data-category]').forEach(item => {
      const category = item.getAttribute('data-category');
      const isVisible = selectedTag === 'All' || category === selectedTag;
      item.style.display = isVisible ? '' : 'none';
    });
  }

  /** Uses event delegation on the host element for efficient click handling. */
  #bindEvents() {
    this.host.addEventListener('click', (event) => {
      const tagEl = event.target.closest('[data-tag]');
      if (!tagEl) return;

      // Update active state
      this.#activeTag = tagEl.getAttribute('data-tag');
      this.host.querySelectorAll('.tag').forEach(el => el.classList.remove('active'));
      tagEl.classList.add('active');

      // Apply filter to grid
      this.#filterGrid(this.#activeTag);
    });
  }
}

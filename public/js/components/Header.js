/**
 * @file Header.js
 * @description Site-wide header component.
 * Reads navigation links from SiteConfig, highlights the active page,
 * and injects itself into the #cesis_header host element.
 */

class Header extends Component {
  constructor() {
    super('#cesis_header');
  }

  /**
   * Checks if a nav link href matches the current page.
   * Handles trailing slashes and the root "/" path.
   * @param {string} href
   * @returns {boolean}
   */
  _isActive(href) {
    const currentPath = window.location.pathname.replace(/\/$/, '') || '/';
    const linkPath    = href.replace(/\/$/, '') || '/';
    // Match exact path OR check if pathname starts with linkPath (for sub-routes)
    return currentPath === linkPath;
  }

  /**
   * Renders a single <li> nav item with an optional active class.
   * @param {{ label: string, href: string }} link
   * @returns {string}
   */
  _renderNavItem(link) {
    const activeAttr = this._isActive(link.href) ? ' class="active"' : '';
    return `<li><a href="${link.href}"${activeAttr}>${Component.escape(link.label)}</a></li>`;
  }

  render() {
    const { brand, nav } = SiteConfig;
    const navItems = nav.map(link => this._renderNavItem(link)).join('\n            ');

    return `
      <div class="cesis_container">
        <div class="header_logo">
          <a href="${brand.homeUrl}">
            EVOLV<span class="thin">ECTONIC</span> <span class="lab">LAB</span>
          </a>
          <div class="header_labels">${Component.escape(brand.tagline)}</div>
        </div>
        
        <!-- Desktop Nav -->
        <nav id="site-navigation" class="desktop-nav">
          <ul class="main-menu">
            ${navItems}
          </ul>
        </nav>

        <!-- Mobile Toggle (Animated Hamburger) -->
        <button class="mobile-toggle" aria-label="Toggle Menu">
          <span class="bar bar-1"></span>
          <span class="bar bar-2"></span>
          <span class="bar bar-3"></span>
        </button>

        <!-- Mobile Overlay (Drop-down only) -->
        <div class="mobile-menu-overlay">
          <ul class="mobile-menu-list">
            ${navItems}
            <li class="search-item"><a href="#"><i data-lucide="search"></i> SEARCH</a></li>
          </ul>
        </div>
      </div>`;
  }

  afterMount() {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        this.host.classList.add('scrolled');
      } else {
        this.host.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    // Mobile Menu Logic
    const toggle = this.host.querySelector('.mobile-toggle');
    const overlay = this.host.querySelector('.mobile-menu-overlay');

    if (toggle && overlay) {
      toggle.addEventListener('click', () => {
        const isOpen = overlay.classList.toggle('open');
        toggle.classList.toggle('active', isOpen);
      });
    }

    // Re-init icons
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

/**
 * @file Footer.js
 * @description Site-wide footer component.
 * Reads footer data and socials from SiteConfig.
 * Renders the newsletter block, link columns, socials row, and copyright.
 */

class Footer extends Component {
  constructor() {
    super('#cesis_colophon');
  }

  /**
   * Renders a single social icon anchor tag.
   * @param {{ name: string, href: string, svgPath?: string, svgContent?: string }} social
   * @returns {string}
   */
  _renderSocialIcon(social) {
    const innerSvg = social.svgContent
      ? social.svgContent
      : `<path d="${social.svgPath}"/>`;

    return `
      <a href="${social.href}" title="${Component.escape(social.name)}">
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18"
             viewBox="0 0 24 24" fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${innerSvg}
        </svg>
      </a>`;
  }

  /**
   * Renders a single footer link.
   * @param {{ label: string, href: string }} link
   * @returns {string}
   */
  _renderNavLink(link) {
    return `<a href="${link.href}">${Component.escape(link.label)}</a>`;
  }

  render() {
    const { footer, socials } = SiteConfig;
    const navLinks    = footer.navigationLinks.map(l => this._renderNavLink(l)).join('\n            ');
    const socialIcons = socials.map(s => this._renderSocialIcon(s)).join('');

    return `
      <div class="footer_bg_text">ANACONDA</div>
      <div class="cesis_container">
        <div class="footer_grid">

          <div class="footer_main">
            <h3 class="footer_headline">${footer.headline}</h3>
            <div class="newsletter_wrap">
              <p class="label">Join our Newsletter</p>
              <div class="newsletter_input">
                <input type="email" placeholder="your@email.com">
                <button>SUBSCRIBE</button>
              </div>
            </div>
          </div>

          <div class="footer_links">
            <div class="link_col">
              <h4 style="color:var(--accent);">Navigation</h4>
              ${navLinks}
            </div>
            <div class="link_col">
              <h4 style="color:var(--accent);">Contact</h4>
              <a href="mailto:${footer.contact.email}" class="icon-link">
                <i data-lucide="mail"></i> ${Component.escape(footer.contact.email)}
              </a>
              <p class="icon-link">
                <i data-lucide="map-pin"></i> ${Component.escape(footer.contact.address)}
              </p>
            </div>
          </div>

       

        <div class="footer_bottom">
          <div class="bottom_socials">
            ${socialIcons}
          </div>
          <div class="bottom_wrap">
            <div class="bottom_group">
              <span class="copyright">
                &copy; <span id="current-year"></span> ${Component.escape(footer.copyright)}
              </span>
              <a href="${footer.privacyHref}" class="privacy_link">Privacy</a>
            </div>
          </div>
        </div>
         </div>

      </div>`;
  }

  afterMount() {
    // Set the current year dynamically
    const yearEl = this.host.querySelector('#current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Re-init Lucide icons for the newly injected footer markup
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }
}

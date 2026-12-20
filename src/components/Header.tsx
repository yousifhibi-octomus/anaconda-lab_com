import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  React.useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header id="cesis_header" className={`${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
      <div className="cesis_container">
        <div className="header_logo" style={{ position: 'relative' }}>
          <Link to="/" style={{ position: 'relative', zIndex: 1 }}>
            ANACONDA <span className="lab">LABS</span>
          </Link>
          <div className="header_labels" style={{ position: 'relative', zIndex: 1 }}>STRUCTURAL / ENGINEERING / INFRASTRUCTURE</div>
        </div>
        
        {/* Desktop Nav */}
        <nav id="site-navigation" className="desktop-nav">
          <ul className="main-menu">
            <li><Link to="/projects" className={isActive('/projects') ? 'active' : ''}>Projects</Link></li>
            <li><Link to="/courses" className={isActive('/courses') ? 'active' : ''}>Courses / Workshops</Link></li>
            <li><Link to="/publications" className={isActive('/publications') ? 'active' : ''}>Publications</Link></li>
            <li><Link to="/ai-agent" className={isActive('/ai-agent') ? 'active' : ''}>AI Agent</Link></li>
            <li><Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link></li>
            <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link></li>
          </ul>
        </nav>

        {/* Mobile Toggle */}
        <button 
          className={`mobile-toggle ${menuOpen ? 'active' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
        >
          <span className="bar bar-1"></span>
          <span className="bar bar-2"></span>
          <span className="bar bar-3"></span>
        </button>

        {/* Mobile Overlay */}
        <div className={`mobile-menu-overlay ${menuOpen ? 'open' : ''}`}>
          <ul className="mobile-menu-list">
            <li><Link to="/projects" className={isActive('/projects') ? 'active' : ''} onClick={() => setMenuOpen(false)}>Projects</Link></li>
            <li><Link to="/courses" className={isActive('/courses') ? 'active' : ''} onClick={() => setMenuOpen(false)}>Courses / Workshops</Link></li>
            <li><Link to="/publications" className={isActive('/publications') ? 'active' : ''} onClick={() => setMenuOpen(false)}>Publications</Link></li>
            <li><Link to="/ai-agent" className={isActive('/ai-agent') ? 'active' : ''} onClick={() => setMenuOpen(false)}>AI Agent</Link></li>
            <li><Link to="/about" className={isActive('/about') ? 'active' : ''} onClick={() => setMenuOpen(false)}>About</Link></li>
            <li><Link to="/contact" className={isActive('/contact') ? 'active' : ''} onClick={() => setMenuOpen(false)}>Contact</Link></li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;

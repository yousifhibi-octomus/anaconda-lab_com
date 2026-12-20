import { Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { dataService } from '../services/DataService';
import React from 'react';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      try {
        await dataService.saveItem('subscribers', {
          email: email,
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        });
        setSubscribed(true);
        setEmail('');
        setTimeout(() => setSubscribed(false), 5000);
      } catch (err) {
        console.error('Failed to subscribe:', err);
      }
    }
  };

  return (
    <footer id="cesis_colophon">
      <div className="footer_bg_text">ANACONDA</div>
      <div className="cesis_container">
        <div className="footer_grid">
          <div className="footer_main">
            <h3 className="footer_headline">
              Let's evolve the <span className="accent-text">future of space</span> together.
            </h3>
            <div className="newsletter_wrap">
              <p className="label">Join our Newsletter</p>
              <form onSubmit={handleSubscribe} className="newsletter_input">
                <input 
                  type="email" 
                  placeholder={subscribed ? "THANK YOU!" : "your@email.com"} 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={subscribed}
                />
                <button type="submit" disabled={subscribed}>
                  {subscribed ? "✓" : "SUBSCRIBE"}
                </button>
              </form>
            </div>
          </div>
          <div className="footer_links">
            <div className="link_col">
              <h4 style={{ color: 'var(--accent)' }}>Navigation</h4>
              <Link to="/projects">Projects</Link>
              <Link to="/about">About</Link>
              <Link to="/courses">Courses / Workshops</Link>
              <Link to="/publications">Publications</Link>
              <Link to="/news">News</Link>
              <Link to="/products">Products</Link>
            </div>
            <div className="link_col">
              <h4 style={{ color: 'var(--accent)' }}>Contact</h4>
              <a href="mailto:london@anaconda.com" className="icon-link">
                <Mail size={16} /> london@anaconda.com
              </a>
              <p className="icon-link">
                <MapPin size={16} /> 128 City Road, London
              </p>
            </div>
          </div>
          <div className="footer_info">
            <div className="link_col">
              <h4 style={{ color: 'var(--accent)' }}>Follow us</h4>
              <div className="bottom_socials" style={{ display: 'flex', gap: '20px' }}>
                <a href="#" title="Facebook">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                </a>
                <a href="https://www.instagram.com/anaconda_lab/" title="Instagram" target="_blank" rel="noopener noreferrer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                </a>
                <a href="https://www.linkedin.com/company/anaconda-labs/" title="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="#" title="YouTube">
                  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2C5.12 19.5 12 19.5 12 19.5s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg>
                </a>
              </div>
              <div className="bottom_wrap" style={{ marginTop: '30px' }}>
                <span className="copyright" style={{ fontSize: '11px', opacity: 0.5 }}>
                  &copy; {currentYear} EVOLV<span style={{ color: 'var(--accent)' }}>ECTONIC</span> <span style={{ color: '#fff' }}>LAB</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'ro' ? 'en' : 'ro');
  };

  const links = [
    { to: '/', label: t('nav_home') },
    { to: '/dashboard', label: t('nav_dashboard') },
  ];

  return (
    <nav style={styles.nav}>
      <div className="container" style={styles.inner}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>⚙</span>
          <span style={styles.logoText}>programari<span style={styles.logoDot}>.</span>auto</span>
        </Link>

        <div style={styles.links}>
          {links.map(l => (
            <Link
              key={l.to}
              to={l.to}
              style={{
                ...styles.link,
                ...(location.pathname === l.to ? styles.linkActive : {})
              }}
            >
              {l.label}
              {location.pathname === l.to && <span style={styles.linkUnderline} />}
            </Link>
          ))}
        </div>

        <div style={styles.actions}>
          <button onClick={toggleLang} style={styles.langBtn}>
            {i18n.language === 'ro' ? '🇷🇴 RO' : '🇬🇧 EN'}
          </button>
          <Link to="/" style={styles.ctaBtn}>{t('nav_book')}</Link>
        </div>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    position: 'sticky',
    top: 0,
    zIndex: 100,
    background: 'rgba(10,10,11,0.85)',
    backdropFilter: 'blur(16px)',
    borderBottom: '1px solid var(--border)',
  },
  inner: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 64,
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontFamily: "'Barlow Condensed', sans-serif",
    fontWeight: 700,
    fontSize: 20,
    letterSpacing: '-0.5px',
  },
  logoIcon: {
    fontSize: 22,
    color: 'var(--accent)',
    animation: 'spin 8s linear infinite',
    display: 'inline-block',
  },
  logoText: { color: 'var(--text-primary)' },
  logoDot: { color: 'var(--accent)' },
  links: { display: 'flex', alignItems: 'center', gap: 32 },
  link: {
    position: 'relative',
    color: 'var(--text-secondary)',
    fontSize: 15,
    fontWeight: 500,
    transition: 'color 0.2s',
    paddingBottom: 2,
  },
  linkActive: { color: 'var(--text-primary)' },
  linkUnderline: {
    position: 'absolute',
    bottom: -4,
    left: 0,
    right: 0,
    height: 2,
    background: 'var(--accent)',
    borderRadius: 2,
  },
  actions: { display: 'flex', alignItems: 'center', gap: 12 },
  langBtn: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 8,
    padding: '7px 12px',
    fontSize: 13,
    fontWeight: 600,
    transition: 'all 0.2s',
  },
  ctaBtn: {
    background: 'var(--accent)',
    color: '#000',
    borderRadius: 8,
    padding: '8px 18px',
    fontSize: 14,
    fontWeight: 700,
    letterSpacing: '0.3px',
    transition: 'all 0.2s',
  },
};

import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { garages } from '../data/mockData';

const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="var(--accent)" stroke="none">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
  </svg>
);

const MapPinIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

const ClockIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
);

const FILTERS = ['All', 'Tires', 'Oil Change', 'Brakes', 'A/C', 'Diagnosis'];

export default function GarageList() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredId, setHoveredId] = useState(null);

  const filtered = useMemo(() => {
    return garages.filter(g => {
      const matchSearch = search === '' ||
        g.name.toLowerCase().includes(search.toLowerCase()) ||
        g.address.toLowerCase().includes(search.toLowerCase()) ||
        g.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchFilter = activeFilter === 'All' || g.tags.includes(activeFilter);
      return matchSearch && matchFilter;
    });
  }, [search, activeFilter]);

  const filterLabel = (f) => {
    const map = { 'All': t('filter_all'), 'Tires': t('filter_tires'), 'Oil Change': t('filter_oil'), 'Brakes': t('filter_brake'), 'A/C': t('filter_ac'), 'Diagnosis': t('filter_diagnosis') };
    return map[f] || f;
  };

  return (
    <div>
      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroBg} />
        <div style={styles.heroGrid} />
        <div className="container" style={styles.heroContent}>
          <div style={styles.heroBadge}>
            <span style={styles.heroBadgeDot} />
            {t('hero_badge')}
          </div>
          <h1 style={styles.heroTitle}>
            {t('hero_title')}<br />
            <span style={styles.heroTitleAccent}>{t('hero_title2')}</span>
          </h1>
          <p style={styles.heroSub}>{t('hero_sub')}</p>
          <a href="#garages" style={styles.heroCta}>{t('hero_cta')} →</a>

          <div style={styles.heroStats}>
            {[['120+', 'Bookings/month'], ['4', 'Garages'], ['4.7★', 'Avg Rating']].map(([val, lbl]) => (
              <div key={lbl} style={styles.heroStat}>
                <span style={styles.heroStatVal}>{val}</span>
                <span style={styles.heroStatLbl}>{lbl}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Garage List */}
      <section id="garages" style={styles.section}>
        <div className="container">
          <div style={styles.sectionHeader}>
            <div>
              <h2 style={styles.sectionTitle}>{t('garages_title')}</h2>
              <p style={styles.sectionSub}>{t('garages_sub')}</p>
            </div>
            <span style={styles.resultCount}>{filtered.length} results</span>
          </div>

          {/* Search + Filters */}
          <div style={styles.controls}>
            <div style={styles.searchWrap}>
              <span style={styles.searchIcon}><SearchIcon /></span>
              <input
                style={styles.searchInput}
                placeholder={t('search_placeholder')}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div style={styles.filters}>
              {FILTERS.map(f => (
                <button
                  key={f}
                  style={{ ...styles.filterBtn, ...(activeFilter === f ? styles.filterBtnActive : {}) }}
                  onClick={() => setActiveFilter(f)}
                >
                  {filterLabel(f)}
                </button>
              ))}
            </div>
          </div>

          {/* Cards */}
          <div style={styles.grid}>
            {filtered.map((garage, i) => (
              <div
                key={garage.id}
                style={{
                  ...styles.card,
                  ...(hoveredId === garage.id ? styles.cardHover : {}),
                  animation: `fadeUp 0.4s ease ${i * 0.08}s both`,
                }}
                onMouseEnter={() => setHoveredId(garage.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Card Image/Placeholder */}
                <div style={styles.cardImage}>
                  <div style={styles.cardImageInner}>
                    <span style={styles.cardEmoji}>🔧</span>
                  </div>
                  <div style={styles.cardBadgeWrap}>
                    <span className={`badge ${garage.isOpen ? 'badge-success' : 'badge-error'}`}>
                      <ClockIcon />
                      {garage.isOpen ? t('open_now') : t('closed')}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div style={styles.cardBody}>
                  <div style={styles.cardTop}>
                    <h3 style={styles.cardName}>{garage.name}</h3>
                    <div style={styles.cardRating}>
                      <StarIcon />
                      <span style={styles.ratingVal}>{garage.rating}</span>
                      <span style={styles.ratingCount}>({garage.reviews})</span>
                    </div>
                  </div>

                  <div style={styles.cardAddress}>
                    <MapPinIcon />
                    <span>{garage.address}</span>
                  </div>

                  <p style={styles.cardDesc}>{garage.description}</p>

                  <div style={styles.cardTags}>
                    {garage.tags.map(tag => (
                      <span key={tag} style={styles.tag}>{tag}</span>
                    ))}
                  </div>

                  <div style={styles.cardFooter}>
                    <div style={styles.priceWrap}>
                      <span style={styles.priceLabel}>{t('from_label')}</span>
                      <span style={styles.priceVal}>{garage.minPrice} RON</span>
                    </div>
                    <Link
                      to={`/booking/${garage.id}`}
                      style={styles.bookBtn}
                    >
                      {t('btn_book')}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div style={styles.empty}>
              <span style={styles.emptyIcon}>🔍</span>
              <p>No garages found matching your search.</p>
            </div>
          )}
        </div>
      </section>

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes float { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-8px);} }
      `}</style>
    </div>
  );
}

const styles = {
  hero: {
    position: 'relative',
    minHeight: 520,
    display: 'flex',
    alignItems: 'center',
    overflow: 'hidden',
    borderBottom: '1px solid var(--border)',
  },
  heroBg: {
    position: 'absolute',
    inset: 0,
    background: 'radial-gradient(ellipse 80% 60% at 20% 50%, rgba(245,158,11,0.08) 0%, transparent 60%), radial-gradient(ellipse 60% 80% at 80% 20%, rgba(59,130,246,0.04) 0%, transparent 60%)',
  },
  heroGrid: {
    position: 'absolute',
    inset: 0,
    backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
    backgroundSize: '60px 60px',
    opacity: 0.3,
  },
  heroContent: {
    position: 'relative',
    zIndex: 1,
    padding: '80px 24px',
  },
  heroBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    background: 'rgba(245,158,11,0.1)',
    border: '1px solid rgba(245,158,11,0.25)',
    borderRadius: 20,
    padding: '6px 14px',
    fontSize: 12,
    fontWeight: 700,
    letterSpacing: '1px',
    textTransform: 'uppercase',
    color: 'var(--accent)',
    marginBottom: 24,
  },
  heroBadgeDot: {
    width: 6, height: 6,
    background: 'var(--accent)',
    borderRadius: '50%',
    animation: 'pulse 1.5s infinite',
  },
  heroTitle: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 'clamp(48px, 8vw, 88px)',
    fontWeight: 800,
    lineHeight: 1,
    letterSpacing: '-2px',
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  heroTitleAccent: { color: 'var(--accent)' },
  heroSub: {
    fontSize: 17,
    color: 'var(--text-secondary)',
    maxWidth: 480,
    lineHeight: 1.6,
    marginBottom: 36,
  },
  heroCta: {
    display: 'inline-block',
    background: 'var(--accent)',
    color: '#000',
    fontWeight: 700,
    fontSize: 15,
    padding: '14px 28px',
    borderRadius: 10,
    letterSpacing: '0.3px',
    transition: 'transform 0.2s, box-shadow 0.2s',
    marginBottom: 48,
  },
  heroStats: {
    display: 'flex',
    gap: 40,
    flexWrap: 'wrap',
  },
  heroStat: {
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
  },
  heroStatVal: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 28,
    fontWeight: 800,
    color: 'var(--text-primary)',
  },
  heroStatLbl: {
    fontSize: 12,
    color: 'var(--text-muted)',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
  },
  section: { padding: '64px 0 80px' },
  sectionHeader: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: 32,
  },
  sectionTitle: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 36,
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: '-1px',
  },
  sectionSub: { fontSize: 15, color: 'var(--text-secondary)', marginTop: 6 },
  resultCount: {
    fontSize: 13,
    color: 'var(--text-muted)',
    fontWeight: 600,
    letterSpacing: '0.3px',
  },
  controls: { marginBottom: 36 },
  searchWrap: {
    position: 'relative',
    marginBottom: 16,
    maxWidth: 480,
  },
  searchIcon: {
    position: 'absolute',
    left: 14,
    top: '50%',
    transform: 'translateY(-50%)',
    color: 'var(--text-muted)',
  },
  searchInput: {
    paddingLeft: 42,
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
  },
  filters: {
    display: 'flex',
    gap: 8,
    flexWrap: 'wrap',
  },
  filterBtn: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 8,
    padding: '8px 16px',
    fontSize: 13,
    fontWeight: 600,
    transition: 'all 0.2s',
    letterSpacing: '0.2px',
  },
  filterBtnActive: {
    background: 'var(--accent-glow)',
    border: '1px solid var(--accent)',
    color: 'var(--accent)',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: 24,
  },
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    overflow: 'hidden',
    transition: 'transform 0.25s, border-color 0.25s, box-shadow 0.25s',
  },
  cardHover: {
    transform: 'translateY(-4px)',
    borderColor: 'var(--border-light)',
    boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
  },
  cardImage: {
    position: 'relative',
    height: 140,
    background: 'linear-gradient(135deg, var(--bg-elevated), var(--bg-surface))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottom: '1px solid var(--border)',
  },
  cardImageInner: {
    width: 64, height: 64,
    background: 'var(--accent-glow)',
    border: '1px solid var(--accent-glow-strong)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    animation: 'float 3s ease-in-out infinite',
  },
  cardEmoji: { fontSize: 28 },
  cardBadgeWrap: { position: 'absolute', top: 12, right: 12 },
  cardBody: { padding: 20 },
  cardTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  cardName: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 20,
    fontWeight: 700,
    letterSpacing: '-0.3px',
  },
  cardRating: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    flexShrink: 0,
  },
  ratingVal: { fontSize: 14, fontWeight: 700, color: 'var(--accent)' },
  ratingCount: { fontSize: 12, color: 'var(--text-muted)' },
  cardAddress: {
    display: 'flex',
    alignItems: 'center',
    gap: 5,
    color: 'var(--text-muted)',
    fontSize: 13,
    marginBottom: 12,
  },
  cardDesc: {
    fontSize: 13,
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
    marginBottom: 14,
  },
  cardTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 18,
  },
  tag: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 6,
    padding: '3px 9px',
    fontSize: 11,
    fontWeight: 600,
    letterSpacing: '0.3px',
  },
  cardFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTop: '1px solid var(--border)',
  },
  priceWrap: { display: 'flex', flexDirection: 'column', gap: 2 },
  priceLabel: { fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' },
  priceVal: { fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' },
  bookBtn: {
    background: 'var(--accent)',
    color: '#000',
    borderRadius: 8,
    padding: '10px 18px',
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: '0.3px',
    transition: 'opacity 0.2s',
  },
  empty: {
    textAlign: 'center',
    padding: 80,
    color: 'var(--text-muted)',
  },
  emptyIcon: { fontSize: 48, display: 'block', marginBottom: 12 },
};

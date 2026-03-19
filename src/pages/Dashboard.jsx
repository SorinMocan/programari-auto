import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { mockBookings, dashboardStats } from '../data/mockData';

const DAYS = ['Lun', 'Mar', 'Mie', 'Joi', 'Vin', 'Sâm', 'Dum'];
const HOURS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

const initialServices = [
  { id: 1, name: 'Oil Change', price: 120, duration: 45, category: 'Oil Change' },
  { id: 2, name: 'Brake Inspection', price: 80, duration: 30, category: 'Brakes' },
  { id: 3, name: 'Full Brake Service', price: 320, duration: 90, category: 'Brakes' },
  { id: 4, name: 'Tire Rotation', price: 100, duration: 30, category: 'Tires' },
  { id: 5, name: 'Computer Diagnosis', price: 150, duration: 60, category: 'Diagnosis' },
];

const openSchedule = {
  Lun: { open: true, from: '08:00', to: '17:00' },
  Mar: { open: true, from: '08:00', to: '17:00' },
  Mie: { open: true, from: '08:00', to: '17:00' },
  Joi: { open: true, from: '08:00', to: '17:00' },
  Vin: { open: true, from: '08:00', to: '16:00' },
  Sâm: { open: true, from: '09:00', to: '13:00' },
  Dum: { open: false, from: '09:00', to: '13:00' },
};

export default function Dashboard() {
  const { t } = useTranslation();
  const [tab, setTab] = useState('overview');
  const [bookings, setBookings] = useState(mockBookings);
  const [services, setServices] = useState(initialServices);
  const [schedule, setSchedule] = useState(openSchedule);
  const [showAddService, setShowAddService] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [newService, setNewService] = useState({ name: '', price: '', duration: '', category: 'Oil Change' });
  const [filterStatus, setFilterStatus] = useState('all');

  const handleBookingStatus = (id, status) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  const filteredBookings = bookings.filter(b => filterStatus === 'all' || b.status === filterStatus);

  const stats = {
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    rejected: bookings.filter(b => b.status === 'rejected').length,
  };

  const handleAddService = () => {
    if (!newService.name || !newService.price || !newService.duration) return;
    if (editingService) {
      setServices(prev => prev.map(s => s.id === editingService ? { ...s, ...newService, price: Number(newService.price), duration: Number(newService.duration) } : s));
      setEditingService(null);
    } else {
      setServices(prev => [...prev, { ...newService, id: Date.now(), price: Number(newService.price), duration: Number(newService.duration) }]);
    }
    setNewService({ name: '', price: '', duration: '', category: 'Oil Change' });
    setShowAddService(false);
  };

  const handleEditService = (s) => {
    setEditingService(s.id);
    setNewService({ name: s.name, price: String(s.price), duration: String(s.duration), category: s.category });
    setShowAddService(true);
  };

  const TABS = ['overview', 'bookings', 'services', 'schedule'];

  const statusColor = (s) => ({ pending: 'badge-warning', confirmed: 'badge-success', rejected: 'badge-error' }[s]);

  return (
    <div style={styles.page}>
      <div className="container" style={styles.inner}>

        {/* Header */}
        <div style={styles.header}>
          <div>
            <p style={styles.welcomeText}>{t('dash_welcome')},</p>
            <h1 style={styles.title}>AutoPro Service</h1>
          </div>
          <div style={styles.headerRight}>
            <div style={styles.onlineIndicator}>
              <span style={styles.onlineDot} />
              Live
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={styles.tabs}>
          {TABS.map(t2 => (
            <button
              key={t2}
              style={{ ...styles.tab, ...(tab === t2 ? styles.tabActive : {}) }}
              onClick={() => setTab(t2)}
            >
              {t('tab_' + t2)}
            </button>
          ))}
        </div>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div>
            {/* Stat Cards */}
            <div style={styles.statsGrid}>
              {[
                { label: t('today_label'), val: bookings.length, icon: '📅', color: '#3b82f6' },
                { label: t('pending_label'), val: stats.pending, icon: '⏳', color: '#f59e0b' },
                { label: t('confirmed_label'), val: stats.confirmed, icon: '✅', color: '#10b981' },
                { label: t('revenue_label'), val: dashboardStats.revenue + ' RON', icon: '💰', color: '#8b5cf6' },
              ].map((s, i) => (
                <div key={i} style={{ ...styles.statCard, animation: `fadeUp 0.4s ease ${i * 0.08}s both` }}>
                  <div style={styles.statTop}>
                    <span style={styles.statLabel}>{s.label}</span>
                    <span style={{ ...styles.statIcon, color: s.color }}>{s.icon}</span>
                  </div>
                  <div style={{ ...styles.statVal, color: s.color }}>{s.val}</div>
                  <div style={{ ...styles.statBar, background: s.color + '22' }}>
                    <div style={{ ...styles.statBarFill, background: s.color, width: '60%' }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Today's Schedule Preview */}
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>{t('today_label')}</h3>
              <div style={styles.bookingList}>
                {bookings.slice(0, 4).map(b => (
                  <div key={b.id} style={styles.bookingRow}>
                    <div style={styles.bookingTime}>
                      <span style={styles.bookingTimeText}>{b.time}</span>
                    </div>
                    <div style={styles.bookingInfo}>
                      <div style={styles.bookingClient}>{b.client}</div>
                      <div style={styles.bookingService}>{b.service} · {b.car}</div>
                    </div>
                    <span className={`badge ${statusColor(b.status)}`}>{t(b.status + '_label')}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue Chart (visual only) */}
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>Venituri — Ultima săptămână</h3>
              <div style={styles.miniChart}>
                {[420, 680, 310, 850, 520, 740, 580].map((val, i) => (
                  <div key={i} style={styles.miniChartBar}>
                    <div style={{ ...styles.miniChartFill, height: `${(val / 850) * 100}%` }} />
                    <span style={styles.miniChartLabel}>{DAYS[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* BOOKINGS */}
        {tab === 'bookings' && (
          <div>
            <div style={styles.bookingControls}>
              <h3 style={styles.cardTitle}>{t('tab_bookings')}</h3>
              <div style={styles.statusFilters}>
                {['all', 'pending', 'confirmed', 'rejected'].map(s => (
                  <button
                    key={s}
                    style={{ ...styles.filterChip, ...(filterStatus === s ? styles.filterChipActive : {}) }}
                    onClick={() => setFilterStatus(s)}
                  >
                    {s === 'all' ? 'All' : t(s + '_label')}
                  </button>
                ))}
              </div>
            </div>

            <div style={styles.card}>
              <div style={styles.table}>
                <div style={styles.tableHead}>
                  {[t('client_label'), t('service_label'), t('time_label'), t('status_label'), t('actions_label')].map(h => (
                    <div key={h} style={styles.th}>{h}</div>
                  ))}
                </div>
                {filteredBookings.length === 0 && (
                  <div style={styles.emptyRow}>{t('no_bookings')}</div>
                )}
                {filteredBookings.map(b => (
                  <div key={b.id} style={styles.tableRow}>
                    <div style={styles.td}>
                      <div style={styles.clientName}>{b.client}</div>
                      <div style={styles.clientPhone}>{b.phone}</div>
                    </div>
                    <div style={styles.td}>
                      <div style={styles.serviceText}>{b.service}</div>
                      <div style={styles.carText}>{b.car}</div>
                    </div>
                    <div style={styles.td}>
                      <span style={styles.timeChip}>{b.time}</span>
                    </div>
                    <div style={styles.td}>
                      <span className={`badge ${statusColor(b.status)}`}>{t(b.status + '_label')}</span>
                    </div>
                    <div style={styles.td}>
                      {b.status === 'pending' && (
                        <div style={styles.actionBtns}>
                          <button style={styles.acceptBtn} onClick={() => handleBookingStatus(b.id, 'confirmed')}>{t('accept_btn')}</button>
                          <button style={styles.rejectBtn} onClick={() => handleBookingStatus(b.id, 'rejected')}>{t('reject_btn')}</button>
                        </div>
                      )}
                      {b.status !== 'pending' && (
                        <button style={styles.undoBtn} onClick={() => handleBookingStatus(b.id, 'pending')}>↩ Undo</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SERVICES */}
        {tab === 'services' && (
          <div>
            <div style={styles.bookingControls}>
              <h3 style={styles.cardTitle}>{t('tab_services')}</h3>
              <button style={styles.addBtn} onClick={() => { setShowAddService(true); setEditingService(null); setNewService({ name: '', price: '', duration: '', category: 'Oil Change' }); }}>
                + {t('add_service')}
              </button>
            </div>

            {showAddService && (
              <div style={styles.card}>
                <h4 style={{ ...styles.cardTitle, marginBottom: 20 }}>{editingService ? t('edit_btn') : t('add_service')}</h4>
                <div style={styles.serviceForm}>
                  <div>
                    <label style={styles.formLabel}>{t('service_name')}</label>
                    <input value={newService.name} onChange={e => setNewService(p => ({ ...p, name: e.target.value }))} placeholder="ex: Oil Change" />
                  </div>
                  <div>
                    <label style={styles.formLabel}>{t('service_price')}</label>
                    <input type="number" value={newService.price} onChange={e => setNewService(p => ({ ...p, price: e.target.value }))} placeholder="150" />
                  </div>
                  <div>
                    <label style={styles.formLabel}>{t('service_duration')}</label>
                    <input type="number" value={newService.duration} onChange={e => setNewService(p => ({ ...p, duration: e.target.value }))} placeholder="45" />
                  </div>
                  <div>
                    <label style={styles.formLabel}>Categorie</label>
                    <select value={newService.category} onChange={e => setNewService(p => ({ ...p, category: e.target.value }))}>
                      {['Oil Change', 'Brakes', 'Tires', 'A/C', 'Diagnosis'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
                  <button style={styles.saveBtn} onClick={handleAddService}>{t('save_btn')}</button>
                  <button style={styles.cancelBtn} onClick={() => setShowAddService(false)}>{t('cancel_btn')}</button>
                </div>
              </div>
            )}

            <div style={styles.card}>
              <div style={styles.servicesList}>
                {services.map(s => (
                  <div key={s.id} style={styles.serviceRow}>
                    <div style={styles.serviceInfo}>
                      <span style={styles.serviceName}>{s.name}</span>
                      <span style={styles.serviceCategory}>{s.category}</span>
                    </div>
                    <div style={styles.serviceStats}>
                      <span style={styles.servicePriceTag}>{s.price} RON</span>
                      <span style={styles.serviceDurTag}>{s.duration} min</span>
                    </div>
                    <div style={styles.serviceActions}>
                      <button style={styles.editBtn} onClick={() => handleEditService(s)}>{t('edit_btn')}</button>
                      <button style={styles.deleteBtn} onClick={() => setServices(prev => prev.filter(x => x.id !== s.id))}>{t('delete_btn')}</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SCHEDULE */}
        {tab === 'schedule' && (
          <div style={styles.card}>
            <h3 style={styles.cardTitle}>{t('tab_schedule')}</h3>
            <div style={styles.scheduleList}>
              {DAYS.map(day => (
                <div key={day} style={styles.scheduleRow}>
                  <div style={styles.scheduleDay}>
                    <span style={styles.scheduleDayName}>{day}</span>
                  </div>
                  <label style={styles.toggle}>
                    <input
                      type="checkbox"
                      checked={schedule[day]?.open || false}
                      onChange={e => setSchedule(p => ({ ...p, [day]: { ...p[day], open: e.target.checked } }))}
                      style={{ display: 'none' }}
                    />
                    <div style={{ ...styles.toggleTrack, ...(schedule[day]?.open ? styles.toggleTrackOn : {}) }}>
                      <div style={{ ...styles.toggleThumb, ...(schedule[day]?.open ? styles.toggleThumbOn : {}) }} />
                    </div>
                    <span style={{ fontSize: 13, color: schedule[day]?.open ? 'var(--success)' : 'var(--text-muted)', fontWeight: 600 }}>
                      {schedule[day]?.open ? 'Deschis' : 'Închis'}
                    </span>
                  </label>
                  {schedule[day]?.open && (
                    <div style={styles.scheduleHours}>
                      <select
                        value={schedule[day]?.from}
                        onChange={e => setSchedule(p => ({ ...p, [day]: { ...p[day], from: e.target.value } }))}
                        style={{ width: 100 }}
                      >
                        {HOURS.map(h => <option key={h}>{h}</option>)}
                      </select>
                      <span style={{ color: 'var(--text-muted)', fontSize: 14 }}>—</span>
                      <select
                        value={schedule[day]?.to}
                        onChange={e => setSchedule(p => ({ ...p, [day]: { ...p[day], to: e.target.value } }))}
                        style={{ width: 100 }}
                      >
                        {HOURS.map(h => <option key={h}>{h}</option>)}
                      </select>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button style={styles.saveBtn}>💾 {t('save_btn')}</button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100%{opacity:1;} 50%{opacity:0.4;} }
      `}</style>
    </div>
  );
}

const styles = {
  page: { minHeight: 'calc(100vh - 64px)', padding: '40px 0 80px' },
  inner: { padding: '0 24px' },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 32,
  },
  welcomeText: { fontSize: 14, color: 'var(--text-muted)', marginBottom: 4 },
  title: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 40,
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: '-1px',
  },
  headerRight: { display: 'flex', alignItems: 'center', gap: 12 },
  onlineIndicator: {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    background: 'rgba(16,185,129,0.1)',
    border: '1px solid rgba(16,185,129,0.2)',
    borderRadius: 20,
    padding: '6px 14px',
    fontSize: 13,
    fontWeight: 700,
    color: 'var(--success)',
  },
  onlineDot: {
    width: 7, height: 7,
    background: 'var(--success)',
    borderRadius: '50%',
    animation: 'pulse 1.5s infinite',
  },
  tabs: {
    display: 'flex',
    gap: 4,
    borderBottom: '1px solid var(--border)',
    marginBottom: 32,
  },
  tab: {
    background: 'none',
    border: 'none',
    color: 'var(--text-muted)',
    padding: '10px 18px',
    fontSize: 14,
    fontWeight: 600,
    borderBottom: '2px solid transparent',
    marginBottom: -1,
    transition: 'all 0.2s',
    letterSpacing: '0.2px',
  },
  tabActive: {
    color: 'var(--accent)',
    borderBottom: '2px solid var(--accent)',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: 16,
    marginBottom: 24,
  },
  statCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    padding: 20,
  },
  statTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  statLabel: { fontSize: 12, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' },
  statIcon: { fontSize: 20 },
  statVal: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 32,
    fontWeight: 800,
    marginBottom: 12,
  },
  statBar: { height: 4, borderRadius: 2, overflow: 'hidden' },
  statBarFill: { height: '100%', borderRadius: 2 },
  card: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 14,
    padding: 24,
    marginBottom: 20,
  },
  cardTitle: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 20,
    fontWeight: 700,
    letterSpacing: '-0.3px',
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  bookingList: { display: 'flex', flexDirection: 'column', gap: 0 },
  bookingRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '14px 0',
    borderBottom: '1px solid var(--border)',
  },
  bookingTime: {
    width: 60,
    flexShrink: 0,
  },
  bookingTimeText: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 18,
    fontWeight: 700,
    color: 'var(--accent)',
  },
  bookingInfo: { flex: 1 },
  bookingClient: { fontSize: 14, fontWeight: 600, marginBottom: 2 },
  bookingService: { fontSize: 12, color: 'var(--text-muted)' },
  miniChart: {
    display: 'flex',
    gap: 8,
    height: 120,
    alignItems: 'flex-end',
  },
  miniChartBar: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 6,
    height: '100%',
    justifyContent: 'flex-end',
  },
  miniChartFill: {
    width: '100%',
    background: 'linear-gradient(to top, var(--accent), var(--accent-dim))',
    borderRadius: '4px 4px 0 0',
    opacity: 0.8,
    minHeight: 8,
    transition: 'height 0.5s ease',
  },
  miniChartLabel: { fontSize: 11, color: 'var(--text-muted)', fontWeight: 700 },
  bookingControls: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statusFilters: { display: 'flex', gap: 6 },
  filterChip: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 8,
    padding: '6px 14px',
    fontSize: 12,
    fontWeight: 600,
    transition: 'all 0.2s',
  },
  filterChipActive: {
    background: 'var(--accent-glow)',
    border: '1px solid var(--accent)',
    color: 'var(--accent)',
  },
  table: {},
  tableHead: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1.5fr 0.8fr 1fr 1.2fr',
    gap: 12,
    padding: '0 0 12px',
    borderBottom: '1px solid var(--border)',
    marginBottom: 4,
  },
  th: { fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '1.5fr 1.5fr 0.8fr 1fr 1.2fr',
    gap: 12,
    padding: '14px 0',
    borderBottom: '1px solid var(--border)',
    alignItems: 'center',
  },
  td: { fontSize: 14 },
  emptyRow: {
    textAlign: 'center',
    padding: '32px 0',
    color: 'var(--text-muted)',
    fontSize: 14,
  },
  clientName: { fontWeight: 600, marginBottom: 2 },
  clientPhone: { fontSize: 12, color: 'var(--text-muted)' },
  serviceText: { fontWeight: 600, marginBottom: 2 },
  carText: { fontSize: 12, color: 'var(--text-muted)' },
  timeChip: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 16,
    fontWeight: 700,
    color: 'var(--accent)',
  },
  actionBtns: { display: 'flex', gap: 6 },
  acceptBtn: {
    background: 'rgba(16,185,129,0.12)',
    border: '1px solid rgba(16,185,129,0.3)',
    color: 'var(--success)',
    borderRadius: 6,
    padding: '5px 12px',
    fontSize: 12,
    fontWeight: 700,
    transition: 'all 0.2s',
  },
  rejectBtn: {
    background: 'rgba(239,68,68,0.1)',
    border: '1px solid rgba(239,68,68,0.25)',
    color: 'var(--error)',
    borderRadius: 6,
    padding: '5px 12px',
    fontSize: 12,
    fontWeight: 700,
    transition: 'all 0.2s',
  },
  undoBtn: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-muted)',
    borderRadius: 6,
    padding: '5px 12px',
    fontSize: 12,
    fontWeight: 600,
  },
  addBtn: {
    background: 'var(--accent)',
    color: '#000',
    borderRadius: 8,
    padding: '8px 18px',
    fontWeight: 700,
    fontSize: 13,
  },
  serviceForm: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr 1.5fr',
    gap: 16,
  },
  formLabel: {
    display: 'block',
    fontSize: 12,
    color: 'var(--text-muted)',
    fontWeight: 700,
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  servicesList: { display: 'flex', flexDirection: 'column', gap: 0 },
  serviceRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '14px 0',
    borderBottom: '1px solid var(--border)',
  },
  serviceInfo: { flex: 1, display: 'flex', flexDirection: 'column', gap: 3 },
  serviceName: { fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' },
  serviceCategory: { fontSize: 12, color: 'var(--text-muted)' },
  serviceStats: { display: 'flex', gap: 16 },
  servicePriceTag: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 20,
    fontWeight: 800,
    color: 'var(--accent)',
  },
  serviceDurTag: { fontSize: 13, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center' },
  serviceActions: { display: 'flex', gap: 8 },
  editBtn: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 6,
    padding: '5px 12px',
    fontSize: 12,
    fontWeight: 600,
  },
  deleteBtn: {
    background: 'rgba(239,68,68,0.08)',
    border: '1px solid rgba(239,68,68,0.2)',
    color: 'var(--error)',
    borderRadius: 6,
    padding: '5px 12px',
    fontSize: 12,
    fontWeight: 600,
  },
  saveBtn: {
    background: 'var(--accent)',
    color: '#000',
    borderRadius: 8,
    padding: '10px 22px',
    fontWeight: 700,
    fontSize: 14,
  },
  cancelBtn: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 8,
    padding: '10px 22px',
    fontWeight: 600,
    fontSize: 14,
  },
  scheduleList: { display: 'flex', flexDirection: 'column', gap: 0, marginBottom: 24 },
  scheduleRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 24,
    padding: '14px 0',
    borderBottom: '1px solid var(--border)',
  },
  scheduleDay: { width: 48 },
  scheduleDayName: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 18,
    fontWeight: 700,
    letterSpacing: '1px',
    textTransform: 'uppercase',
  },
  toggle: { display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' },
  toggleTrack: {
    width: 40, height: 22,
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: 11,
    position: 'relative',
    transition: 'all 0.2s',
  },
  toggleTrackOn: { background: 'rgba(16,185,129,0.2)', borderColor: 'var(--success)' },
  toggleThumb: {
    position: 'absolute',
    left: 3, top: 3,
    width: 14, height: 14,
    borderRadius: '50%',
    background: 'var(--text-muted)',
    transition: 'all 0.2s',
  },
  toggleThumbOn: { left: 21, background: 'var(--success)' },
  scheduleHours: { display: 'flex', alignItems: 'center', gap: 12, marginLeft: 'auto' },
};

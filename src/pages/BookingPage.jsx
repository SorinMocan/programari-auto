import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { garages, timeSlots } from '../data/mockData';

const STEPS = ['step_service', 'step_datetime', 'step_details', 'step_confirm'];

function generateRef() {
  return 'PA-' + Math.random().toString(36).substr(2, 6).toUpperCase();
}

function getNextDays(n) {
  const days = [];
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    days.push(d);
  }
  return days;
}

const CheckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

export default function BookingPage() {
  const { t } = useTranslation();
  const { garageId } = useParams();
  const garage = garages.find(g => g.id === parseInt(garageId)) || garages[0];

  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', car: '', notes: '' });
  const [submitted, setSubmitted] = useState(false);
  const [bookingRef] = useState(generateRef);
  const [loading, setLoading] = useState(false);

  const availableDays = useMemo(() => getNextDays(14), []);

  const canNext = () => {
    if (step === 0) return !!selectedService;
    if (step === 1) return !!selectedDate && !!selectedTime;
    if (step === 2) return form.name && form.email && form.phone && form.car;
    return true;
  };

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const formatDate = (d) => {
    if (!d) return '';
    return d.toLocaleDateString('ro-RO', { weekday: 'short', day: 'numeric', month: 'short' });
  };

  if (submitted) {
    return (
      <div style={styles.successPage}>
        <div style={styles.successCard}>
          <div style={styles.successIcon}>✓</div>
          <h2 style={styles.successTitle}>{t('booking_success')}</h2>
          <p style={styles.successMsg}>{t('booking_success_msg')}</p>
          <div style={styles.successRef}>
            <span style={styles.successRefLabel}>{t('booking_ref')}</span>
            <span style={styles.successRefVal}>{bookingRef}</span>
          </div>
          <div style={styles.successDetails}>
            <div style={styles.successRow}><span>Service</span><span>{garage.name}</span></div>
            <div style={styles.successRow}><span>{t('step_service')}</span><span>{selectedService?.name}</span></div>
            <div style={styles.successRow}><span>Data</span><span>{formatDate(selectedDate)}</span></div>
            <div style={styles.successRow}><span>Ora</span><span>{selectedTime}</span></div>
          </div>
          <Link to="/" style={styles.backBtn}>← {t('nav_home')}</Link>
        </div>
        <style>{`@keyframes pop { 0%{transform:scale(0);opacity:0;} 70%{transform:scale(1.1);} 100%{transform:scale(1);opacity:1;} }`}</style>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <div className="container" style={styles.inner}>
        {/* Header */}
        <div style={styles.header}>
          <Link to="/" style={styles.backLink}>← {t('nav_home')}</Link>
          <h1 style={styles.title}>{t('booking_title')}</h1>
          <p style={styles.subtitle}>{garage.name} · {garage.address}</p>
        </div>

        {/* Stepper */}
        <div style={styles.stepper}>
          {STEPS.map((s, i) => (
            <div key={s} style={styles.stepItem}>
              <div style={{
                ...styles.stepCircle,
                ...(i < step ? styles.stepDone : {}),
                ...(i === step ? styles.stepActive : {}),
              }}>
                {i < step ? <CheckIcon /> : i + 1}
              </div>
              <span style={{ ...styles.stepLabel, ...(i === step ? styles.stepLabelActive : {}) }}>
                {t(s)}
              </span>
              {i < STEPS.length - 1 && (
                <div style={{ ...styles.stepLine, ...(i < step ? styles.stepLineDone : {}) }} />
              )}
            </div>
          ))}
        </div>

        <div style={styles.layout}>
          {/* Main Panel */}
          <div style={styles.main}>

            {/* Step 0: Service */}
            {step === 0 && (
              <div style={styles.panel}>
                <h3 style={styles.panelTitle}>{t('select_service')}</h3>
                <div style={styles.serviceGrid}>
                  {garage.services.map(s => (
                    <button
                      key={s.id}
                      style={{
                        ...styles.serviceCard,
                        ...(selectedService?.id === s.id ? styles.serviceCardActive : {}),
                      }}
                      onClick={() => setSelectedService(s)}
                    >
                      <div style={styles.serviceTop}>
                        <span style={styles.serviceName}>{s.name}</span>
                        {selectedService?.id === s.id && (
                          <span style={styles.serviceCheck}><CheckIcon /></span>
                        )}
                      </div>
                      <div style={styles.serviceMeta}>
                        <span style={styles.servicePrice}>{s.price} RON</span>
                        <span style={styles.serviceDur}>{s.duration} min</span>
                      </div>
                      <span style={styles.serviceCat}>{s.category}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 1: Date & Time */}
            {step === 1 && (
              <div style={styles.panel}>
                <h3 style={styles.panelTitle}>{t('select_date')}</h3>
                <div style={styles.dateGrid}>
                  {availableDays.map((day, i) => (
                    <button
                      key={i}
                      style={{
                        ...styles.dateBtn,
                        ...(selectedDate?.toDateString() === day.toDateString() ? styles.dateBtnActive : {}),
                      }}
                      onClick={() => { setSelectedDate(day); setSelectedTime(null); }}
                    >
                      <span style={styles.dateDayName}>
                        {day.toLocaleDateString('ro-RO', { weekday: 'short' })}
                      </span>
                      <span style={styles.dateDayNum}>
                        {day.getDate()}
                      </span>
                      <span style={styles.dateMon}>
                        {day.toLocaleDateString('ro-RO', { month: 'short' })}
                      </span>
                    </button>
                  ))}
                </div>

                {selectedDate && (
                  <div style={{ marginTop: 32 }}>
                    <h3 style={styles.panelTitle}>{t('select_time')}</h3>
                    <div style={styles.timeGrid}>
                      {timeSlots.map(slot => (
                        <button
                          key={slot}
                          style={{
                            ...styles.timeBtn,
                            ...(selectedTime === slot ? styles.timeBtnActive : {}),
                          }}
                          onClick={() => setSelectedTime(slot)}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Details */}
            {step === 2 && (
              <div style={styles.panel}>
                <h3 style={styles.panelTitle}>{t('your_details')}</h3>
                <div style={styles.form}>
                  {[
                    { key: 'name', label: t('name_label'), type: 'text', placeholder: 'Ion Popescu' },
                    { key: 'email', label: t('email_label'), type: 'email', placeholder: 'ion@email.ro' },
                    { key: 'phone', label: t('phone_label'), type: 'tel', placeholder: '+40 7XX XXX XXX' },
                    { key: 'car', label: t('car_label'), type: 'text', placeholder: 'Dacia Logan 2019' },
                  ].map(f => (
                    <div key={f.key} style={styles.field}>
                      <label style={styles.label}>{f.label}</label>
                      <input
                        type={f.type}
                        placeholder={f.placeholder}
                        value={form[f.key]}
                        onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                      />
                    </div>
                  ))}
                  <div style={styles.field}>
                    <label style={styles.label}>{t('notes_label')}</label>
                    <textarea
                      rows={3}
                      placeholder={t('notes_placeholder')}
                      value={form.notes}
                      onChange={e => setForm(prev => ({ ...prev, notes: e.target.value }))}
                      style={{ resize: 'vertical' }}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Confirm */}
            {step === 3 && (
              <div style={styles.panel}>
                <h3 style={styles.panelTitle}>{t('summary_title')}</h3>
                <div style={styles.confirmGrid}>
                  {[
                    ['Service', garage.name],
                    [t('step_service'), selectedService?.name],
                    ['Preț', `${selectedService?.price} RON`],
                    ['Durată', `${selectedService?.duration} min`],
                    ['Data', formatDate(selectedDate)],
                    ['Ora', selectedTime],
                    [t('name_label'), form.name],
                    [t('email_label'), form.email],
                    [t('phone_label'), form.phone],
                    [t('car_label'), form.car],
                  ].map(([k, v]) => (
                    <div key={k} style={styles.confirmRow}>
                      <span style={styles.confirmKey}>{k}</span>
                      <span style={styles.confirmVal}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div style={styles.nav}>
              {step > 0 && (
                <button style={styles.prevBtn} onClick={() => setStep(s => s - 1)}>← Back</button>
              )}
              <div style={{ flex: 1 }} />
              {step < 3 ? (
                <button
                  style={{ ...styles.nextBtn, ...(canNext() ? {} : styles.nextBtnDisabled) }}
                  onClick={() => canNext() && setStep(s => s + 1)}
                  disabled={!canNext()}
                >
                  Continue →
                </button>
              ) : (
                <button
                  style={styles.confirmBtn}
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? <span className="spinner" style={{ borderColor: '#00000040', borderTopColor: '#000' }} /> : t('btn_confirm')}
                </button>
              )}
            </div>
          </div>

          {/* Sidebar Summary */}
          <div style={styles.sidebar}>
            <div style={styles.sideCard}>
              <h4 style={styles.sideTitle}>{garage.name}</h4>
              <p style={styles.sideAddr}>{garage.address}</p>
              <div style={styles.sideDivider} />
              {selectedService && (
                <div style={styles.sideItem}>
                  <span style={styles.sideLabel}>Service</span>
                  <span style={styles.sideVal}>{selectedService.name}</span>
                  <span style={styles.sidePrice}>{selectedService.price} RON</span>
                </div>
              )}
              {selectedDate && (
                <div style={styles.sideItem}>
                  <span style={styles.sideLabel}>Data</span>
                  <span style={styles.sideVal}>{formatDate(selectedDate)}</span>
                </div>
              )}
              {selectedTime && (
                <div style={styles.sideItem}>
                  <span style={styles.sideLabel}>Ora</span>
                  <span style={styles.sideVal}>{selectedTime}</span>
                </div>
              )}
              {!selectedService && !selectedDate && (
                <p style={{ color: 'var(--text-muted)', fontSize: 13 }}>Selectează opțiunile pentru a vedea rezumatul.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { minHeight: 'calc(100vh - 64px)', padding: '40px 0 80px' },
  inner: { maxWidth: 1000, margin: '0 auto', padding: '0 24px' },
  header: { marginBottom: 40 },
  backLink: { color: 'var(--text-muted)', fontSize: 14, display: 'block', marginBottom: 12 },
  title: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 40,
    fontWeight: 800,
    textTransform: 'uppercase',
    letterSpacing: '-1px',
  },
  subtitle: { color: 'var(--text-secondary)', fontSize: 15, marginTop: 4 },
  stepper: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: 48,
    gap: 0,
  },
  stepItem: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  stepCircle: {
    width: 32, height: 32,
    borderRadius: '50%',
    background: 'var(--bg-elevated)',
    border: '2px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 13,
    fontWeight: 700,
    color: 'var(--text-muted)',
    flexShrink: 0,
    transition: 'all 0.3s',
  },
  stepDone: {
    background: 'var(--success)',
    borderColor: 'var(--success)',
    color: '#fff',
  },
  stepActive: {
    background: 'var(--accent)',
    borderColor: 'var(--accent)',
    color: '#000',
  },
  stepLabel: {
    fontSize: 12,
    color: 'var(--text-muted)',
    fontWeight: 600,
    letterSpacing: '0.3px',
    whiteSpace: 'nowrap',
  },
  stepLabelActive: { color: 'var(--text-primary)' },
  stepLine: {
    flex: 1,
    height: 1,
    background: 'var(--border)',
    margin: '0 8px',
    transition: 'background 0.3s',
  },
  stepLineDone: { background: 'var(--success)' },
  layout: { display: 'grid', gridTemplateColumns: '1fr 280px', gap: 28, alignItems: 'start' },
  main: {},
  panel: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    padding: 28,
    marginBottom: 16,
  },
  panelTitle: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 22,
    fontWeight: 700,
    letterSpacing: '-0.3px',
    marginBottom: 20,
    textTransform: 'uppercase',
  },
  serviceGrid: { display: 'flex', flexDirection: 'column', gap: 12 },
  serviceCard: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: 12,
    padding: '16px 18px',
    textAlign: 'left',
    transition: 'all 0.2s',
    cursor: 'pointer',
  },
  serviceCardActive: {
    border: '1px solid var(--accent)',
    background: 'var(--accent-glow)',
    boxShadow: '0 0 0 1px var(--accent)',
  },
  serviceTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  serviceName: { fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' },
  serviceCheck: { color: 'var(--accent)' },
  serviceMeta: { display: 'flex', gap: 16, marginBottom: 4 },
  servicePrice: { fontSize: 16, fontWeight: 700, color: 'var(--accent)', fontFamily: "'Barlow Condensed', sans-serif" },
  serviceDur: { fontSize: 13, color: 'var(--text-muted)' },
  serviceCat: {
    fontSize: 11,
    color: 'var(--text-muted)',
    background: 'var(--bg-surface)',
    padding: '2px 8px',
    borderRadius: 4,
    fontWeight: 600,
    letterSpacing: '0.3px',
  },
  dateGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: 8,
  },
  dateBtn: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: '10px 6px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 2,
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  dateBtnActive: {
    border: '1px solid var(--accent)',
    background: 'var(--accent-glow)',
  },
  dateDayName: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 },
  dateDayNum: { fontSize: 18, fontWeight: 800, color: 'var(--text-primary)', fontFamily: "'Barlow Condensed', sans-serif" },
  dateMon: { fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase' },
  timeGrid: { display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 8 },
  timeBtn: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: 8,
    padding: '10px 8px',
    fontSize: 13,
    fontWeight: 600,
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    transition: 'all 0.2s',
  },
  timeBtnActive: {
    background: 'var(--accent)',
    border: '1px solid var(--accent)',
    color: '#000',
  },
  form: { display: 'flex', flexDirection: 'column', gap: 16 },
  field: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 13, fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.3px' },
  confirmGrid: { display: 'flex', flexDirection: 'column', gap: 0 },
  confirmRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '12px 0',
    borderBottom: '1px solid var(--border)',
  },
  confirmKey: { fontSize: 13, color: 'var(--text-muted)', fontWeight: 600 },
  confirmVal: { fontSize: 14, color: 'var(--text-primary)', fontWeight: 500, textAlign: 'right' },
  nav: { display: 'flex', gap: 12, marginTop: 8 },
  prevBtn: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    borderRadius: 10,
    padding: '12px 24px',
    fontWeight: 600,
    fontSize: 14,
  },
  nextBtn: {
    background: 'var(--accent)',
    color: '#000',
    borderRadius: 10,
    padding: '12px 28px',
    fontWeight: 700,
    fontSize: 14,
  },
  nextBtnDisabled: { opacity: 0.4, cursor: 'not-allowed' },
  confirmBtn: {
    background: 'var(--accent)',
    color: '#000',
    borderRadius: 10,
    padding: '12px 32px',
    fontWeight: 700,
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    minWidth: 180,
    justifyContent: 'center',
  },
  sidebar: { position: 'sticky', top: 88 },
  sideCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 16,
    padding: 24,
  },
  sideTitle: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 20,
    fontWeight: 700,
    letterSpacing: '-0.3px',
    marginBottom: 4,
  },
  sideAddr: { fontSize: 13, color: 'var(--text-muted)', marginBottom: 16 },
  sideDivider: { height: 1, background: 'var(--border)', marginBottom: 16 },
  sideItem: { marginBottom: 14 },
  sideLabel: { display: 'block', fontSize: 11, color: 'var(--text-muted)', fontWeight: 700, letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: 3 },
  sideVal: { display: 'block', fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' },
  sidePrice: { display: 'block', fontSize: 20, fontWeight: 800, color: 'var(--accent)', fontFamily: "'Barlow Condensed', sans-serif", marginTop: 2 },
  successPage: {
    minHeight: 'calc(100vh - 64px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  successCard: {
    background: 'var(--bg-card)',
    border: '1px solid var(--border)',
    borderRadius: 20,
    padding: 48,
    maxWidth: 480,
    width: '100%',
    textAlign: 'center',
  },
  successIcon: {
    width: 72, height: 72,
    background: 'rgba(16,185,129,0.15)',
    border: '2px solid var(--success)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px',
    fontSize: 28,
    color: 'var(--success)',
    animation: 'pop 0.5s ease',
  },
  successTitle: {
    fontFamily: "'Barlow Condensed', sans-serif",
    fontSize: 32,
    fontWeight: 800,
    textTransform: 'uppercase',
    marginBottom: 12,
  },
  successMsg: { color: 'var(--text-secondary)', fontSize: 15, lineHeight: 1.6, marginBottom: 24 },
  successRef: {
    background: 'var(--bg-elevated)',
    border: '1px solid var(--border)',
    borderRadius: 10,
    padding: '14px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  successRefLabel: { fontSize: 12, color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px' },
  successRefVal: { fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, fontWeight: 800, color: 'var(--accent)' },
  successDetails: {
    textAlign: 'left',
    marginBottom: 28,
  },
  successRow: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid var(--border)',
    fontSize: 14,
  },
  backBtn: {
    display: 'inline-block',
    background: 'var(--accent)',
    color: '#000',
    borderRadius: 10,
    padding: '12px 24px',
    fontWeight: 700,
    fontSize: 14,
  },
};

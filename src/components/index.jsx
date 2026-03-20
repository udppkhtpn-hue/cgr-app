import { LANG } from '../data'

export function Summary({ lang, summary, onChange, info, onInfoChange }) {
  const t = LANG[lang]
  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', marginBottom: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
      <div style={{ background: 'var(--green)', color: 'white', padding: '11px 14px', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
        📝 <span>{t.sum}</span>
      </div>
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <label style={labelStyle}>{t.rum}</label>
          <textarea value={summary.rumusan} onChange={e => onChange(s => ({ ...s, rumusan: e.target.value }))} rows={3} placeholder="Key findings..." />
        </div>
        <div>
          <label style={{ ...labelStyle, color: 'var(--red)' }}>⚠ {t.isu}</label>
          <textarea value={summary.isuKritikal} onChange={e => onChange(s => ({ ...s, isuKritikal: e.target.value }))} rows={2} placeholder="Leave blank if none" />
        </div>
        <div>
          <label style={labelStyle}>{t.tam}</label>
          <input type="time" value={info.masaTamat} onChange={e => onInfoChange(v => ({ ...v, masaTamat: e.target.value }))} />
        </div>
      </div>
    </div>
  )
}

export function SuccessScreen({ lang, onReset }) {
  const t = LANG[lang]
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <div style={{ fontSize: 60, marginBottom: 14 }}>✅</div>
      <h2 style={{ fontSize: 20, color: 'var(--green)', marginBottom: 8 }}>{t.stitle}</h2>
      <p style={{ color: 'var(--text-light)', fontSize: 14, lineHeight: 1.6 }}>{t.sbody}</p>
      <button onClick={onReset} style={{
        marginTop: 20, padding: '11px 26px', background: 'var(--navy)', color: 'white',
        borderRadius: 'var(--radius)', fontFamily: 'var(--font)', fontWeight: 600, fontSize: 14, border: 'none', cursor: 'pointer'
      }}>{t.snew}</button>
    </div>
  )
}

export function Toast({ msg, type, show }) {
  return (
    <div style={{
      position: 'fixed', bottom: 20, left: '50%',
      transform: `translateX(-50%) translateY(${show ? 0 : 80}px)`,
      background: type === 'err' ? 'var(--red)' : type === 'ok' ? 'var(--green)' : 'var(--text)',
      color: 'white', padding: '9px 18px', borderRadius: 24, fontSize: 13,
      fontWeight: 500, zIndex: 1000, transition: 'transform 0.3s', whiteSpace: 'nowrap',
      pointerEvents: 'none'
    }}>{msg}</div>
  )
}

export function Overlay({ show, text }) {
  if (!show) return null
  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(13,43,78,0.75)', zIndex: 999,
      display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 14
    }}>
      <div style={{
        width: 42, height: 42, border: '4px solid rgba(255,255,255,0.3)',
        borderTopColor: 'white', borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
      <div style={{ color: 'white', fontSize: 14, fontWeight: 500 }}>{text}</div>
    </div>
  )
}

const labelStyle = { display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-light)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.5px' }

export default { Summary, SuccessScreen, Toast, Overlay }

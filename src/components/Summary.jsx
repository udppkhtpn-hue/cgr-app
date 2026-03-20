import { LANG } from '../data'

export default function Summary({ lang, summary, onChange, info, onInfoChange }) {
  const t = LANG[lang]
  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', marginBottom: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
      <div style={{ background: 'var(--green)', color: 'white', padding: '11px 14px', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
        📝 <span>{t.sum}</span>
      </div>
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div>
          <label style={L}>{t.rum}</label>
          <textarea value={summary.rumusan} onChange={e => onChange(s => ({ ...s, rumusan: e.target.value }))} rows={3} placeholder="Key findings..." />
        </div>
        <div>
          <label style={{ ...L, color: 'var(--red)' }}>⚠ {lang === 'en' ? 'Critical Issues' : 'Isu Kritikal'}</label>
          <textarea value={summary.isuKritikal} onChange={e => onChange(s => ({ ...s, isuKritikal: e.target.value }))} rows={2} placeholder="Leave blank if none" />
        </div>
        <div>
          <label style={L}>{t.tam}</label>
          <input type="time" value={info.masaTamat} onChange={e => onInfoChange(v => ({ ...v, masaTamat: e.target.value }))} />
        </div>
      </div>
    </div>
  )
}
const L = { display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-light)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.5px' }

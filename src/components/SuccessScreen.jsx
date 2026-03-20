import { LANG } from '../data'
export default function SuccessScreen({ lang, onReset }) {
  const t = LANG[lang]
  return (
    <div style={{ textAlign: 'center', padding: '40px 20px' }}>
      <div style={{ fontSize: 60, marginBottom: 14 }}>✅</div>
      <h2 style={{ fontSize: 20, color: 'var(--green)', marginBottom: 8 }}>{t.stitle}</h2>
      <p style={{ color: 'var(--text-light)', fontSize: 14, lineHeight: 1.6 }}>{t.sbody}</p>
      <button onClick={onReset} style={{ marginTop: 20, padding: '11px 26px', background: 'var(--navy)', color: 'white', borderRadius: 'var(--radius)', fontFamily: 'var(--font)', fontWeight: 600, fontSize: 14, border: 'none', cursor: 'pointer' }}>{t.snew}</button>
    </div>
  )
}

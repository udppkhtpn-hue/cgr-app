import { CL, LANG } from '../data'

export default function ChecklistGrid({ lang, selected, onToggle }) {
  const t = LANG[lang]
  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', marginBottom: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
      <div style={{ background: 'var(--navy)', color: 'white', padding: '11px 14px', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
        ☑ <span>{t.sel}</span>
      </div>
      <div style={{ padding: 14 }}>
        <p style={{ fontSize: 13, color: 'var(--text-light)', marginBottom: 10 }}>{t.psel}</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {CL.map(cl => {
            const checked = selected.includes(cl.id)
            const title = lang === 'en' ? cl.en : cl.bm
            return (
              <label key={cl.id} style={{ position: 'relative', cursor: 'pointer' }}>
                <input type="checkbox" checked={checked} onChange={e => onToggle(cl.id, e.target.checked)}
                  style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} />
                <span style={{
                  display: 'block', padding: '10px 11px',
                  border: `1.5px solid ${checked ? 'var(--accent)' : 'var(--border)'}`,
                  borderRadius: 8, fontSize: 12, fontWeight: 500, lineHeight: 1.4,
                  background: checked ? 'var(--light-blue)' : 'white',
                  color: checked ? 'var(--blue)' : 'var(--text)', transition: 'all 0.15s'
                }}>
                  <span style={{ display: 'block', fontSize: 10, color: 'var(--grey)', marginBottom: 2, fontFamily: 'var(--mono)' }}>No. {cl.num}</span>
                  {title}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </div>
  )
}

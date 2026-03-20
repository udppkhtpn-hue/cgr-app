import { LANG } from '../data'

const DEPTS = ['Farmasi','Kecemasan dan Trauma','Pediatrik','OMFS / Pergigian Keperluan Khas',
  'Radiologi','Forensik','Pembedahan','Ortopedik','Patologi','Nefrologi','Lain-lain']

export default function VisitInfo({ lang, info, onChange }) {
  const t = LANG[lang]
  const set = (k, v) => onChange(prev => ({ ...prev, [k]: v }))

  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', marginBottom: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
      <div style={{ background: 'var(--navy)', color: 'white', padding: '11px 14px', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
        📋 <span>{t.info}</span>
      </div>
      <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <Field label={<>{t.aud} <span style={{ color: 'var(--red)' }}>*</span></>}>
          <input type="text" value={info.auditor} onChange={e => set('auditor', e.target.value)} placeholder="Dr. / Pn. / En." />
        </Field>
        <Field label={<>{t.jaw} <span style={{ color: 'var(--red)' }}>*</span></>}>
          <input type="text" value={info.jawatan} onChange={e => set('jawatan', e.target.value)} placeholder="e.g. Ketua Unit Kawalan Infeksi" />
        </Field>
        <Field label={<>{t.jab} <span style={{ color: 'var(--red)' }}>*</span></>}>
          <select value={info.jabatan} onChange={e => set('jabatan', e.target.value)}>
            <option value="">-- Select --</option>
            {DEPTS.map(d => <option key={d}>{d}</option>)}
          </select>
        </Field>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <Field label={<>{t.tar} <span style={{ color: 'var(--red)' }}>*</span></>}>
            <input type="date" value={info.tarikh} onChange={e => set('tarikh', e.target.value)} />
          </Field>
          <Field label={t.mas}>
            <input type="time" value={info.masaMula} onChange={e => set('masaMula', e.target.value)} />
          </Field>
        </div>
      </div>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-light)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</label>
      {children}
    </div>
  )
}

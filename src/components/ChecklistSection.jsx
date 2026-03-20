import { useRef } from 'react'
import { LANG } from '../data'

const ST_CLASSES = [
  { key: 'ok', color: 'var(--green)' },
  { key: 'imp', color: 'var(--amber)' },
  { key: 'no', color: 'var(--red)' },
  { key: 'na', color: 'var(--grey)' },
]

export default function ChecklistSection({ cl, lang, statusMap, fieldMap, photoData, onStatus, onField, onPhoto, onRemovePhoto }) {
  const t = LANG[lang]
  const title = lang === 'en' ? cl.en : cl.bm
  const sub = lang === 'en' ? cl.sub_en : cl.sub_bm

  return (
    <div style={{ background: 'white', borderRadius: 'var(--radius)', boxShadow: 'var(--shadow)', marginBottom: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
      <div style={{ background: 'linear-gradient(135deg, var(--blue), var(--accent))', color: 'white', padding: '12px 14px' }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>No.{cl.num} {title}</div>
        <div style={{ fontSize: 11, opacity: 0.8, marginTop: 2 }}>{sub}</div>
      </div>
      <div style={{ padding: 14 }}>
        {cl.isOSH ? (
          <OSHSection cl={cl} fieldMap={fieldMap} onField={onField} t={t} />
        ) : (
          <>
            {cl.items.map(item => (
              <AuditItem key={item.bil} item={item} cl={cl} lang={lang} t={t}
                statusMap={statusMap} fieldMap={fieldMap} photoData={photoData}
                onStatus={onStatus} onField={onField} onPhoto={onPhoto} onRemovePhoto={onRemovePhoto} />
            ))}
            <div style={{ marginTop: 8 }}>
              <Label>{t.ll}</Label>
              <textarea value={fieldMap['ll_' + cl.id] || ''} onChange={e => onField('ll_' + cl.id, e.target.value)}
                rows={2} placeholder="..." />
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function AuditItem({ item, cl, lang, t, statusMap, fieldMap, photoData, onStatus, onField, onPhoto, onRemovePhoto }) {
  const key = cl.id + '_' + item.bil.replace(/\./g, '_')
  const st = statusMap[key] || ''
  const txt = lang === 'en' ? item.en : item.bm
  const fileRef = useRef()
  const pd = photoData[key]

  const handleFile = (e) => {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      onPhoto(key, { base64: ev.target.result.split(',')[1], fileName: file.name, mimeType: file.type, preview: ev.target.result })
    }
    reader.readAsDataURL(file)
  }

  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 'var(--radius)', marginBottom: 10, overflow: 'hidden' }}>
      <div style={{ padding: '9px 12px', background: '#f8fafc', borderBottom: '1px solid var(--border)', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
        <span style={{ fontFamily: 'var(--mono)', fontSize: 11, fontWeight: 700, color: 'white', background: 'var(--accent)', padding: '2px 6px', borderRadius: 4, flexShrink: 0, marginTop: 1 }}>{item.bil}</span>
        <span style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.4 }}>{txt}</span>
      </div>
      <div style={{ padding: '11px 12px', display: 'flex', flexDirection: 'column', gap: 9 }}>
        <div>
          <Label>Status</Label>
          <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
            {ST_CLASSES.map((s, i) => (
              <button key={s.key} onClick={() => onStatus(key, s.key)} style={{
                border: `1.5px solid ${st === s.key ? s.color : 'var(--border)'}`,
                borderRadius: 20, padding: '5px 11px', fontSize: 12, fontWeight: 500,
                cursor: 'pointer', fontFamily: 'var(--font)',
                background: st === s.key ? s.color : 'white',
                color: st === s.key ? 'white' : s.color,
                transition: 'all 0.15s'
              }}>{t.st[i]}</button>
            ))}
          </div>
        </div>
        <div>
          <Label>{t.pn}</Label>
          <AutoTextarea value={fieldMap['pn_' + key] || ''} onChange={v => onField('pn_' + key, v)} />
        </div>
        <div>
          <Label>{t.tk}</Label>
          <AutoTextarea value={fieldMap['tk_' + key] || ''} onChange={v => onField('tk_' + key, v)} />
        </div>
        <div>
          <Label>{t.su}</Label>
          <AutoTextarea value={fieldMap['su_' + key] || ''} onChange={v => onField('su_' + key, v)} />
        </div>
        <div>
          <Label>Photo</Label>
          {pd ? (
            <div style={{ position: 'relative', marginTop: 4 }}>
              <img src={pd.preview} alt="" style={{ width: '100%', maxHeight: 150, objectFit: 'cover', borderRadius: 6 }} />
              <button onClick={() => { onRemovePhoto(key); fileRef.current.value = '' }} style={{
                position: 'absolute', top: 4, right: 4, background: 'rgba(0,0,0,0.6)', color: 'white',
                border: 'none', borderRadius: '50%', width: 22, height: 22, cursor: 'pointer',
                fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>✕</button>
            </div>
          ) : (
            <label style={{
              display: 'block', border: '1.5px dashed var(--border)', borderRadius: 8, padding: 10,
              textAlign: 'center', cursor: 'pointer', background: '#fafbfc'
            }}>
              <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={handleFile} style={{ display: 'none' }} />
              <span style={{ fontSize: 20, display: 'block', marginBottom: 3 }}>📷</span>
              <span style={{ fontSize: 11, color: 'var(--text-light)' }}>{t.ph}</span>
            </label>
          )}
        </div>
      </div>
    </div>
  )
}

function OSHSection({ cl, fieldMap, onField, t }) {
  const getOSHTotal = () => {
    let ya = 0, total = 0
    for (const sec of cl.sections) {
      for (const item of sec.items) {
        const key = 'osh_' + item.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '') + '_radio'
        const val = fieldMap[key]
        if (val === 'Ya') { ya++; total++ }
        else if (val === 'Tidak') total++
      }
    }
    return total > 0 ? Math.round(ya / total * 100) + '%' : '--'
  }

  return (
    <>
      <div style={{ background: 'var(--navy)', color: 'white', borderRadius: 'var(--radius)', padding: 14, textAlign: 'center', margin: '0 0 12px' }}>
        <div style={{ fontSize: 40, fontWeight: 700, fontFamily: 'var(--mono)', lineHeight: 1 }}>{getOSHTotal()}</div>
        <div style={{ fontSize: 11, opacity: 0.7, marginTop: 3 }}>OSH Compliance Score (%)</div>
      </div>
      {cl.sections.map(sec => (
        <div key={sec.t}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--blue)', padding: '7px 0 5px', borderBottom: '2px solid var(--light-blue)', marginBottom: 8 }}>{sec.t}</div>
          {sec.items.map(item => {
            const key = 'osh_' + item.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '') + '_radio'
            const val = fieldMap[key] || ''
            return (
              <div key={item} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 0', borderBottom: '1px solid #f0f3f4', gap: 10 }}>
                <span style={{ fontSize: 13, flex: 1, lineHeight: 1.4 }}>{item}</span>
                <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                  {[['Ya', 'var(--green)'], ['Tidak', 'var(--red)'], ['TB', 'var(--grey)']].map(([v, c]) => (
                    <label key={v} style={{ cursor: 'pointer' }}>
                      <input type="radio" name={key} value={v} checked={val === v} onChange={() => onField(key, v)} style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }} />
                      <span style={{
                        display: 'block', padding: '3px 7px', border: `1.5px solid ${val === v ? c : 'var(--border)'}`,
                        borderRadius: 5, fontSize: 11, fontWeight: 700, fontFamily: 'var(--mono)', cursor: 'pointer',
                        background: val === v ? c : 'white', color: val === v ? 'white' : 'var(--text)', transition: 'all 0.15s'
                      }}>{v}</span>
                    </label>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      ))}
      <div style={{ marginTop: 10 }}>
        <Label>{t.ll}</Label>
        <textarea value={fieldMap['osh_remarks'] || ''} onChange={e => onField('osh_remarks', e.target.value)} rows={2} placeholder="..." />
      </div>
    </>
  )
}

function AutoTextarea({ value, onChange }) {
  return (
    <textarea
      value={value}
      onChange={e => onChange(e.target.value)}
      rows={1}
      placeholder="..."
      style={{ resize: 'none', overflow: 'hidden', minHeight: 38, lineHeight: 1.5 }}
      onInput={e => { e.target.style.height = 'auto'; e.target.style.height = e.target.scrollHeight + 'px' }}
    />
  )
}

function Label({ children }) {
  return <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--text-light)', marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{children}</label>
}

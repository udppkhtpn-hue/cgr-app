import { useState, useEffect, useCallback } from 'react'
import { CL, LANG } from './data'
import Header from './components/Header'
import VisitInfo from './components/VisitInfo'
import ChecklistGrid from './components/ChecklistGrid'
import ChecklistSection from './components/ChecklistSection'
import Summary from './components/Summary'
import SuccessScreen from './components/SuccessScreen'
import Toast from './components/Toast'
import Overlay from './components/Overlay'

export default function App() {
  const [lang, setLang] = useState('en')
  const [selected, setSelected] = useState([])
  const [statusMap, setStatusMap] = useState({})
  const [fieldMap, setFieldMap] = useState({})
  const [photoData, setPhotoData] = useState({})
  const [visitInfo, setVisitInfo] = useState({
    auditor: '', jawatan: '', jabatan: '', tarikh: '', masaMula: '', masaTamat: ''
  })
  const [summary, setSummary] = useState({ rumusan: '', isuKritikal: '' })
  const [toast, setToast] = useState({ msg: '', type: '', show: false })
  const [loading, setLoading] = useState(false)
  const [loadingTxt, setLoadingTxt] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]
    setVisitInfo(v => ({ ...v, tarikh: today }))
  }, [])

  const showToast = useCallback((msg, type = '') => {
    setToast({ msg, type, show: true })
    setTimeout(() => setToast(t => ({ ...t, show: false })), 3500)
  }, [])

  const toggleCL = (id, checked) => {
    setSelected(prev =>
      checked ? [...prev, id] : prev.filter(x => x !== id)
    )
  }

  const setStatus = (key, val) => {
    setStatusMap(prev => ({ ...prev, [key]: val }))
  }

  const setField = (key, val) => {
    setFieldMap(prev => ({ ...prev, [key]: val }))
  }

  const setPhoto = (key, data) => {
    setPhotoData(prev => ({ ...prev, [key]: data }))
  }

  const removePhoto = (key) => {
    setPhotoData(prev => { const n = { ...prev }; delete n[key]; return n })
  }

  const progress = () => {
    const filled = (visitInfo.auditor ? 1 : 0) + (visitInfo.jabatan ? 1 : 0) + (visitInfo.tarikh ? 1 : 0) + selected.length
    return Math.min(100, Math.round(filled / (3 + CL.length) * 100))
  }

  const doSubmit = async () => {
    const { auditor, jawatan, jabatan, tarikh } = visitInfo
    if (!auditor || !jawatan || !jabatan || !tarikh) {
      showToast('Please fill in all required fields', 'err'); return
    }
    if (selected.length === 0) {
      showToast('Please select at least one checklist', 'err'); return
    }

    const t = LANG[lang]
    const sections = []

    for (const cl of CL) {
      if (!selected.includes(cl.id)) continue
      const items = []

      if (cl.isOSH) {
        for (const sec of cl.sections) {
          for (const item of sec.items) {
            const key = 'osh_' + item.replace(/\s+/g, '_').replace(/[^a-zA-Z0-9_]/g, '')
            items.push({
              bil: item.split('.')[0], perkara: item,
              status: fieldMap[key + '_radio'] || '',
              penemuan: '', tindakan: '', susulan: '', fotoUrl: ''
            })
          }
        }
        sections.push({ title: '17. ' + (lang === 'en' ? cl.en : cl.bm), items, lainLain: fieldMap['osh_remarks'] || '' })
      } else {
        for (const item of cl.items) {
          const key = cl.id + '_' + item.bil.replace(/\./g, '_')
          const stVal = statusMap[key] || ''
          const stLabel = stVal === 'ok' ? t.st[0] : stVal === 'imp' ? t.st[1] : stVal === 'no' ? t.st[2] : stVal === 'na' ? t.st[3] : ''
          const pd = photoData[key]
          items.push({
            bil: item.bil,
            perkara: lang === 'en' ? item.en : item.bm,
            status: stLabel,
            penemuan: fieldMap['pn_' + key] || '',
            tindakan: fieldMap['tk_' + key] || '',
            susulan: fieldMap['su_' + key] || '',
            fotoUrl: pd ? '[Photo]' : '',
            photoData: pd || null
          })
        }
        sections.push({ title: cl.num + '. ' + (lang === 'en' ? cl.en : cl.bm), items, lainLain: fieldMap['ll_' + cl.id] || '' })
      }
    }

    const data = {
      ...visitInfo,
      bahasa: lang === 'en' ? 'English' : 'Bahasa Malaysia',
      rumusan: summary.rumusan,
      isuKritikal: summary.isuKritikal,
      sections
    }

    setLoadingTxt(LANG[lang].submitting)
    setLoading(true)

    try {
      // Upload photos first
      for (const sec of data.sections) {
        for (const item of sec.items) {
          if (item.photoData) {
            const pd = item.photoData
            const res = await fetch('/api/upload-photo', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ base64: pd.base64, fileName: pd.fileName, mimeType: pd.mimeType })
            })
            const r = await res.json()
            item.fotoUrl = r.success ? r.url : ''
            delete item.photoData
          }
        }
      }

      // Submit form
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
      const r = await res.json()
      setLoading(false)
      if (r.success) {
        setSuccess(true)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      } else {
        showToast(r.message || 'Submission failed', 'err')
      }
    } catch (e) {
      setLoading(false)
      showToast('Error: ' + e.message, 'err')
    }
  }

  const resetForm = () => {
    setSelected([]); setStatusMap({}); setFieldMap({}); setPhotoData({})
    setVisitInfo({ auditor: '', jawatan: '', jabatan: '', tarikh: new Date().toISOString().split('T')[0], masaMula: '', masaTamat: '' })
    setSummary({ rumusan: '', isuKritikal: '' })
    setSuccess(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (success) return (
    <>
      <Header lang={lang} setLang={setLang} progress={100} />
      <div style={{ maxWidth: 640, margin: '0 auto', padding: 14 }}>
        <SuccessScreen lang={lang} onReset={resetForm} />
      </div>
    </>
  )

  return (
    <>
      <Header lang={lang} setLang={setLang} progress={progress()} />
      <div style={{ maxWidth: 640, margin: '0 auto', padding: 14 }}>
        <VisitInfo lang={lang} info={visitInfo} onChange={setVisitInfo} />
        <ChecklistGrid lang={lang} selected={selected} onToggle={toggleCL} />
        {CL.filter(cl => selected.includes(cl.id)).map(cl => (
          <ChecklistSection
            key={cl.id} cl={cl} lang={lang}
            statusMap={statusMap} fieldMap={fieldMap} photoData={photoData}
            onStatus={setStatus} onField={setField}
            onPhoto={setPhoto} onRemovePhoto={removePhoto}
            showToast={showToast}
          />
        ))}
        {selected.length > 0 && (
          <>
            <Summary lang={lang} summary={summary} onChange={setSummary} info={visitInfo} onInfoChange={setVisitInfo} />
            <button onClick={doSubmit} style={{
              width: '100%', padding: 15, background: 'var(--navy)', color: 'white',
              border: 'none', borderRadius: 'var(--radius)', fontSize: 15, fontWeight: 600,
              fontFamily: 'var(--font)', cursor: 'pointer', display: 'flex',
              alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 16
            }}>
              📤 {LANG[lang].sub}
            </button>
          </>
        )}
      </div>
      <Toast msg={toast.msg} type={toast.type} show={toast.show} />
      <Overlay show={loading} text={loadingTxt} />
    </>
  )
}

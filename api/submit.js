const { google } = require('googleapis')

const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT),
  scopes: ['https://www.googleapis.com/auth/spreadsheets']
})

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ success: false, message: 'Method not allowed' })

  try {
    const data = req.body
    const sheets = google.sheets({ version: 'v4', auth })
    const spreadsheetId = process.env.SPREADSHEET_ID

    const timestamp = new Date().toISOString()
    const rows = []

    for (const sec of data.sections) {
      for (const item of sec.items) {
        rows.push([
          timestamp,
          data.tarikh,
          data.masaMula || '',
          data.masaTamat || '',
          data.auditor,
          data.jawatan,
          data.jabatan,
          data.bahasa,
          sec.title,
          item.bil,
          item.perkara,
          item.status,
          item.penemuan || '',
          item.tindakan || '',
          item.susulan || '',
          item.fotoUrl || '',
          sec.lainLain || ''
        ])
      }
    }

    // Append to sheet
    await sheets.spreadsheets.values.append({
      spreadsheetId,
      range: 'CGR Data!A:Q',
      valueInputOption: 'USER_ENTERED',
      resource: { values: rows }
    })

    // Send email notification
    await sendEmail(data)

    res.json({ success: true })
  } catch (e) {
    console.error(e)
    res.status(500).json({ success: false, message: e.message })
  }
}

async function sendEmail(data) {
  const RESEND_API_KEY = process.env.RESEND_API_KEY
  const TO_EMAIL = process.env.NOTIFY_EMAIL
  if (!RESEND_API_KEY || !TO_EMAIL) return

  const sectionSummary = data.sections.map(sec => {
    const items = sec.items.filter(i => i.status && i.status !== '')
    const nonCompliant = items.filter(i => i.status.includes('Non-compliant') || i.status.includes('Tidak Patuh'))
    const needsImp = items.filter(i => i.status.includes('Needs Improvement') || i.status.includes('Penambahbaikan'))
    return `<b>${sec.title}</b><br>` +
      `Non-compliant: ${nonCompliant.length} | Needs Improvement: ${needsImp.length}<br>`
  }).join('<br>')

  const html = `
    <h2>CGR Report Submitted</h2>
    <p><b>Auditor:</b> ${data.auditor} (${data.jawatan})</p>
    <p><b>Department:</b> ${data.jabatan}</p>
    <p><b>Date:</b> ${data.tarikh} ${data.masaMula ? '| Start: ' + data.masaMula : ''} ${data.masaTamat ? '| End: ' + data.masaTamat : ''}</p>
    <hr>
    <h3>Section Summary</h3>
    ${sectionSummary}
    ${data.isuKritikal ? `<hr><h3 style="color:red">⚠ Critical Issues</h3><p>${data.isuKritikal}</p>` : ''}
    ${data.rumusan ? `<hr><h3>Overall Summary</h3><p>${data.rumusan}</p>` : ''}
  `

  await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: 'CGR System <cgr@htpn.gov.my>',
      to: TO_EMAIL,
      subject: `CGR Report — ${data.jabatan} — ${data.tarikh}`,
      html
    })
  })
}

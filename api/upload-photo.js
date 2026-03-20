const { google } = require('googleapis')

const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT),
  scopes: ['https://www.googleapis.com/auth/drive']
})

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ success: false })

  try {
    const { base64, fileName, mimeType } = req.body
    const drive = google.drive({ version: 'v3', auth })
    const folderId = process.env.DRIVE_FOLDER_ID

    const buffer = Buffer.from(base64, 'base64')
    const { Readable } = require('stream')
    const stream = Readable.from(buffer)

    const file = await drive.files.create({
      requestBody: {
        name: fileName,
        parents: folderId ? [folderId] : []
      },
      media: { mimeType, body: stream },
      fields: 'id, webViewLink'
    })

    // Make file publicly viewable
    await drive.permissions.create({
      fileId: file.data.id,
      requestBody: { role: 'reader', type: 'anyone' }
    })

    res.json({ success: true, url: file.data.webViewLink, id: file.data.id })
  } catch (e) {
    console.error(e)
    res.status(500).json({ success: false, message: e.message })
  }
}

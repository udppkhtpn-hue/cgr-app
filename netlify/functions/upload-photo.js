const { google } = require('googleapis')
const { Readable } = require('stream')

const auth = new google.auth.GoogleAuth({
  credentials: JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT),
  scopes: ['https://www.googleapis.com/auth/drive']
})

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ success: false }) }
  }

  try {
    const { base64, fileName, mimeType } = JSON.parse(event.body)
    const drive = google.drive({ version: 'v3', auth })
    const folderId = process.env.DRIVE_FOLDER_ID

    const buffer = Buffer.from(base64, 'base64')
    const stream = Readable.from(buffer)

    const file = await drive.files.create({
      requestBody: {
        name: fileName,
        parents: folderId ? [folderId] : []
      },
      media: { mimeType, body: stream },
      fields: 'id, webViewLink'
    })

    await drive.permissions.create({
      fileId: file.data.id,
      requestBody: { role: 'reader', type: 'anyone' }
    })

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, url: file.data.webViewLink, id: file.data.id })
    }
  } catch (e) {
    console.error(e)
    return { statusCode: 500, body: JSON.stringify({ success: false, message: e.message }) }
  }
}

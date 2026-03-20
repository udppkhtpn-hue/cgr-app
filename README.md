# CGR 2026 — HTPN
Clinical Governance Round Web App

## Stack
- React + Vite (frontend)
- Vercel Serverless Functions (backend)
- Google Sheets (database)
- Google Drive (photo storage)
- Resend (email notifications)

## Setup

### 1. Install dependencies
```
npm install
npm install googleapis node-fetch
```

### 2. Environment Variables
Copy `.env.example` to `.env.local` and fill in:
- `GOOGLE_SERVICE_ACCOUNT` — paste your service account JSON as a single line
- `SPREADSHEET_ID` — from your Google Sheet URL
- `DRIVE_FOLDER_ID` — Google Drive folder ID for photos
- `RESEND_API_KEY` — from resend.com (free account)
- `NOTIFY_EMAIL` — email to receive submissions

### 3. Google Sheets Setup
Create a sheet named **CGR Data** with these headers in row 1:
```
Timestamp | Date | Start Time | End Time | Auditor | Position | Department | Language | Section | Item No | Item | Status | Finding | Corrective Action | Follow-up | Photo URL | Other Matters
```

### 4. Google Drive Setup
- Create a folder in Drive for CGR photos
- Share the folder with your service account email (Editor access)
- Copy the folder ID from the URL

### 5. Deploy to Vercel
```
npm install -g vercel
vercel
```
Add all environment variables in Vercel dashboard under Settings > Environment Variables.

## Local Development
```
npm run dev
```
Note: API functions won't work locally without Vercel CLI. Run `vercel dev` instead.

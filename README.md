# Quran Tajweed Learning Academy

A bilingual English/Arabic Quran learning experience built with Next.js 15, React 19 and TypeScript.

## Learning features

- English / Arabic interface toggle and responsive layouts.
- Separate learning paths for children and adults.
- Interactive Tajweed lesson tabs covering Ghunnah, Madd Ṭabīʿī and Iẓhār Ḥalqī.
- Worked Arabic examples, practice tips and a multiple-choice knowledge check with instant feedback.
- Microphone recording with local playback, subject to browser permission.
- Reciter selector prepared for a future licensed audio integration.

## Run locally

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Microphone recording requires HTTPS or localhost and user permission.

## Important learning and prototype notes

This is a frontend learning aid, not an automated Tajweed examiner. It does not currently include licensed reciter audio, AI pronunciation grading, user accounts, cloud recording storage or teacher dashboards. The reciter selector is a placeholder until licensed audio is connected.

Tajweed examples are introductory and should be practised with a qualified Quran teacher. Recitation details can vary by riwāyah; the app should not present uncertain automated feedback as a definitive correction or religious ruling.

## Technology

- Next.js 15 / React 19
- TypeScript
- CSS and Lucide icons
- Browser MediaRecorder API

## Deployment

The production site is published from the `main` branch through GitHub Pages.

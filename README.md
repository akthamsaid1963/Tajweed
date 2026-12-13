# Quran AI Academy

A bilingual (Arabic / English) Quran learning platform prototype for children and adults.

## Current prototype features

- Responsive landing page with an Islamic-inspired visual identity.
- English / Arabic interface toggle.
- Separate children's and adults' learning paths.
- Reference reciter selector (Al-Hussary, Al-Minshawi, Abdul Basit and Mishary Alafasy).
- Browser microphone recording with local playback.
- Introductory Tajweed learning section.

## Important: prototype limitations

This repository currently contains a frontend prototype. It does **not** yet include:
- Licensed reciter audio playback.
- Speech-to-text or phoneme-level Arabic recitation analysis.
- Automated Tajweed grading or correction.
- User authentication, cloud audio storage, parent/teacher dashboards, or subscriptions.

The interface intentionally does not claim to grade a student's recitation. Tajweed assessment must be developed and validated with qualified Quran teachers and reliable, appropriately licensed reference recordings. The first target recitation should be Hafs 'an Asim.

## Getting started

Requirements: Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Microphone recording works in a secure browser context (HTTPS or localhost) and requires user permission.

## Tech stack

- Next.js 15
- React 19
- TypeScript
- CSS
- Browser MediaRecorder API
- Lucide icons

## Suggested next milestones

1. Add verified Quran text and verse navigation.
2. Integrate licensed reciter audio with verse-level playback.
3. Build backend APIs and secure user accounts.
4. Add Arabic ASR and phonetic alignment.
5. Develop Tajweed assessment with expert-reviewed labels and confidence thresholds.
6. Add bilingual spoken feedback and age-appropriate learning plans.

## Responsible learning

AI feedback should be treated as learning assistance, not a religious ruling or replacement for a qualified teacher. The system must distinguish valid Qira'at and Riwayat and avoid presenting uncertain assessments as definitive errors.

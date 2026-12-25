# Mindscribe

**An early-stage assistive communication prototype focused on user-controlled messages, quick phrases, and browser-based speech output.**

Mindscribe explores practical communication support for people who may find conventional typing difficult. The current application provides a phrase board, editable message composition, local browser speech synthesis, locally persisted notes, and a local image preview utility.

> **Honest capability statement:** This repository does not currently acquire EEG signals, decode thoughts, classify emotions, or provide clinical/medical functionality. EEG-to-text was an early project concept; the current working features are the browser-based communication tools described below.

## Project health

[![Build and tests](https://github.com/Harsha05-17/Mindscribe/actions/workflows/ci.yml/badge.svg)](https://github.com/Harsha05-17/Mindscribe/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![CodeQL](https://github.com/Harsha05-17/Mindscribe/actions/workflows/codeql.yml/badge.svg)](https://github.com/Harsha05-17/Mindscribe/actions/workflows/codeql.yml)
[![Dependabot](https://img.shields.io/badge/dependencies-Dependabot%20enabled-blue)](https://github.com/Harsha05-17/Mindscribe/network/updates)

## Current features

- **Quick phrase board:** Select phrases grouped around everyday needs, comfort, relationships, and urgent communication.
- **Message composition:** Combine selected phrases and edit the resulting message.
- **Speech output:** Read the composed message using the browser's built-in `SpeechSynthesis` API. Voice availability depends on the browser and operating system.
- **Speech preferences:** Adjust speech rate and pitch; validated preferences persist in local browser storage and are applied to each utterance.
- **Saved notes:** Save messages in browser `localStorage` on the current device, edit them, delete individual notes, and clear all saved notes.
- **Local image preview:** Preview a user-selected image in the browser. The component does not upload or interpret the image.
- **Responsive interface:** Built with React, TypeScript, Tailwind CSS, and accessible native controls.

## Privacy and safety

- The communication board and speech output run in the browser.
- The phrase-board component does not send messages to a server or emergency contact.
- Browser speech synthesis may use operating-system or browser-provided voices; behaviour varies by platform. Speech rate and pitch preferences are stored in localStorage alongside a separate preference key; they are not synced.
- The image preview uses a temporary browser object URL and does not upload the selected file.
- Saved notes are stored in this browser's `localStorage` on the current device. They are not encrypted or synchronised; anyone with access to the browser profile may be able to read them. Avoid sensitive, medical, or emergency-critical information. Clear browser site data to remove locally stored notes.
- Never commit real personal, biometric, EEG, or medical data.
- Do not treat this prototype as a substitute for professional assistive technology, clinical assessment, or emergency services.

## Technology

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Radix UI components
- Framer Motion
- Lucide icons
- Browser Web Speech API (speech synthesis)

TensorFlow.js and Supabase packages may still be present in the dependency manifest from earlier project iterations; their presence does not mean that a trained EEG model or connected cloud data service is currently implemented.

## Getting started

### Requirements

- Node.js 20+
- npm

### Install

```bash
git clone https://github.com/Harsha05-17/Mindscribe.git
cd Mindscribe
npm ci
```

### Run locally

```bash
npm run dev
```

Vite prints the local development URL in the terminal.

### Test, lint, and build

```bash
npm test
npm run lint
npm run build
```

The regression suite uses Node's built-in test runner and does not add a test-framework dependency. It covers:
- note-storage parsing and serialization, including missing/corrupt storage, malformed records, invalid timestamps, round-tripping, Unicode, and multiline content;
- speech-preference normalization, bounds checking, persistence, corrupt JSON, and unavailable-storage failure modes;
- guarded browser-storage reads and writes, including unavailable storage access, read failures, write failures, and quota errors;
- image-file validation for MIME metadata, missing/malformed metadata, the 5 MB boundary, and invalid file sizes.

These are utility-level tests. They do not yet exercise React component interactions, actual browser speech synthesis, file-picker behaviour, or assistive-technology compatibility.

## Continuous integration and security

- **CI:** GitHub Actions installs the locked dependencies with `npm ci`, runs `npm test`, then runs the TypeScript check and production build on pushes and pull requests targeting `main`.
- **CodeQL:** GitHub CodeQL analysis is configured for JavaScript/TypeScript on pushes, pull requests, and a weekly schedule. Findings should be reviewed and triaged; the presence of the workflow is not a claim that the project is vulnerability-free.
- **Dependabot:** Weekly update checks are configured for npm dependencies and GitHub Actions. Review update PRs for compatibility before merging.

## Project structure

```text
src/
  components/
    LiveThoughtStream.tsx   # Phrase board, message composer and speech output
    EEGImageProcessor.tsx   # Local image preview only; no EEG inference
    EnhancedDashboard.tsx   # Main application workspace
    SavedNotes.tsx          # Saved message management
    ui/                     # Shared UI components
  lib/
    noteStorage.js          # Defensive note parsing and serialization
    noteStorage.d.ts        # Type declarations
    browserNoteStorage.js   # Guarded browser-storage access
    browserNoteStorage.d.ts # Type declarations
    imageValidation.js      # Pure image-file metadata and size validation
    imageValidation.d.ts   # Type declarations
  App.tsx                   # Application routes
  main.tsx                  # React entry point
tests/
  noteStorage.test.mjs      # Note parsing and serialization tests
  browserNoteStorage.test.mjs # Browser-storage failure-mode tests
  imageValidation.test.mjs  # Image-validation regression tests
```

## Roadmap

- [x] Replace simulated neural output with a user-controlled phrase board.
- [x] Add browser-based speech output for composed messages.
- [x] Make image-preview limitations explicit and remove simulated EEG predictions.
- [x] Persist notes locally in the current browser.
- [x] Add edit, individual delete, and clear-all controls for saved notes.
- [x] Add automated note-storage regression tests and CI.
- [x] Extract and test image-file validation rules.
- [x] Configure scheduled CodeQL analysis and dependency update checks.
- [ ] Add automated component and accessibility tests.
- [ ] Add user-configurable phrase categories and language support.
- [ ] Conduct keyboard and screen-reader usability testing with assistive-technology users.
- [ ] Define data governance and consent requirements before any hardware or biometric integration.
- [ ] Evaluate future EEG research separately using documented datasets, validated methods, and transparent metrics.

## Development principles

1. **User agency:** users review and control messages before speaking or saving.
2. **Accessibility:** prioritise readable controls, keyboard operation, and clear feedback.
3. **Privacy:** minimise collection and avoid transmitting sensitive content by default.
4. **Honesty:** distinguish implemented functionality from research ideas and simulations.
5. **Safety:** never claim medical, diagnostic, or emergency-response capability without appropriate validation.

## Architecture

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the current component responsibilities, data flows, local-storage boundary, and known limitations.

## Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) before opening a pull request. Bug reports should include reproducible steps and must not contain private or biometric data. See [SECURITY.md](SECURITY.md) for responsible vulnerability reporting.

## License

This project is licensed under the [MIT License](LICENSE). Copyright (c) 2026 Mindscribe contributors. The MIT License applies to this repository's project code and documentation unless a file or component states otherwise. Third-party dependencies and assets remain subject to their respective licenses and notices; see their upstream projects for terms.

# Architecture and data boundaries

This document describes the behaviour implemented in the current Mindscribe prototype. It is intentionally limited to the code that exists today; planned EEG research is not part of this architecture.

## Runtime overview

Mindscribe is a React 18 + TypeScript single-page application built with Vite. The main dashboard coordinates four user-facing areas:

| Area | Current responsibility | Data boundary |
|---|---|---|
| Communicate | Select quick phrases, edit a draft, speak it, and request that it be saved | Draft remains in component state until the user speaks or saves |
| Saved notes | View, edit, delete, and clear saved messages | Notes are persisted in this browser's `localStorage` |
| Image preview | Validate and preview a selected image | Temporary browser object URL; no image upload or inference |
| Speech preferences | Adjust speech rate and pitch for browser speech output | Preferences are normalized and persisted in this browser's `localStorage` under a dedicated key |

## Communication flow

1. A user selects one or more predefined phrases or types a message.
2. The communication board keeps the draft in React component state and allows the user to edit it.
3. The user explicitly chooses **Speak message** to invoke the browser's `SpeechSynthesis` API. The application does not send the message to an emergency contact or a server from this component.
4. The user explicitly chooses **Save to notes** to pass the message to the dashboard's save handler.

The user remains responsible for reviewing the composed message before speech output. Speech availability and voice processing vary by browser and operating system. The `SpeechPreferences` state is passed into the communication component; the selected rate and pitch are applied to each `SpeechSynthesisUtterance`.

## Local note persistence

The dashboard stores notes under the browser storage key:

```text
mindscribe_notes_v1
```

The persistence boundary is:

- `EnhancedDashboard.tsx` requests note reads and writes through `browserNoteStorage.js`.
- `browserNoteStorage.js` accepts a storage accessor, catches unavailable-storage and quota failures, and keeps browser API access outside the pure parsing helpers.
- `noteStorage.js` provides pure parsing and serialization helpers; it does not access browser APIs.
- `parseStoredNotes` rejects malformed JSON, non-array values, malformed records, and invalid dates.
- `SavedNotes.tsx` provides edit and delete interactions; the dashboard updates the note collection and persists the result.

This storage is **not encrypted, synchronised, or protected by an application account**. It is accessible to scripts and people with access to the same browser profile. Browser storage may be cleared by the user or browser. Do not store secrets, medical records, biometric information, or emergency-critical instructions here.

## Image preview flow

The image-preview component:

- accepts files whose declared MIME type begins with `image/`;
- rejects files larger than 5 MB and invalid size metadata;
- delegates metadata and size checks to the pure `imageValidation.js` helper;
- creates a temporary object URL for local preview;
- revokes the object URL when the preview is cleared or the component is cleaned up.

The validation helper improves consistency and testability, but browser-supplied MIME metadata is not a security guarantee. This feature is a local preview convenience, not a server-side file-upload validator.

It does not decode EEG data, classify emotions, infer thoughts, upload images, or perform medical analysis. The legacy component filename is not evidence of EEG-processing functionality.

## Speech preference persistence

- `SettingsPanel.tsx` exposes only implemented browser speech controls: rate and pitch.
- `speechPreferences.js` normalizes values to the supported application range and falls back to defaults for malformed data.
- `EnhancedDashboard.tsx` loads and persists preferences through a guarded storage accessor.
- Speech preferences use a separate `localStorage` key from saved messages. They are local to the browser profile and are not encrypted or synchronised.

## External services and dependencies

The communication, note, and image-preview flows described above do not require a hosted AI inference service or remote database. Browser speech synthesis may rely on browser/operating-system voice services. The dependency manifest contains packages retained from earlier iterations; a dependency being installed does not establish that the application currently uses its associated service or capability.

Before adding a networked integration, document its purpose, data sent, destination, retention, authentication, and user consent requirements. Do not connect real EEG, biometric, or medical data without a separate privacy and safety review.

## Verification

The Node built-in test suite currently validates three utility modules.

**Note-storage tests** cover:

- empty and missing storage;
- malformed JSON and non-array JSON;
- malformed note records and invalid timestamps;
- valid note serialization and parsing;
- Unicode and multiline message preservation.

**Browser-storage tests** cover:

- successful note reads and parsing through a storage adapter;
- blocked storage access and read failures;
- successful serialization and writes;
- blocked storage access and write/quota failures.

**Speech-preference tests** cover:

- default values for missing, invalid, or non-numeric settings;
- clamping rate and pitch to the configured bounds;
- valid preference reads and writes;
- malformed JSON and unavailable storage.

**Image-validation tests** cover:

- valid image MIME metadata;
- the exact 5 MB size boundary;
- non-image MIME types;
- missing or malformed metadata;
- oversized, negative, and non-finite sizes.

GitHub Actions runs `npm ci`, `npm test`, TypeScript validation, and the production build. CodeQL is configured for JavaScript/TypeScript. These checks improve regression and static-analysis coverage but do not replace component interaction tests, browser testing, assistive-technology testing, penetration testing, or clinical validation.

## Known limitations and next engineering work

- Component-level interaction and accessibility tests are not yet present.
- Keyboard and screen-reader usability has not been validated with assistive-technology users.
- There is no account-based sync, encrypted storage, or server-side data model.
- There is no EEG acquisition, signal-processing pipeline, trained neural decoder, or validated inference evaluation.
- The prototype is not a medical device and must not be represented as one.

Future work should begin with user research and accessibility validation. Any later biometric or EEG feature requires explicit consent, data minimisation, documented datasets, reproducible evaluation, security review, and careful separation from the current communication-only feature set.

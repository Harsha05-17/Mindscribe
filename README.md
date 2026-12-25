# Mindscribe

Mindscribe is an early-stage assistive-communication project exploring ways to make communication more accessible for people with speech impairments.

> **Project status:** The current public repository is a React + TypeScript + Vite frontend scaffold. It does not currently implement a validated EEG acquisition, signal-processing, or thought-to-text pipeline. The project description below records the intended direction, not completed functionality.

## Project direction

The longer-term concept is to explore an accessible interface for translating intentionally captured user input into text that can support communication. Earlier project exploration included EEG-related concepts; any future EEG integration will require suitable hardware, consent-based data collection, signal-quality checks, and careful evaluation.

## Current technology

- React 18
- TypeScript
- Vite
- Tailwind CSS
- TensorFlow.js dependency is present in the package manifest; its use in a functioning inference pipeline is not yet documented.

## Getting started

### Prerequisites

- Node.js (LTS recommended)
- npm

### Install and run

```bash
git clone https://github.com/Harsha05-17/Mindscribe.git
cd Mindscribe
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

### Available scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Run TypeScript compilation and create a production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

## Repository structure

```text
src/
  components/   UI components
  lib/          Shared utilities
  stories/      UI/story examples
  types/        TypeScript types
  App.tsx       Application root
  main.tsx      Frontend entry point
```

## Development principles

- Do not present simulated input as real EEG data.
- Do not claim clinical accuracy or medical effectiveness without appropriate validation.
- Do not commit personal, biometric, EEG, or other sensitive user data.
- Keep secrets in environment variables and out of version control.
- Document new features, limitations, and reproducible test steps.

## Roadmap

- [ ] Audit and document the existing UI flows.
- [ ] Define an explicit input/data contract before connecting any hardware.
- [ ] Add consent, privacy, and data-retention requirements.
- [ ] Build a clearly labelled synthetic-data demonstration.
- [ ] Add automated checks and tests for implemented behaviour.
- [ ] Evaluate any future model with documented datasets and metrics.

## Contributions

Focused issues and pull requests are welcome. Please describe the problem, the proposed change, and how it was tested. Do not submit sensitive personal or biometric data.

## License

No open-source license has been added yet. Until a license is selected by the project rights holders, standard copyright applies and reuse is not automatically permitted.

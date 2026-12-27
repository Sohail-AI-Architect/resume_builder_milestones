# Resume builder milestones

Build an editable resume in your browser and print it as a PDF.

[![CI](https://github.com/Sohail-AI-Architect/resume_builder_milestones/actions/workflows/ci.yml/badge.svg)](https://github.com/Sohail-AI-Architect/resume_builder_milestones/actions/workflows/ci.yml) [![MIT](https://img.shields.io/badge/license-MIT-166534)](LICENSE) ![TypeScript](https://img.shields.io/badge/TypeScript-155e75?style=flat-square) ![Node.js](https://img.shields.io/badge/Node.js-374151?style=flat-square)

[Check runs](https://github.com/Sohail-AI-Architect/resume_builder_milestones/actions) · [Report an issue](https://github.com/Sohail-AI-Architect/resume_builder_milestones/issues)

## How it works

Milestone 5 creates text nodes for the preview and stores the form locally. A URL with the original page path and encoded username reopens the saved fields in the same browser.

## Run locally

Use Node.js 24 and npm.

~~~sh
git clone https://github.com/Sohail-AI-Architect/resume_builder_milestones.git
cd resume_builder_milestones
npm ci
npm run build
# Open milestone5/index.html in your browser
~~~

The link is a local bookmark. The resume stays in browser storage. Use a PDF to share across devices. No environment keys are needed.

## Verify changes

~~~sh
npm run lint
npm run build
npm test
~~~

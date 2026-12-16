# Contributing to HealDroid

Thank you for your interest in contributing to **HealDroid**, an Android APK Static Application Security Testing (SAST) platform.

> **Maintainer Policy:** Only the repository owner (`@tarunagnihotri534`) merges pull requests. External contributors participate by opening issues and submitting pull requests from forks.

---

## Table of Contents

- [Workflow: Fork, Branch, PR](#workflow-fork-branch-pr)
- [Development Setup](#development-setup)
- [Build, Test, and Lint Commands](#build-test-and-lint-commands)
- [Branch Naming & Commit Conventions](#branch-naming--commit-conventions)
- [Adding New Detectors, Rules & Test Fixtures](#adding-new-detectors-rules--test-fixtures)
- [Pull Request Expectations](#pull-request-expectations)
- [Automated Code Review (CodeRabbit)](#automated-code-review-coderabbit)

---

## Workflow: Fork, Branch, PR

1. **Fork** the repository to your GitHub account.
2. **Clone** your fork locally and add the upstream remote:
   ```bash
   git clone https://github.com/<your-username>/HealDroid.git
   cd HealDroid
   git remote add upstream https://github.com/tarunagnihotri534/HealDroid.git
   ```
3. **Create a feature branch** from an up-to-date `main` branch (never commit directly to `main`).
4. **Make focused changes**, add tests, and verify all checks pass locally.
5. **Push** your branch to your fork and open a **Pull Request** against `tarunagnihotri534/HealDroid:main`.
6. Respond to CI checks, CodeRabbit review comments, and maintainer feedback.

---

## Development Setup

### Prerequisites
- **Node.js** 18.x or higher and `npm`
- **Python** 3.11+ and `pip`
- **Java** JRE/JDK 11+ (required for JADX decompilation)

### 1. Frontend & Next.js App Router API
```bash
npm install
npm run dev
```
The dashboard and Next.js API routes run at `http://localhost:3000`.

### 2. Portable JADX Decompiler
Required for full decompilation tests in the Python backend:
- **Linux / macOS:**
  ```bash
  chmod +x setup_jadx.sh
  ./setup_jadx.sh
  ```
- **Windows (PowerShell):**
  ```powershell
  .\setup_jadx.ps1
  ```

### 3. Python FastAPI Backend
```bash
pip install -r backend/requirements.txt
python -m uvicorn backend.app.main:app --host 0.0.0.0 --port 8000 --reload
```

---

## Build, Test, and Lint Commands

Run these before opening a PR:

### Frontend / Next.js
```bash
npm run lint
npm run build
```

### Python Backend Tests
- **Linux / macOS:**
  ```bash
  PYTHONPATH=. pytest backend/tests/ -v
  ```
- **Windows (PowerShell):**
  ```powershell
  $env:PYTHONPATH="." ; pytest backend/tests/ -v
  ```

---

## Branch Naming & Commit Conventions

### Branch Names
Use short, descriptive, lowercase branch names with a type prefix:
- `feat/<short-description>` — new feature or UI capability
- `detector/<rule-id-or-topic>` — new security detector or rule improvement
- `fix/<short-description>` — bug fix
- `docs/<short-description>` — documentation updates
- `chore/<short-description>` — tooling, CI, or dependency maintenance

### Commit Messages
Follow [Conventional Commits](https://www.conventionalcommits.org/):
- `feat: add detection for insecure PendingIntent flags`
- `fix: handle missing targetSdkVersion in manifest parser`
- `test: add edge-case tests for SQL injection rule`
- `docs: update detector authoring instructions`
- `chore: pin GitHub Actions to commit SHAs`

---

## Adding New Detectors, Rules & Test Fixtures

HealDroid evaluates rules across both the Python backend (`backend/app/rules/`) and the TypeScript analyzer (`src/lib/analyzer/`):

1. **Rule Definitions:**
   - Python declarative rules: `backend/app/rules/rules.json` (evaluated by `backend/app/rules/code_rules.py` and `backend/app/rules/rule_runner.py`).
   - Manifest rules: `backend/app/rules/manifest_rules.py`.
   - TypeScript analyzer rules: `src/lib/analyzer/rules.json` and `src/lib/analyzer/rules-engine.ts`.
   - Keep rule IDs, severities, OWASP Mobile Top 10 categories, and remediation snippets consistent when adding rules that apply to both engines.

2. **Required Detector Metadata & Documentation:**
   - Map every new detector to its **CWE** identifier, **OWASP MASVS / Mobile Top 10** category, and severity (`critical`, `high`, `medium`, `low`).
   - Provide actionable, copy-paste **remediation** guidance.
   - Document known **false-positive scenarios** and edge cases in your PR description (or in code comments where non-obvious).

3. **Tests & Fixtures:**
   - Add unit tests in `backend/tests/test_rules.py` (or `test_manifest.py` / `test_hard_edge_cases.py`) covering:
     - **True positive** (vulnerable pattern is detected)
     - **True negative** (safe/compliant pattern is not flagged)
     - **Edge cases** (obfuscated casing, comments, partial matches)
   - **Do NOT commit real-world third-party APKs, proprietary binaries, or malware samples.** Use synthetic source snippets, minimal XML/Java test strings, or `generate_test_apk.py` for test fixtures.

---

## Pull Request Expectations

- **Keep PRs focused and small:** One logical change or detector per PR makes review fast and safe.
- **Include tests:** Bug fixes should include a regression test; new detectors must include positive, negative, and edge-case tests.
- **No secrets or binaries:** Never commit `.env` files, keystores, API keys, or unapproved APK binaries.
- **Complete the PR template:** Fill out all sections and checklist items in `.github/PULL_REQUEST_TEMPLATE.md`.

---

## Automated Code Review (CodeRabbit)

HealDroid uses **CodeRabbit** to automatically review pull requests (including PRs from forks).
- CodeRabbit acts as an **advisory helper** to catch bugs, security issues, missing tests, and style inconsistencies.
- Please address or reply to CodeRabbit's review comments before requesting re-review.
- **Final approval and merge decisions rest solely with the maintainer (`@tarunagnihotri534`).**

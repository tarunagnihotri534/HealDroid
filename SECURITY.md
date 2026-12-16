# Security Policy

HealDroid is a static security analysis tool that processes untrusted Android APK binaries. We take the security of HealDroid and its users seriously.

## Supported Versions

Security fixes are applied to the latest state of the `main` branch.

| Version / Branch | Supported |
| :--- | :---: |
| `main` (latest) | ✅ |
| Older commits / forks | ❌ |

## Reporting a Vulnerability

**Do NOT open a public GitHub issue, pull request, or discussion for security vulnerabilities.**

Please report vulnerabilities privately using **GitHub Private Vulnerability Reporting**:

1. Navigate to the [HealDroid Security Advisories page](https://github.com/tarunagnihotri534/HealDroid/security/advisories/new).
2. Provide a clear description of the vulnerability, affected component(s) (e.g., JADX subprocess wrapper, ZIP/APK ingestion, manifest parser, Next.js API routes), and steps to reproduce.
3. Do **not** attach or upload live malware samples or exploit payloads to public repositories or issues.

## Response Expectations

- **Acknowledgment:** Within **48 hours** of receiving your report.
- **Initial Triage & Assessment:** Within **7 days**, including confirmation of severity and reproduction status.
- **Fix & Disclosure:** We will coordinate remediation and publish a security advisory once a patch is available on `main`.

## Scope Highlights

We especially welcome reports involving:
- Command injection or argument injection in JADX or external tool invocation
- Path traversal / Zip Slip / Zip Bomb bypasses in APK extraction
- Arbitrary file read/write or SSRF in the Next.js or FastAPI endpoints
- Denial of service in manifest parsing or regex rule evaluation (ReDoS)

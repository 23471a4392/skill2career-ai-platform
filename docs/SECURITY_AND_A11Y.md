# Security, Privacy & Accessibility Controls

## 1. Application Security Hardening

- **Prototype Pollution Guard (`src/utils/security.ts`)**: `safeJsonParse` rejects keys `__proto__`, `constructor`, and `prototype` using `Object.prototype.hasOwnProperty.call` across storage hydration (`StorageService`, `OnboardingPage`, `CertificationsPage`, `LocalTelemetry`).
- **XSS Sanitization & Escaping**: User-editable profile strings pass through `sanitizeTextInput`, and printable HTML dossier exports (`ReportExportService.generateHtmlReport`) escape entities via `escapeHtml`.
- **Tabnabbing Prevention (`scripts/lint-check.mjs`)**: Automated static AST/regex gate fails the build on any `target="_blank"` link missing `rel="noopener noreferrer"`.
- **Container & HTTP Headers (`nginx.conf`)**: Sets `Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.

## 2. WCAG 2.1 Accessibility Standards

- **Skip Navigation & Landmarks (`src/App.tsx`)**: Skip-to-main-content link targeting `#main-content` with semantic `<header>`, `<main>`, and `<footer>` landmarks.
- **Form Association (`Input.tsx`, `Select.tsx`, Auth forms)**: Collision-free React `useId()` IDs linking `label[for]`, `aria-invalid`, and `role="alert"` error regions via `aria-describedby`.
- **Modal Focus Trap & Hotkeys (`Modal.tsx`, `Navbar.tsx`, `KeyboardShortcutsModal.tsx`)**: Focus cycling (`Tab` / `Shift+Tab`), focus restoration on close, `Escape` dismissal, `Ctrl+K` Global Search, and `?` Shortcuts dialog.
- **Reduced Motion**: `prefers-reduced-motion: reduce` support configured in `src/styles/index.css`.

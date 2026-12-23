# Rustium Security Policy

How **Rustium** keeps its source code, Android builds, and user data safe.

## Scope

Rustium is an experimental Rust-powered port of Minecraft Java Edition, bringing the block-building experience to Android.

Security for this repository covers:
- The Rust engine and Android client source code (`crates/`, `packaging/android/`).
- Automated Android builds and artifact generation in GitHub Actions (`.github/workflows/android-dev.yml`).
- Public APK integrity and signing practices.
- Safe handling of user-provided credentials, sessions, and local storage on Android devices.

## Build & Release Integrity

- **Source-only repository**: No proprietary game assets, Mojang binaries, signing keystores, tokens, or private configuration files are committed to Git.
- **Reproducible CI builds**: APKs are built from source via GitHub Actions (`ubuntu-24.04` runners) for `arm64-v8a`, `armeabi-v7a`, `x86`, and `x86_64`.
- **Signing credentials**: Release signing keys and passwords are stored exclusively in GitHub Actions Secrets (`ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`) and are never hardcoded in the repository. Debug builds fall back to standard Gradle debug signing when release secrets are absent.
- **Public payload auditing**: `tools/check_public_tree.py` and `tools/check_android_release.py` validate that tracked files and generated APKs do not accidentally include private assets, debuggable flags on release builds, or known credential patterns.
- **Least-privilege permissions**: Rustium requests only the Android permissions required for gameplay, audio, vibration, and storage access, and runs with `android:usesCleartextTraffic="false"`.

## Contributor Guidelines

- Do not post account/session files, API tokens, signing keys, or full app data directories in issues or pull requests.
- Keep build artifacts and prepared game inputs inside `.local/` (gitignored).
- Pull requests from external forks wait for maintainer review before CI workflows run.

## Reporting a Vulnerability

If you discover a security issue in Rustium:

1. **Do not** open a public issue.
2. Use GitHub's private vulnerability reporting on the repository (**Security → Report a vulnerability**).
3. Include a clear description, affected component or ABI, and steps to reproduce.

We will acknowledge and investigate reports privately and coordinate a fix before public disclosure.

---

*Note: Rustium is inspired by the upstream Horizon PC implementation. Upstream license notices are retained in [LICENSE](../LICENSE) and [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md).*

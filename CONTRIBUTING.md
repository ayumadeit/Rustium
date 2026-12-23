# Contributing to Rustium

Thank you for helping improve **Rustium** — an experimental Rust-powered port of Minecraft Java Edition, bringing the block-building experience to Android.

> **Java roots. Rust core. Mobile freedom.**

This repository contains the Rust engine, the Android launcher and packaging, build scripts, tests, and documentation.

For Android-specific guidelines and testing details, also read [CONTRIBUTING_ANDROID.md](CONTRIBUTING_ANDROID.md).

## Getting Started

1. Fork the repository and create a descriptive feature or fix branch from `main`.
2. Keep pull requests focused and small.
3. Follow existing code formatting (`cargo fmt`) and avoid committing build outputs, `.local/` data, signing keys, or proprietary assets.

## Building & Testing

See [BUILD.md](BUILD.md) for Android-Studio-free command-line build instructions (Rust toolchain, Android SDK/NDK, JDK, and Python).

Run the checks relevant to your change before opening a pull request:

```sh
python3 -m unittest discover -s tests -p "test_android*.py"
python3 tools/check_public_tree.py
```

For Rust changes:

```sh
cargo fmt --check
cargo check
```

For Android builds across supported ABIs (`arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`):

```sh
python3 tools/android_build.py --abi arm64-v8a --public --profile release
```

## Code & Licensing Rules

- Rustium is licensed under the **[MIT License](LICENSE)**.
- Only contribute original code or code under a compatible permissive license (MIT, BSD-2/3-Clause, Apache-2.0, ISC, zlib, 0BSD, Unlicense, CC0-1.0).
- Retain existing copyright notices, license headers, and entries in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
- Never commit proprietary Minecraft assets, JARs, credentials, or signing keystores.

## Reporting Bugs & Opening Pull Requests

- Report bugs at [GitHub Issues](https://github.com/ayumadeit/Rustium/issues).
- For Android rendering or performance issues, include device model/chipset, Android version, renderer (Vulkan or GLES), resolution scale, render distance, and APK version.
- Never post account/session files, tokens, or signing keys in issues or PRs.

---

*Note: Rustium is inspired by the upstream Horizon PC implementation.*

# Building Rustium for Android (No Android Studio Required)

An experimental Rust-powered port of Minecraft Java Edition, bringing the block-building experience to Android.

> **Java roots. Rust core. Mobile freedom.**

## Prerequisites

- **Rust Toolchain**: Pinned in `rust-toolchain.toml` (install via `rustup`)
- **Android Targets**:
  ```sh
  rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android
  ```
- **Android SDK Command-Line Tools**: Platform 35, Build-Tools `35.0.0`
- **Android NDK**: `28.2.13676358`
- **Java Development Kit (JDK)**: JDK 17 or 21+
- **Python**: 3.10+
- **Gradle**: 8.14 (or use the system `gradle` binary)

## Command-Line Build

1. Prepare engine inputs:
   ```sh
   python3 tools/android_prepare.py
   ```
2. Build APKs for any supported ABI:
   ```sh
   python3 tools/android_build.py --abi arm64-v8a --public --profile release
   python3 tools/android_build.py --abi armeabi-v7a --public --profile release
   python3 tools/android_build.py --abi x86 --public --profile release
   python3 tools/android_build.py --abi x86_64 --public --profile release
   ```

APKs are output to `.local/android/apk/<abi>/horizon-android-public.apk`.

## GitHub Actions (Automated)

1. Open **Actions** → **Rustium Android Build**.
2. Click **Run workflow** (`workflow_dispatch`).
3. Select `abi` (`all`, `arm64-v8a`, `armeabi-v7a`, `x86`, or `x86_64`).
4. Download the generated `rustium-android-<abi>.apk` artifacts.

For release signing, configure `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, and `ANDROID_KEY_ALIAS` in repository Secrets. Debug builds fall back to Gradle debug signing if secrets are not set.

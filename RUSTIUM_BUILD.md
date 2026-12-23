# Rustium Android build and customization notes

## What this source tree is

Rustium is an Android-focused project inspired by [horizon-rust/horizon: Minecraft 26.3 rewritten in Rust.](https://github.com/horizon-rust/horizon) for **PC**, and **Minecraft Java source code** ([WangTingZheng/mcp940](https://github.com/WangTingZheng/mcp940)) was used for this build. The underlying project is a native Rust/wgpu Android client targeting Minecraft: Java Edition 26.3. It is not a general-purpose launcher for arbitrary Java Edition versions or Java mod loaders. Keep the MIT license and `THIRD_PARTY_NOTICES.md` intact.

## Rustium branding changes

- Android application label: `Rustium`
- Default stable application ID: `com.rustium.android`
- Launcher icon: `packaging/android/res/drawable-nodpi/launcher_icon.png`
- Launcher Settings > About contains clickable GitHub and LinkedIn buttons:
  - https://github.com/ayumadeit
  - https://www.linkedin.com/in/ayush-linked

## Build for Android device and emulator architectures

The project has build support for these Android ABIs:

| ABI | Typical target |
| --- | --- |
| `arm64-v8a` | Modern ARM64 phones/tablets |
| `armeabi-v7a` | Older 32-bit ARM devices |
| `x86` | Older 32-bit Android emulators |
| `x86_64` | 64-bit Android emulators |

Not every ABI has identical feature support. In particular, native mod runtime
support and GPU compatibility can differ; consult `docs/android.md`.

### GitHub Actions (recommended; no Android Studio)

1. Push this source tree to your GitHub repository, on the `android` branch.
2. Open **Actions** and choose **Rustium Android dev APKs**.
3. Choose **Run workflow**.
4. Keep **all_abis** enabled to build all four ABIs, or disable it for ARM64 only.
5. Download each `rustium-dev-...` artifact from the completed workflow run.

A push-triggered build is ARM64 by default. A manually dispatched workflow with
`all_abis` enabled builds ARM64, ARMv7, x86 and x86_64 in parallel. These are
development APKs and may install as a separate `.dev` app.

### Local command line

Install the pinned Rust toolchain, Android SDK platform 35, Android NDK
28.2.13676358, build-tools 35.0.0, JDK and Python. See `docs/android.md` for
the full prerequisites. Then run:

```powershell
rustup target add aarch64-linux-android armv7-linux-androideabi i686-linux-android x86_64-linux-android
python tools/android_prepare.py
python tools/android_build.py --abi arm64-v8a --public
python tools/android_build.py --abi armeabi-v7a --public
python tools/android_build.py --abi x86 --public
python tools/android_build.py --abi x86_64 --public
```

Run one build at a time. APKs are placed in `.local/android/apk/<abi>/`.
Do not commit `.local`, prepared game data, APKs, signing keys, or account data.

## Developer links

The GitHub and LinkedIn buttons are in the launcher's **Settings > About**
section. They use the operating system's URL handler and require a network
connection/browser to open.

## Maintainer notes for Antigravity

- Preserve all upstream source attribution and license files.
- Keep the launcher links and Android label when refactoring.
- Keep the `android-dev.yml` ABI matrix in sync with supported Rust targets.
- Run `python3 -m unittest discover -s tests -p 'test_android*.py'` and
  `python3 tools/check_public_tree.py` after changes.
- Validate APK installation and rendering on physical devices; an ABI build
  succeeding does not prove compatibility with every GPU/driver.

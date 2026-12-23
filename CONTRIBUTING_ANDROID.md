# Contributing to Rustium

An experimental Rust-powered port of Minecraft Java Edition, bringing the block-building experience to Android.

> **Java roots. Rust core. Mobile freedom.**

Start with small, focused changes and keep the MIT license and third-party notices intact. Read [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md) for the engine's general rules.

## What to Contribute

Useful contributions include touch input, Android lifecycle/save recovery, accessibility, native hardware controllers, resource import/export, and profiling on real phones.

For rendering or performance reports, include:
- Phone model & chipset
- Android version
- Graphics backend / renderer (Vulkan or GLES)
- Resolution scale and render distance
- APK / source version

Emulator FPS does not establish real-device performance.

## Reporting Bugs & Opening Pull Requests

[Report an Android bug](https://github.com/ayumadeit/Rustium/issues/new?template=android-bug.yml) or open a focused pull request against `main`.

Reproduction steps and a short video often help more than a large log dump. Never post account/session files, tokens, private server details, signing keys, or complete app data.

## Local Build & Checks

See [BUILD.md](BUILD.md) for Android-Studio-free SDK/NDK setup instructions. Game inputs must be prepared from your own Minecraft installation and stay in `.local/`. Build products and generated game data must never enter Git.

```sh
python tools/android_build.py --abi arm64-v8a --clippy
python tools/android_build.py --abi arm64-v8a
python -m unittest discover -s tests -p "test_android*.py"
python tools/check_public_tree.py
```

## Where Things Live

- **Touch preferences & HUD editor**: `crates/horizon-client/src/touch*`
- **Standard options widgets**: `crates/horizon-client/src/options_ui.rs`
- **Android entry point & launcher**: `crates/horizon-client/src/android_main.rs`, `crates/horizon-client/src/android/`, and `packaging/android/`
- **Game bindings**: `crates/horizon-client/src/game/pad.rs` and `crates/horizon-client/src/game/android_input.rs`

Add focused regression tests for input and state changes.

## Release & Public Builds

`--release-candidate` produces a non-debuggable local APK, remaps personal build paths, and checks known credential patterns and packaged data paths. This checks privacy, not permission to redistribute bundled Minecraft resources.

Use `--public` for distribution: it filters the generated table bundle, downloads original world data/textures from Mojang on the phone, and disables automatic agent control. See [publication notes](docs/android-publication.md).

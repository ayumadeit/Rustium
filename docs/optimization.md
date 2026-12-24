# Android Optimization Guide

Practical tuning notes for getting steadier frame rates and lower heat during sustained Rustium sessions on Android.

## Recommended Baseline
- **OS:** Android 12 or newer (minimum Android 9.0 Pie)
- **Processor:** 64-bit ARM (`arm64-v8a`), Snapdragon 6-series or equivalent
- **RAM:** 6 GB or more (minimum 3 GB system RAM)
- **Graphics:** Vulkan-compatible GPU (OpenGL ES 3.0 required minimum)
- **Storage:** At least 2.5 GB free space for APK, assets, and world data

## Quick Tuning Steps
1. **Lower render distance first** — Reducing chunk distance cuts both CPU chunk meshing and GPU overdraw simultaneously, giving the largest FPS and thermal improvement.
2. **Watch the telemetry overlay** — Compare **CPU time** vs. **GPU time** (ms per frame). Whichever number is higher is usually your current bottleneck.
3. **Match your graphics backend** — Try **Vulkan 1.0** on newer GPUs to reduce driver CPU overhead; switch back to **OpenGL ES 3.0** if you see visual glitches or driver instability.
4. **Disable heavy shaders on low-end devices** — Near the 3 GB RAM floor, stick to vanilla rendering or lightweight resource packs to avoid memory pressure and stutter.
5. **Close background apps** — Freeing system RAM reduces background kills and bursty CPU scheduling during long sessions.

## Sustained Sessions & Thermals
Mobile SoCs throttle after sustained load. If frame rate dips after 15–20 minutes:
- Lower render distance by 2–4 chunks.
- Reduce screen brightness slightly and avoid charging while playing heavy worlds.
- Record device behavior in [`docs/device-test-log.md`](device-test-log.md) so the community can track SoC-specific performance.

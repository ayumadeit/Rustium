# Graphics & Driver Support Reference

Rustium supports multiple Android CPU ABIs and two graphics rendering paths depending on device hardware and drivers.

## Supported CPU ABIs
| ABI | Typical Devices | Status |
| :--- | :--- | :--- |
| `arm64-v8a` | Modern 64-bit Android phones and tablets | Recommended |
| `armeabi-v7a` | Older 32-bit ARM phones and tablets | Supported |
| `x86` | 32-bit Intel Android devices and emulators | Supported |
| `x86_64` | 64-bit Intel/AMD Chromebooks and emulators | Supported |

Tip: Check your device's ABI using **CPU-Z** or by searching your phone model's processor specs before picking an APK.

## Graphics Backends
| Backend | Requirement | Notes |
| :--- | :--- | :--- |
| **OpenGL ES 3.0** | Required minimum | Broadest compatibility across older and mid-range Android GPUs. |
| **Vulkan 1.0** | Optional | Lower CPU driver overhead on GPUs with mature Vulkan drivers. |

## Reporting Driver Issues
If you experience black screens, corrupted textures, or crashes tied to a specific GPU/driver:
1. Switch between Vulkan 1.0 and OpenGL ES 3.0 to check whether the issue is backend-specific.
2. Open a bug report via GitHub Issues (or the [feedback form](https://forms.gle/3GmRaMZU6wW4mR147)) including your device model, Android version, GPU/SoC, ABI, and active backend/shaders.

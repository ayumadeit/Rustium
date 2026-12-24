export type GalleryPlatform = 'all' | 'java' | 'android';

export type PageRoute =
  | 'home'
  | 'gallery'
  | 'technology'
  | 'mobs'
  | 'docs'
  | 'about'
  | 'download';

export interface NavItem {
  id: PageRoute;
  label: string;
}

export interface GameplayScreenshot {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  platform: Exclude<GalleryPlatform, 'all'>;
  platformLabel: string;
  aspectClass: string;
  layoutRole: 'featured' | 'secondary' | 'wide';
}

export interface FeatureItem {
  id: string;
  index: string;
  title: string;
  description: string;
  detail: string;
  icon: 'rust' | 'java' | 'android' | 'open';
}

export interface ArchitectureStage {
  id: string;
  step: string;
  label: string;
  title: string;
  summary: string;
  details: string[];
}

export interface TargetArchitecture {
  id: string;
  code: string;
  name: string;
  status: 'Supported';
  notes: string;
}

export interface ReleaseConfig {
  available: boolean;
  version: string | null;
  apkUrl: string | null;
  releaseDate: string | null;
  notesUrl: string | null;
  verifiedArchitectures: string[];
}

export const SITE_CONFIG = {
  name: 'RUSTIUM',
  description:
    'A Rust-powered port of Minecraft Java Edition, bringing the block-building experience to Android.',
  tagline: 'Java roots. Rust core. Mobile freedom.',
  eyebrow: 'Minecraft Java Edition · Powered by Rust · Android',
  links: {
    github: 'https://github.com/ayumadeit/Rustium',
    linkedin: 'https://www.linkedin.com/in/ayush-linked',
    horizonSite: 'https://playhorizon.dev/',
    horizonRepo: 'https://github.com/horizon-rust/horizon',
    feedbackForm: 'https://forms.gle/3GmRaMZU6wW4mR147',
  },
  assets: {
    wordmarkLogo: '/assets/aistudio/RUSTIUM_Cracked_Magma_Logo_ac696824.png',
    squareLogo: '/assets/aistudio/RUSTIUM_Rusty_Pixel_Stone_Logo_991031dc.png',
    heroSunset: '/assets/aistudio/rustium_mockup.png',
    moonlitGarden: '/assets/aistudio/download__18__02cfabdc.jpg',
  },
  // APKs are fetched dynamically from GitHub Releases via /api/releases and /api/download on Vercel.
  // Direct v1.0.0 URLs act as a fallback when running locally without Vercel serverless functions.
  release: {
    available: true,
    version: 'v1.0.0',
    apkUrl: 'https://github.com/ayumadeit/Rustium/releases/download/v1.0.0/rustium-android-arm64-v8a.apk',
    releaseDate: null,
    notesUrl: 'https://github.com/ayumadeit/Rustium/releases/latest',
    verifiedArchitectures: ['ARM64', 'ARMv7', 'x86', 'x86_64'],
  } as ReleaseConfig,
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'technology', label: 'Technology' },
    { id: 'mobs', label: 'Mobs' },
    { id: 'docs', label: 'Docs' },
    { id: 'about', label: 'About' },
  ] as NavItem[],
  screenshots: [
    {
      id: 'rustium-1',
      src: '/assets/aistudio/rustium1.jpg',
      alt: 'Fox in the forest in Rustium on Android',
      title: 'Fox in the forest',
      caption:
        'A fox in a spruce forest with touch controls.',
      platform: 'android',
      platformLabel: 'Android',
      aspectClass: 'aspect-[2560/1182]',
      layoutRole: 'featured',
    },
    {
      id: 'rustium-2',
      src: '/assets/aistudio/rustium2.jpg',
      alt: 'Lakeside trees in Rustium on Android',
      title: 'Lakeside trees',
      caption:
        'Spruce trees by the water with a directional pad.',
      platform: 'android',
      platformLabel: 'Android',
      aspectClass: 'aspect-[2560/1182]',
      layoutRole: 'secondary',
    },
    {
      id: 'rustium-3',
      src: '/assets/aistudio/rustium3.jpg',
      alt: 'Desert, third person in Rustium on Android',
      title: 'Desert, third person',
      caption:
        'A desert cliff with the performance graph at 67 fps.',
      platform: 'android',
      platformLabel: 'Android',
      aspectClass: 'aspect-[2560/1182]',
      layoutRole: 'secondary',
    },
    {
      id: 'rustium-4',
      src: '/assets/aistudio/rustium4.jpg',
      alt: 'Snowy plains in Rustium on Android',
      title: 'Snowy plains',
      caption:
        'Snow, spruce and open sky at 69 fps.',
      platform: 'android',
      platformLabel: 'Android',
      aspectClass: 'aspect-[2560/1182]',
      layoutRole: 'wide',
    },
    {
      id: 'rustium-5',
      src: '/assets/aistudio/rustium5.jpg',
      alt: 'Hypixel Arcade lobby in Rustium on Android',
      title: 'Hypixel Arcade lobby',
      caption:
        'Multiplayer on Hypixel at 99 fps.',
      platform: 'android',
      platformLabel: 'Android',
      aspectClass: 'aspect-[2560/1182]',
      layoutRole: 'secondary',
    },
    {
      id: 'rustium-6',
      src: '/assets/aistudio/rustium6.jpg',
      alt: 'Desert overlook in Rustium on Android',
      title: 'Desert overlook',
      caption:
        'A wide desert view at 86 fps.',
      platform: 'android',
      platformLabel: 'Android',
      aspectClass: 'aspect-[2560/1182]',
      layoutRole: 'secondary',
    },
  
  ] as GameplayScreenshot[],
  features: [
    {
      id: 'rust-foundation',
      index: '01',
      title: 'Rust-powered foundation',
      description:
        'A Rust-based implementation inspired by the Horizon Minecraft Java Edition PC project.',
      detail: 'Native systems architecture',
      icon: 'rust',
    },
    {
      id: 'java-roots',
      index: '02',
      title: 'Java Edition roots',
      description:
        'Focused on bringing the familiar Minecraft Java Edition experience to Android.',
      detail: 'Familiar block-building direction',
      icon: 'java',
    },
    {
      id: 'android-first',
      index: '03',
      title: 'Android-first direction',
      description:
        'Adapting the original implementation for mobile devices, screens and touch-based interaction.',
      detail: 'Designed for handheld screens',
      icon: 'android',
    },
    {
      id: 'open-dev',
      index: '04',
      title: 'Open development',
      description:
        'Built with an emphasis on open-source development, transparency and community contributions.',
      detail: 'Public progress & source',
      icon: 'open',
    },
  ] as FeatureItem[],
  architectureStages: [
    {
      id: 'java-edition',
      step: '01',
      label: 'Foundation',
      title: 'Minecraft Java Edition',
      summary:
        'The gameplay foundations, block mechanics, and world identity that define the classic experience.',
      details: ['World & block concepts', 'Familiar survival flow', 'Established game identity'],
    },
    {
      id: 'rust-core',
      step: '02',
      label: 'Core Language',
      title: 'Rust',
      summary:
        'The systems and implementation technology behind the project, drawing from Horizon’s native direction.',
      details: ['Memory-safe systems code', 'Modular architecture', 'Independent of the JVM'],
    },
    {
      id: 'android-target',
      step: '03',
      label: 'Target Platform',
      title: 'Android',
      summary:
        'Adapting the implementation for mobile hardware, varied aspect ratios, and touch-first play.',
      details: [
        'Touch, HID keyboard/mouse & gamepad input',
        'In-launcher mods, shaders & resource packs',
        'ARM & x86 builds · OpenGL ES 3.0 / Vulkan 1.0',
      ],
    },
  ] as ArchitectureStage[],
  architectures: [
    {
      id: 'arm64',
      code: 'ARM64',
      name: 'arm64-v8a',
      status: 'Supported',
      notes: 'For modern 64-bit Android smartphones and tablets.',
    },
    {
      id: 'armv7',
      code: 'ARMv7',
      name: 'armeabi-v7a',
      status: 'Supported',
      notes: 'For older 32-bit ARM phones and tablets.',
    },
    {
      id: 'x86',
      code: 'x86',
      name: 'x86 (32-bit)',
      status: 'Supported',
      notes: 'For older Intel-based Android devices and emulators.',
    },
    {
      id: 'x86_64',
      code: 'x86_64',
      name: 'x86_64 (64-bit)',
      status: 'Supported',
      notes: 'For Android emulators and Chromebooks.',
    },
  ] as TargetArchitecture[],
} as const;

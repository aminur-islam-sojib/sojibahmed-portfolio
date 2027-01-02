import type { CaseStudy } from "./types";

export const voiceTyperCaseStudy: CaseStudy = {
  slug: "voice-typer",
  index: "05",
  title: "Voice Typer: 100% offline English & বাংলা voice typing for Linux",
  shortTitle: "Voice Typer",
  seoTitle: "Voice Typer — Offline Bangla & English Dictation",
  seoDescription:
    "Case study for Voice Typer, a 100% offline Linux voice typing app for English and Bangla with 13× faster inference and a 3.25 MiB .deb installer.",
  subtitle:
    "A 3.25 MiB universal dictation desktop app built with Tauri v2, Rust, React, TypeScript, and Telegram's open-source TinyASR engine — zero GPU, zero cloud API.",
  accent: "#5B4AE6",
  accentSoft: "#EFEFFF",
  showcaseBg: "#0A0B18",
  category: "Desktop · Rust",
  platform: "Linux (Tauri v2)",
  year: "2026",
  dateLabel: "2026",
  status: "Live · Open source",
  role: "Solo Builder · First Linux Desktop App",
  environmentLabel: "Platform",
  environmentValue: "Debian GNU/Linux 13 (trixie) · GNOME / Wayland",
  stack: [
    "Tauri v2",
    "Rust",
    "React",
    "TypeScript",
    "TinyASR",
    "TinyLID",
    "Silero VAD",
    "cpal",
    "wl-clipboard",
    "ydotool",
  ],
  links: {
    live: {
      label: "Visit website",
      href: "https://voice-typer.sojibahmed.xyz/",
    },
    source: {
      label: "Source code",
      href: "https://github.com/aminur-islam-sojib/voice-typer",
    },
  },
  coverImage: "/images/voice-typer/cover.webp",
  heroBadge: {
    value: "13× faster",
    label: "23.5 s → 1.79 s CPU decode",
  },
  summary:
    "Press F9 in any Linux text box, speak English or বাংলা naturally, press F9 or Enter, and clean Unicode text pastes directly at the cursor — all locally on CPU with a 3.25 MiB .deb installer.",
  problem: {
    heading: "Fast bilingual dictation on Linux",
    headingMuted: "shouldn't require a cloud API or a GPU.",
    paragraphs: [
      "Writing daily in both English and বাংলা across VS Code, Chrome, Telegram, and terminal tabs exposed an annoying gap on Linux desktops: most dictation tools either require a paid cloud API, struggle badly with Bengali accuracy, or demand heavy GPU-backed Whisper setups.",
      "When Telegram open-sourced TinyASR under Apache 2.0 — featuring a zero-dependency Rust inference engine and ~30–38 MB INT4-quantized Zipformer packs — I built Voice Typer so the entire capture, detection, decoding, and paste pipeline runs natively on local CPU.",
    ],
    inspiration:
      "Press F9 anywhere, speak naturally in English or বাংলা, and watch clean Unicode text land right at the cursor.",
  },
  goals: [
    {
      metric: "3.25 MiB",
      title: "Tiny standalone installer",
      description:
        "Ships without bundled 1 GB+ language packs; users download only the quantized models they need inside the app.",
    },
    {
      metric: "13× faster",
      title: "Natural CPU latency",
      description:
        "Multi-threaded single-pass decoding drops a 26.6–29.2 s clip from 23,512 ms down to 1,793 ms on the same CPU.",
    },
    {
      metric: "100% local",
      title: "Zero cloud dependency",
      description:
        "All audio capture, TinyLID language detection, TinyASR decoding, and history stay on your machine under ~/.local/share/voice-typer/models/.",
    },
  ],
  versions: {
    kicker: "01 · Performance optimization",
    heading: "Same CPU hardware,",
    headingMuted: "13× faster decoding.",
    intro:
      "Early end-to-end tests transcribed accurately, yet decoding a 29.2 s clip took 23,512 ms — far too slow for everyday dictation. Enabling up to 4 CPU threads and switching the final pass to single-pass tinyasr::Transcription transformed responsiveness.",
    first: {
      tag: "Baseline",
      title: "Streaming pass (single thread)",
      size: "23,512 ms",
      stack: "29.2 s clip · TinyLID 155 ms",
      body: "Accurate output, but waiting over 23 seconds after stopping a recording broke dictation flow across editors and terminals.",
    },
    rebuild: {
      tag: "Optimized",
      title: "Single-pass 4-thread decode",
      size: "1,793 ms",
      stack: "26.6 s clip · 456 ms on 8.1 s clip (beam=2, 4 hotwords)",
      body: "set_threads(4) with beam=1 (or beam=2–4 when hotwords are set) makes both long and short dictations feel near-instant on CPU.",
    },
  },
  architecture: {
    kicker: "02 · Architecture",
    heading: "Rust owns the pipeline;",
    headingMuted: "React renders two thin surfaces.",
    intro:
      "No background Python server and no warm GPU process. The Tauri v2 Rust backend orchestrates every latency-sensitive stage while React drives only the floating wave pill and settings window.",
    nodes: [
      {
        step: "01",
        title: "Global Triggers",
        stack: "GNOME · /dev/input",
        detail:
          "F9 / F10 global shortcuts plus a read-only /dev/input/event* Enter watcher armed only while recording.",
      },
      {
        step: "02",
        title: "Audio Capture",
        stack: "cpal · PipeWire",
        detail:
          "Captures F32/I16 audio, resamples to mono 16 kHz, and pushes lock-free AtomicU32 RMS levels to the pill.",
      },
      {
        step: "03",
        title: "Local Inference",
        stack: "TinyASR · TinyLID · VAD",
        detail:
          "Runs 4-thread Zipformer decoding (en-ru-uk / bn), ~152–158 ms Auto EN/BN detection, Silero VAD, and hotwords.",
      },
      {
        step: "04",
        title: "Wayland Paste",
        stack: "wl-copy · ydotool",
        detail:
          "Saves the current clipboard, copies UTF-8 output via wl-copy, triggers Ctrl+V with ydotool, and restores.",
      },
    ],
  },
  themeCompare: {
    lightLabel: "Google Colors pill",
    darkLabel: "Aurora Glow pill",
    lightImage: "/images/voice-typer/hero-google.webp",
    darkImage: "/images/voice-typer/hero-aurora.webp",
    caption:
      "Interactive preview on voice-typer.sojibahmed.xyz showing selectable pill wave themes — Google Colors, Minimal White, and Aurora Glow — with live EN/BN badge.",
  },
  galleryLayout: "desktop",
  galleryHeading: {
    kicker: "03 · Inside the app",
    heading: "Floating pill &",
    headingMuted: "Aurora Obsidian Settings UI.",
    intro:
      "Every screen from real daily usage on Debian 13 GNOME — floating cleanly over VS Code and Terminal, backed by a zero-image pure-CSS cosmic dark settings window.",
  },
  screens: [
    {
      id: "pill-vscode-preview",
      label: "Overlay · Live Preview",
      title: "Floating Wave Pill with live preview in VS Code",
      caption:
        "Always-on-top transparent overlay showing live partial words (~550 ms interval), RMS-reactive 5-bar waveform, and color-coded EN badge.",
      image: "/images/voice-typer/pill-vscode-preview.webp",
      highlight: "~550 ms preview",
      span: "wide",
    },
    {
      id: "pill-terminal",
      label: "Overlay · Terminal",
      title: "Listening directly inside Linux Terminal",
      caption:
        "Press F9 inside any terminal, browser field, or IDE. The pill launches under XWayland (GDK_BACKEND=x11) for reliable monitor-relative placement.",
      image: "/images/voice-typer/pill-terminal.webp",
    },
    {
      id: "settings-appearance",
      label: "Settings · Appearance",
      title: "Pill & Appearance",
      caption:
        "Choose from 6 monitor-relative screen positions and 3 wave presets (Google Colors, Minimal White, Aurora Glow) with a live Test Pill trigger.",
      image: "/images/voice-typer/settings-appearance.webp",
    },
    {
      id: "settings-audio",
      label: "Settings · Health",
      title: "Audio & System Health",
      caption:
        "PipeWire-filtered microphone selector paired with live green readiness dots for both ASR packs, Silero VAD, TinyLID, wl-clipboard, and ydotool.",
      image: "/images/voice-typer/settings-audio.webp",
    },
    {
      id: "settings-language",
      label: "Settings · Language",
      title: "Language & Custom Words",
      caption:
        "Pick default EN, BN, or Auto mode (switchable live via F10) and save custom hotwords to models/hotwords.txt for names, brands, and dev terms.",
      image: "/images/voice-typer/settings-language.webp",
    },
    {
      id: "settings-shortcuts",
      label: "Settings · Shortcuts",
      title: "Shortcuts & Behavior",
      caption:
        "One-click copyable GNOME shortcut commands for F9 toggle and F10 language switch, plus toggles for live preview, Enter finish, and clipboard restore.",
      image: "/images/voice-typer/settings-shortcuts.webp",
    },
  ],
  deepDives: {
    kicker: "04 · Engineering hurdles",
    heading: "Six real Wayland & Rust bugs",
    headingMuted: "solved on Debian 13 GNOME.",
    items: [
      {
        tag: "GNOME Focus",
        title: "Read-only /dev/input Enter watcher",
        body: "GNOME focus-stealing protection ignored win.set_focus(), blocking Enter on the floating pill. A read-only /dev/input/event* watcher armed only during recording fixed it with zero EVIOCGRAB risk.",
      },
      {
        tag: "Wayland Placement",
        title: "Reliable 6-spot floating pill",
        body: "GNOME Wayland ignored programmatic set_position() on floating windows. Launching the overlay under XWayland (GDK_BACKEND=x11) restored exact monitor-relative 6-spot placement.",
      },
      {
        tag: "First Launch",
        title: "Lazy model downloads without panics",
        body: "Wrapping models in Arc<Mutex<Option<...>>> lets the 3.25 MiB model-less .deb launch cleanly on fresh PCs, download only needed packs, and hot-reload them straight into RAM.",
      },
    ],
  },
  decisions: [
    {
      decision: "Sparse checkout of TinyASR src & include only",
      why: "Avoided 1 GB+ of bundled language packs in the repository and kept the .deb release at 3.25 MiB.",
    },
    {
      decision: "Async stop_recording + spawn_blocking + opt-level=3",
      why: "Prevented synchronous thread join() from freezing the Tauri window during decoding.",
    },
    {
      decision: "pactl list sources (skipping .monitor) + filtered cpal",
      why: "Replaced noisy ALSA virtual aliases (surround*, dmix, null) with clean real microphones.",
    },
    {
      decision: "Pure-CSS Aurora Obsidian Glass UI",
      why: "Zero external background images, dark WebKitGTK dropdown styling, and crisp edge-to-edge native framing.",
    },
  ],
  dataSafety: {
    kicker: "05 · Footprint & Privacy",
    heading: "Small binary, modular packs,",
    headingMuted: "zero data leaves your PC.",
    headline: "Every audio frame and transcript stays 100% local on CPU.",
    body: "Install the 3.25 MiB .deb once, then download only the quantized packs you need from inside the app — en-ru-uk.tzf.gz (33.4 MB), bn.tzf.gz (35.8 MB), tinylid.bin.gz (3.88 MB), and silero_vad.onnx.gz (1.94 MB).",
    points: [
      "Voice.Typer_0.1.0_amd64.deb standalone installer: 3.25 MiB",
      "English INT4 Zipformer pack (en-ru-uk.tzf.gz): 33.4 MB",
      "Bengali INT4 Zipformer pack (bn.tzf.gz): 35.8 MB",
      "TinyLID 78-language pack (3.88 MB) + Silero VAD (1.94 MB)",
    ],
  },
  features: [
    "Universal F9 start/stop dictation and F10 mid-recording EN ↔ বাংলা switching",
    "Floating wave pill with 3 themes, 6 positions, and optional ~550 ms live preview",
    "4-thread single-pass TinyASR decoding with 152–158 ms TinyLID auto-detection",
    "Persistent custom hotwords (hotwords.txt) for names, brands, and technical terms",
    "Clipboard save/restore around wl-copy + ydotool Ctrl+V pasting on Wayland",
    "System tray close-to-background and live System Health readiness checks",
  ],
  result: {
    kicker: "06 · Result",
    heading: "My first Linux desktop app,",
    headingMuted: "shipped fast and open source.",
    body: "Voice Typer v0.1.0 turns Telegram's open-source TinyASR engine into a practical daily dictation tool — cutting long-clip CPU decode from 23,512 ms to 1,793 ms (13× faster), decoding 8.1 s clips in 456 ms, and packaging everything into a clean 3.25 MiB .deb.",
  },
  stats: [
    { value: "3.25 MiB", label: ".deb installer", note: "Lazy model download" },
    { value: "13×", label: "Faster decode", note: "23.5 s → 1.79 s" },
    { value: "456 ms", label: "Short-clip decode", note: "8.1 s, beam=2, 4 words" },
    { value: "~155 ms", label: "TinyLID detect", note: "Auto EN / BN mode" },
  ],
  learned:
    "Shipping a native Linux desktop app taught me that OS integration — Wayland focus rules, PipeWire mic enumeration, and non-blocking Rust commands — matters just as much as raw model speed.",
  nextSlug: "daybook",
  cta: {
    heading: "Want to try it or build something similar?",
    subtext:
      "Download the v0.1.0 .deb from the landing page, explore the Rust + Tauri v2 source, or reach out if you need fast local-first software built.",
    primaryLabel: "Get in touch",
  },
};

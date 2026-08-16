import { GuideMeta } from "@/types";

export interface Guide extends GuideMeta {
  content: { heading: string; body: string[] }[];
}

const AUTHOR = "BuildForge Editorial Team";

export const guides: Guide[] = [
  {
    slug: "how-to-build-a-gaming-pc",
    title: "How to Build a Gaming PC: A Step-by-Step Guide",
    description: "A practical walkthrough of planning, selecting, and assembling a gaming PC for first-time builders.",
    author: AUTHOR,
    publishedDate: "2025-01-10",
    updatedDate: "2026-05-01",
    relatedTools: ["/builder", "/check-pc"],
    content: [
      { heading: "1. Set a budget and use case first", body: [
        "Before looking at any individual component, decide on a total budget and what you mainly want the PC to do: gaming, streaming, creative work, or a mix. This determines how your budget should be split between the CPU and GPU.",
        "Our PC Builder tool automates this allocation based on your budget, use case, and target resolution.",
      ]},
      { heading: "2. Choose a CPU and matching platform", body: [
        "Pick a CPU first, since it determines your motherboard socket and, in most cases, your memory type (DDR4 vs DDR5). Match cores/threads and clock speed to your workload — gaming benefits more from strong single-core performance, while rendering and video editing benefit from more cores.",
      ]},
      { heading: "3. Choose a GPU for your resolution and target FPS", body: [
        "For 1080p gaming, a mid-range GPU is often sufficient. 1440p and 4K gaming both demand progressively more GPU horsepower and VRAM. Use the FPS Estimator to check expected performance in specific games before buying.",
      ]},
      { heading: "4. Confirm compatibility before purchasing", body: [
        "Verify CPU-motherboard socket compatibility, RAM type and speed support, GPU physical clearance in your case, and PSU wattage and connector requirements. BuildForge's Compatibility Engine checks all of these automatically when you use the PC Builder.",
      ]},
      { heading: "5. Assemble and test", body: [
        "Install the CPU, cooler, and RAM onto the motherboard outside the case first, then mount the motherboard, install the PSU, GPU, and storage, and cable everything before your first boot. Enter the BIOS to confirm all components are detected before installing an operating system.",
      ]},
    ],
  },
  {
    slug: "how-much-ram-do-you-need",
    title: "How Much RAM Do You Need?",
    description: "A practical breakdown of RAM capacity recommendations by use case, from casual gaming to professional workloads.",
    author: AUTHOR,
    publishedDate: "2025-02-14",
    updatedDate: "2026-04-20",
    relatedTools: ["/builder", "/check-pc"],
    content: [
      { heading: "General guidance", body: [
        "16GB is generally considered the practical minimum for modern gaming and everyday multitasking. 32GB provides comfortable headroom for streaming while gaming, heavier multitasking, and many creative workloads.",
      ]},
      { heading: "By use case", body: [
        "Gaming only: 16GB is typically sufficient for current titles at default settings. Gaming + streaming: 32GB reduces the chance of stutter when running a browser, chat app, and stream software alongside the game.",
        "Video editing and 3D rendering: 32GB is a reasonable baseline, with 64GB benefiting larger projects, higher-resolution footage, or complex scenes.",
        "Programming and productivity: 16–32GB is usually enough unless you run many containers, virtual machines, or large local databases simultaneously.",
      ]},
      { heading: "Speed matters too", body: [
        "Beyond capacity, memory speed (MHz) affects performance, particularly on AMD platforms where memory speed influences the infinity fabric. Check your motherboard's rated maximum supported speed before buying faster kits.",
      ]},
    ],
  },
  {
    slug: "how-much-vram-do-you-need",
    title: "How Much VRAM Do You Need?",
    description: "Understand how VRAM capacity affects gaming performance at different resolutions and settings.",
    author: AUTHOR,
    publishedDate: "2025-02-20",
    updatedDate: "2026-04-20",
    relatedTools: ["/fps", "/compare"],
    content: [
      { heading: "By resolution", body: [
        "1080p gaming: 8GB is generally adequate for most current titles at high settings. 1440p gaming: 8–12GB is a reasonable range, with 12GB+ providing more headroom for texture-heavy titles and ray tracing.",
        "4K gaming: 12GB or more is recommended to avoid VRAM-related stutter in demanding, texture-rich games.",
      ]},
      { heading: "Why it matters", body: [
        "When a game's VRAM usage exceeds what the GPU has available, textures may load at reduced quality or the game may stutter as data is swapped in and out of memory, even if the GPU's core processing power would otherwise be sufficient.",
      ]},
    ],
  },
  {
    slug: "1080p-vs-1440p-vs-4k",
    title: "1080p vs 1440p vs 4K: Choosing the Right Resolution",
    description: "How resolution choice affects GPU requirements, visual fidelity, and budget.",
    author: AUTHOR,
    publishedDate: "2025-03-01",
    updatedDate: "2026-04-15",
    relatedTools: ["/fps", "/builder"],
    content: [
      { heading: "1080p", body: [
        "The most budget-friendly option. A mid-range GPU can comfortably drive high frame rates, making 1080p a strong choice for competitive gaming on high-refresh-rate monitors.",
      ]},
      { heading: "1440p", body: [
        "A middle ground offering a meaningful visual upgrade over 1080p without demanding as much GPU power as 4K. This is currently the most common target for enthusiast gaming builds.",
      ]},
      { heading: "4K", body: [
        "The most demanding option, typically requiring a high-end GPU with substantial VRAM to maintain smooth frame rates, especially with ray tracing enabled. Upscaling technologies like DLSS, FSR, and XeSS can help make 4K more attainable on mid-range hardware.",
      ]},
    ],
  },
  {
    slug: "how-to-choose-a-gpu",
    title: "How to Choose a GPU",
    description: "Key factors to weigh when selecting a graphics card for your build.",
    author: AUTHOR,
    publishedDate: "2025-03-10",
    updatedDate: "2026-04-10",
    relatedTools: ["/compare", "/builder"],
    content: [
      { heading: "Match the GPU to your resolution and refresh rate", body: [
        "There is little benefit to pairing a high-end GPU with a 1080p 60Hz monitor, and conversely, a budget GPU will bottleneck a 4K or high-refresh-rate display.",
      ]},
      { heading: "Consider VRAM, not just raw performance", body: [
        "Two GPUs with similar raw performance can behave very differently in VRAM-hungry titles if one has significantly less memory.",
      ]},
      { heading: "Check power and physical requirements", body: [
        "Confirm your PSU has sufficient wattage and the correct connectors, and that the card physically fits your case.",
      ]},
    ],
  },
  {
    slug: "how-to-choose-a-cpu",
    title: "How to Choose a CPU",
    description: "How to balance cores, clock speed, and platform when selecting a processor.",
    author: AUTHOR,
    publishedDate: "2025-03-15",
    updatedDate: "2026-04-10",
    relatedTools: ["/compare", "/builder"],
    content: [
      { heading: "Gaming vs productivity priorities", body: [
        "Gaming performance tends to favor strong per-core (single-thread) performance, while rendering, compiling, and video export benefit more from higher core counts.",
      ]},
      { heading: "Platform longevity", body: [
        "Consider whether the motherboard socket is expected to support future CPU generations, which can extend the useful life of your platform investment.",
      ]},
    ],
  },
  {
    slug: "how-much-psu-wattage-do-you-need",
    title: "How Much PSU Wattage Do You Need?",
    description: "Calculating adequate power supply wattage with safe headroom for your components.",
    author: AUTHOR,
    publishedDate: "2025-03-20",
    updatedDate: "2026-04-05",
    relatedTools: ["/builder", "/check-pc"],
    content: [
      { heading: "Start with CPU + GPU TDP", body: [
        "Add your CPU and GPU's rated TDP together, then add roughly 50-75W for motherboard, storage, fans, and RGB. This gives a baseline estimated system draw.",
      ]},
      { heading: "Add headroom", body: [
        "It's good practice to choose a PSU rated at least 25-30% above your estimated draw. This provides stability under transient power spikes and headroom for future upgrades.",
      ]},
    ],
  },
  {
    slug: "how-to-check-pc-compatibility",
    title: "How to Check PC Compatibility",
    description: "The key compatibility checks every builder should run before purchasing components.",
    author: AUTHOR,
    publishedDate: "2025-03-25",
    updatedDate: "2026-04-05",
    relatedTools: ["/builder"],
    content: [
      { heading: "The core checks", body: [
        "CPU socket must match the motherboard socket. RAM type (DDR4/DDR5) must match what the motherboard supports, and capacity/speed should be within its rated limits.",
        "The motherboard form factor must be supported by the case. The GPU length must fit within the case's clearance. The PSU must have sufficient wattage and the correct connectors for the GPU. The CPU cooler must support the CPU socket and have sufficient height clearance in the case.",
      ]},
      { heading: "Use a compatibility tool", body: [
        "BuildForge's Compatibility Engine runs all of these checks automatically whenever you build or modify a configuration in the PC Builder.",
      ]},
    ],
  },
  {
    slug: "how-to-upgrade-a-gaming-pc",
    title: "How to Upgrade a Gaming PC",
    description: "A practical approach to identifying and prioritizing PC upgrades.",
    author: AUTHOR,
    publishedDate: "2025-04-01",
    updatedDate: "2026-04-01",
    relatedTools: ["/upgrade", "/check-pc"],
    content: [
      { heading: "Identify the actual bottleneck first", body: [
        "Upgrading the wrong component wastes money. Use a bottleneck analysis to determine whether your CPU or GPU is more likely limiting your performance before deciding what to upgrade.",
      ]},
      { heading: "Prioritize by impact and value", body: [
        "The best upgrade is typically the one addressing your biggest limitation at the best price-to-performance ratio, not necessarily the most expensive option available.",
      ]},
    ],
  },
  {
    slug: "cpu-vs-gpu-what-matters-more",
    title: "CPU vs GPU: What Matters More?",
    description: "Understanding when CPU performance matters more than GPU performance, and vice versa.",
    author: AUTHOR,
    publishedDate: "2025-04-05",
    updatedDate: "2026-03-28",
    relatedTools: ["/bottleneck", "/builder"],
    content: [
      { heading: "It depends on resolution", body: [
        "At 1080p, the CPU plays a larger relative role since the GPU has less rendering work per frame. At 4K, the GPU becomes the dominant factor as rendering workload increases substantially.",
      ]},
      { heading: "It depends on the game", body: [
        "Some titles (competitive shooters, simulation-heavy games) are more CPU-bound regardless of resolution, while visually dense open-world and ray-traced titles are typically more GPU-bound.",
      ]},
    ],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);

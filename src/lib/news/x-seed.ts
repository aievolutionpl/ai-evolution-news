import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "anthropic-claude-conjectures-dec18",
    topic: "Anthropic: Claude Conjectures — 270 hipotez biologicznych, do 100 mln USD grantów",
    posts: [
      {
        handle: "DarioAmodei",
        text: "In my past career in biology, I was struck by how much more progress we could make if only we were better at spotting patterns in the vast amount of biological data that scientists have collected. AI has made this pattern-spotting far easier... Our life sciences team has been working with Claude agents to dig through DNA and other data, and they’ve uncovered tens of thousands of new ideas for scientists to explore. We’re sharing some of the most well-supported ones today as Claude Conjectures. ... We’re providing up to $100 million in grants and Claude credits to support scientists to explore these conjectures independently.",
        url: "https://x.com/DarioAmodei/status/2133656852638634030",
      },
      {
        handle: "shreyanbr",
        text: "Claude agents proposed tens of thousands of biology ideas, and Anthropic is paying labs to test them! Over two months, Anthropic's molecular biology team used thousands of Claude agents to mine public genomics data. They're sharing the best few hundred as Claude Conjectures... One is FRIDGE, a new family of RNA-guided enzymes that cut DNA... they're offering up to $100 million in grants for scientists to test them.",
        url: "https://x.com/shreyanbr/status/2133821878800154965",
      },
    ],
  },
  {
    id: "google-gemini-titanium",
    topic: "Google: Gemini Titanium — model cyberobrony tylko dla Fairwind Beacon",
    posts: [
      {
        handle: "Pasakflx",
        text: "Google发布 Gemini Titanium，主攻网络安全 → Chromium 测试中发现140个此前未知的漏洞 → 发现的已验证漏洞数量是同级竞品的5倍 → Chrome 漏洞利用测试成功率达到63.5% → 目前仅向经过审核的安全团队开放",
        url: "https://x.com/Pasakflx/status/2133823548686995962",
      },
      {
        handle: "LeMagIT",
        text: "IA offensive : Titanium passe de la détection à l'exploitation. Il enchaîne les failles, contournant les défenses. La détection seule est révolue.",
        url: "https://x.com/LeMagIT/status/2133822829267206423",
      },
    ],
  },
  {
    id: "openai-skydive-voice",
    topic: "OpenAI Skydive i głosowe sterowanie agentami",
    posts: [
      {
        handle: "kuberwastaken",
        text: "skydive is black magic, currently managing my 5 claude TUI agents by prompting them against a goal, each doing their own tasks with megaswarming",
        url: "https://x.com/kuberwastaken/status/2133823456127095221",
      },
      {
        handle: "thijsbrits",
        text: "ChatGPT Skydive is cool but in office you need to combine it with silent-speech hardware (like @tacit_ai,Subvocal, or AlterEgo). Voice control is awkward in public or open offices.",
        url: "https://x.com/thijsbrits/status/2133823189511770129",
      },
    ],
  },
  {
    id: "github-trending-agents",
    topic: "GitHub Trending: Orca, HyperFrames, Ponytail, Hermes Agent",
    posts: [
      {
        handle: "HeLi8866",
        text: "本周 GitHub 上涨星最猛的 AI 仓库，前十都在这了： 1. Orca（本周 +19,479 ☆） 一个入口统一调度 Claude Code、Grok、Codex 等编程 Agent... 9. HyperFrames（+5,454 ☆） HeyGen 开源的 AI 视频制作工具... 10. ECC",
        url: "https://x.com/HeLi8866/status/2132825960663925102",
      },
      {
        handle: "mark_s",
        text: "FYI we patched this on the hermes-agent repo within a couple hours of announcement, and 1.0.7 has now released with the fix.",
        url: "https://x.com/mark_s/status/2133823042316828886",
      },
    ],
  },
  {
    id: "btc-44800-dec18",
    topic: "BTC ~44 800 USD, Fear & Greed ~8 (ekstremalny strach)",
    posts: [
      {
        handle: "SwapHunt",
        text: "$BTC $44,871 (-0.5%) · $ETH $1,431 (+1.8%) ... Extreme Fear at 10 ... Total market cap is down 3.0% over 24h",
        url: "https://x.com/SwapHunt/status/2133823434161299739",
      },
      {
        handle: "TD_Weeblue",
        text: "Fear & Greed vẫn ở 8 — sợ hãi cực độ. ETF BTC Mỹ vẫn rút ròng 281,6 triệu USD trong phiên 16/12. Giá hồi mà dòng tiền lớn chưa quay lại",
        url: "https://x.com/TD_Weeblue/status/2133823587190759456",
      },
    ],
  },
  {
    id: "us-states-lawsuit-ongoing",
    topic: "Pozew czterech stanów USA przeciwko OpenAI, Anthropic, Google i innym",
    posts: [
      {
        handle: "25shubha",
        text: "four us states sued openai, anthropic, google, meta and others yesterday, asking a judge to pause high-risk model training until outside monitors verify it's safe, and to make them spend 10% of their compute on safety.",
        url: "https://x.com/25shubha/status/2133461156211703858",
      },
    ],
  },
  {
    id: "coding-agents-tools",
    topic: "Narzędzia i porównania: Claude Code, Codex, TBoat, AutoFA",
    posts: [
      {
        handle: "samsom32450",
        text: "Your AI coding agents can work as a team without handing your source code to a central AI server. TBoat brings Codex, Claude Code, OpenCode and other local agents into one shared engineering workspace. Open source. Self-hostable.",
        url: "https://x.com/samsom32450/status/2133822547703783586",
      },
      {
        handle: "Jesszzz69",
        text: "英伟达刚开源 AutoFA，调 Claude Code/Codex 自动读报错日志：先筛出钻评测漏洞样本，再挖高频报错写 Python 检测器... 比盲目改 prompt 省事",
        url: "https://x.com/Jesszzz69/status/2133822867032637636",
      },
    ],
  },
  {
    id: "agents-shared-memory",
    topic: "Agenci, pamięć, skills i orkiestracja (Orca, Hermes)",
    posts: [
      {
        handle: "zhuyu1985",
        text: "每周 GitHub 热榜看着很热闹，但真正值得放进日常工作流的，其实就看能不能解决一个具体痛点。 这份本周前十里，我最先圈出来准备抽空试的是三条线：一是 Orca 这种把 Claude Code、Codex、Grok 放到一个入口并行调度的工具；二是 Ponytail... 三是 HyperFrames",
        url: "https://x.com/zhuyu1985/status/2133819276645585189",
      },
    ],
  },
];

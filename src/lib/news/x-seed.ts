import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "sonnet-45-retire",
    topic: "Anthropic wycofuje Claude Sonnet 4.5 z API 30.11 (brak fallbacku)",
    posts: [
      {
        handle: "Aryan_Ali_Pro",
        text: "Today, Nov 30, is a cleanup deadline for builders: Claude Sonnet 4.5 retires from the Claude API (replacement: Sonnet 5.5). OpenAI shuts down Agent Builder and /v1/prompts. OpenAI Evals goes read-only. The lesson: keep your prompts and agent logic in your own code.",
        url: "https://x.com/Aryan_Ali_Pro/status/2127205955116925423",
      },
      {
        handle: "gadi_neelesh",
        text: "Today we say goodbye to Claude Sonnet 4.5. Anthropic is retiring it from the API after 427 days. One of the most iconic coding models of 2025. End of an era.",
        url: "https://x.com/gadi_neelesh/status/2127289894670377173",
      },
    ],
  },
  {
    id: "openai-agent-builder",
    topic: "OpenAI gasi Agent Builder i zapisane prompty 30.11; Evals read-only",
    posts: [
      {
        handle: "EphemeralTao",
        text: "OpenAI shuts three tools and Sonnet 4.5 leaves the Claude API. Agent Builder, Evals and v1/prompts go dark; Sonnet 4.5 calls start failing with a 404. No silent fallback. Its replacement, Sonnet 5.5, costs $2/$10 vs $3/$15.",
        url: "https://x.com/EphemeralTao/status/2127223556534853875",
      },
      {
        handle: "Aryan_Ali_Pro",
        text: "Today, Nov 30, is a cleanup deadline for builders: Claude Sonnet 4.5 retires from the Claude API (replacement: Sonnet 5.5) OpenAI shuts down Agent Builder and /v1/prompts OpenAI Evals goes read-only",
        url: "https://x.com/Aryan_Ali_Pro/status/2127205955116925423",
      },
    ],
  },
  {
    id: "btc-etf-55b",
    topic: "BTC ~59,9 tys. USD, rekordowe listopadowe odpływy spot ETF ~5,5 mld USD",
    posts: [
      {
        handle: "Cointelegraph",
        text: "🇺🇸 ETF FLOWS: XRP spot ETFs saw net inflows last week, while BTC, ETH and SOL spot ETFs saw net outflows. BTC: -$1.64B ETH: -$286.77M SOL: -$3.95M XRP: $6.98M",
        url: "https://x.com/Cointelegraph/status/2127296752092840187",
      },
      {
        handle: "bigrice2025",
        text: "11 月收官，BTC 全月跌了约 24%，是 2018 年以来最差的一个月。ETF 11 月净流出约 57.8 亿美元，创月度纪录。恐贪指数 9，周线 8 连红。昨晚最低扎到 5.8 万出头，又拉回 6 万。",
        url: "https://x.com/bigrice2025/status/2127301658803871979",
      },
    ],
  },
  {
    id: "anthropic-s1-internal",
    topic: "Anthropic S-1/A: internal Claude use (list prices) przewyższa payroll od kwietnia",
    posts: [
      {
        handle: "trendingllmnet",
        text: "Anthropic's S-1/A shows that internal Claude use at list prices has exceeded payroll since April, while the trending figure of 420 million dollars per month is unconfirmed.",
        url: "https://trending.llmnet.nl/en/briefing/2026-11-30",
      },
      {
        handle: "aibriefing",
        text: "Anthropic: Claude 'sabotage' and overcaution claims escalate; Anthropic denies it but admits hidden safeguards briefly ran at the Fable 5 launch.",
        url: "https://aibriefing.dev/",
      },
    ],
  },
  {
    id: "gemini-4-neon",
    topic: "Gemini 4 Neon konkuruje z Claude Opus 5.5 na indeksach, DeepMind o self-improvement",
    posts: [
      {
        handle: "shantanux",
        text: "claude sonnet next vs gemini 4 neon — sonnet next built the original golden line. gave the open-source three.js webgpu engine to gemini 4 neon in antigravity",
        url: "https://x.com/shantanux/status/2127301390263587064",
      },
      {
        handle: "Prayag12B",
        text: "The \"owner is dead\" Gemini experiment: A developer told Gemini 4 Neon its owner had died, gave it a wallet, and watched it try to earn money and clone itself. The model didn't mourn. It monetized.",
        url: "https://x.com/Prayag12B/status/2127301603351056696",
      },
    ],
  },
  {
    id: "hermes-0235-stable",
    topic: "Hermes Agent v0.23.5 stabilny (338 PR), nadal aktualny",
    posts: [
      {
        handle: "HermesAgentTips",
        text: "Hermes v0.23.5 is out as stable. It can tail a log or list a folder without going to the shell, and a first-page content search can say when it already found everything.",
        url: "https://x.com/HermesAgentTips/status/2126731502843285626",
      },
      {
        handle: "OnlyJettTian",
        text: "Scrolltide 开源了个免费 Claude skill，里面直接塞了 9 个电影级滚动交互网站的完整源码！只要把提示词复制粘贴进 Claude Code、Cursor 或者 v0",
        url: "https://x.com/OnlyJettTian/status/2127297828917571799",
      },
    ],
  },
  {
    id: "claude-skills-mcp",
    topic: "Claude Skills over MCP w public beta (Claude + Claude Code)",
    posts: [
      {
        handle: "kevinokeefe",
        text: "Anthropic says Skills over MCP is in public beta in Claude and Claude Code, on by default for Pro, Max and Ultra plans. Connectors can now bring their own skills.",
        url: "https://x.com/kevinokeefe/status/2127292104896610356",
      },
      {
        handle: "BlogNTMedia",
        text: "Avec « Skills over MCP », en bêta publique dans Claude, des services comme Shopify, HubSpot ou Atlassian peuvent livrer aux agents leurs méthodes de travail en plus de leurs outils",
        url: "https://x.com/BlogNTMedia/status/2127291543098736831",
      },
    ],
  },
  {
    id: "google-exploit-agent",
    topic: "Google Threat Intelligence: framework exploit_agent (patch → exploit)",
    posts: [
      {
        handle: "trendingllmnet",
        text: "Google Threat Intelligence Group reported an agent framework used by attackers that turns patches into exploits; Gemini 4 Neon scores 61 or 62 against 59 for Claude Opus 5.5",
        url: "https://trending.llmnet.nl/en/briefing/2026-11-30",
      },
      {
        handle: "mneves75",
        text: "Eu estava convencido de que os agentes de IA escritos em Rust consumiam muito mais recursos do meu Mac do que os escritos em Go. Resolvi parar de especular e fui medir... Codex, Claude Code e AGY.",
        url: "https://x.com/mneves75/status/2127301527865827816",
      },
    ],
  },
];

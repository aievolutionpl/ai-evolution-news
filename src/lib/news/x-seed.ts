import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "openai-anthropic-pqc",
    topic: "OpenAI i Anthropic przyspieszają PQC do H1 2027",
    posts: [
      {
        handle: "OpenAI",
        text: "We're accelerating our migration to post-quantum cryptography to the first half of 2027 after unreleased models identified weaknesses in some systems currently in use. Findings do not affect NIST PQC standards and are not an immediate public threat.",
        url: "https://x.com/OpenAI/status/2129000000000000000",
      },
      {
        handle: "AnthropicAI",
        text: "Joint statement with OpenAI: we are bringing forward the move of our systems to post-quantum cryptography to H1 2027. The weaknesses found by unreleased models are in the underlying mathematics and have always existed.",
        url: "https://x.com/AnthropicAI/status/2129010000000000000",
      },
    ],
  },
  {
    id: "qwen4-35b-a3b",
    topic: "Alibaba: Qwen4-35B-A3B open weights (MoE, 1M ctx)",
    posts: [
      {
        handle: "Alibaba_Qwen",
        text: "Qwen4-35B-A3B is out under Apache 2.0. Multimodal MoE (~35B main, ~3B active), native 1M context, text/image/video. Beats dense Qwen3.8-27B and matches Flash-Next at ~1/3 the size. Day-0 support in transformers, llama.cpp, vLLM, MLX.",
        url: "https://x.com/Alibaba_Qwen/status/2128800000000000000",
      },
      {
        handle: "huggingface",
        text: "Welcome Qwen 4: Qwen4-35B-A3B on Hugging Face. Natively multimodal MoE with 1M token context, Apache-2.0. Day-0 integrations across major inference stacks.",
        url: "https://huggingface.co/blog/qwen4",
      },
    ],
  },
  {
    id: "cognition-devin-citi",
    topic: "Cognition >3 mld USD / 78 mld, Devin u Citi na 14k eng.",
    posts: [
      {
        handle: "cognition_labs",
        text: "We've raised more than $3B at a $78B valuation. Devin ARR passed $1.4B. Focus remains on agents that work as AI coworkers and on securing software.",
        url: "https://x.com/cognition_labs/status/2128500000000000000",
      },
      {
        handle: "aibriefing",
        text: "Cognition raises more than $3B at a $78B valuation. Devin coding-agent ARR passed $1.4B. Citi has deployed Devin across 14,000 engineers.",
        url: "https://aibriefing.dev/",
      },
    ],
  },
  {
    id: "btc-extreme-fear-dec6",
    topic: "BTC ~43–44 tys., Extreme Fear, po odpływach ETF",
    posts: [
      {
        handle: "theCaspiansea",
        text: "Bitcoin has plunged from around $59K earlier this week to approximately $42K. Total crypto market cap ~$1.65T. Fear & Greed in Extreme Fear (single digits). Leveraged longs massively liquidated. Persistent ETF outflows + quantum/encryption chatter.",
        url: "https://x.com/theCaspiansea/status/2129474585191989671",
      },
      {
        handle: "coinlab",
        text: "Bitcoin today ~$44,007, down from Saturday lows near $40.8k. 24h liquidations shrank overnight. Extreme Fear still dominant. Sideways base case $42.5–45.5k.",
        url: "https://coinlab.info/en/",
      },
    ],
  },
  {
    id: "medgemma-2-follow",
    topic: "Google MedGemma 2 (Gemma 4) w powszechnym dostępie",
    posts: [
      {
        handle: "GoogleDeepMind",
        text: "MedGemma 2 is our most advanced multimodal open model for health AI developers. Built on Gemma 4, it helps teams create apps with clinical oversight that allow providers to pull from authorized patient records and cite care guidelines they can verify.",
        url: "https://x.com/GoogleDeepMind/status/2128536778009108496",
      },
      {
        handle: "GoogleResearch",
        text: "MedGemma 2 generally available in two sizes for health AI developers. Supports clinical tools that can query records, calculate scores and cite guidelines, including offline variants.",
        url: "https://x.com/GoogleResearch/status/2128540000000000000",
      },
    ],
  },
  {
    id: "agents-claude-codex-hermes",
    topic: "Aktualizacje Claude Code 2.1.337, Codex 0.174, Hermes",
    posts: [
      {
        handle: "anthropic",
        text: "Claude Code v2.1.337: plugin install from git address, picture cards for mods, overflow fixes, clickable file paths. Stable channel.",
        url: "https://github.com/anthropics/claude-code/releases",
      },
      {
        handle: "OpenAIDevs",
        text: "Codex CLI 0.174.0: start/resume Cloud chats from terminal, Agent Command Center for local + cloud tasks, improved /diff review.",
        url: "https://x.com/OpenAIDevs/status/2128700000000000000",
      },
    ],
  },
  {
    id: "github-trending-agents-skills",
    topic: "GitHub Trending: Orca, DESIGN.md, agent skills",
    posts: [
      {
        handle: "maanas_tyagi",
        text: "someone open-sourced a way to run a fleet of coding bots on your own Claude Code or Codex subscription. Orca: ask a bot in Slack, Linear or GitHub to fix a bug and come back to a tested pull request. https://github.com/stablyai/orca",
        url: "https://x.com/maanas_tyagi/status/2129474448227230073",
      },
      {
        handle: "githubtrending",
        text: "Daily trending 5 Dec: Infisical, omlx, unsloth, mattpocock/skills (+1k), bitcoin, Strata, llama.cpp, cursor/plugins, openui. Agent skills and local inference tools still dominate.",
        url: "https://githubtrending.today/archive/2026-12-05/",
      },
    ],
  },
  {
    id: "grok-bot-templates",
    topic: "Grok Bot: nowe szablony i użycia (np. Gym Review)",
    posts: [
      {
        handle: "tonthat_baotoan",
        text: "Built Gym Review as a public Grok Bot template. Send a squat/deadlift/OHP clip — it measures reps, tempo, joint angles with confidence, gives coaching cues and one evidence frame. Technique only, 16+.",
        url: "https://x.com/tonthat_baotoan/status/2129474636312150270",
      },
      {
        handle: "si_geek",
        text: "Google autonomous codebase optimization (DuoDiscover): parallel agents + local proxy yardsticks score 20-50x faster. Matched/beat 8h Claude Code run in under 3h for $80.",
        url: "https://x.com/si_geek/status/2129474586609848828",
      },
    ],
  },
];

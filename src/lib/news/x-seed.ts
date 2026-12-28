import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "openai-bsd-proof-dec28",
    topic: "OpenAI: nieprzejrzany dowód pełnej hipotezy Bircha i Swinnertona-Dyera (~2500 stron na GitHubie)",
    posts: [
      {
        handle: "theindependentai",
        text: "OpenAI posts a claimed proof of the full Birch and Swinnerton-Dyer conjecture. Eight manuscripts dated 25 December added to openai/math with Lean 4 statements. Unreviewed preprints from an unnamed internal model. Clay still lists the problem as open.",
        url: "https://theindependentai.com/news/2026-12-28",
      },
    ],
  },
  {
    id: "gemini-crypto-safeguards-dec28",
    topic: "Google DeepMind: zabezpieczenia kryptograficzne na Gemini Carbon i Neon",
    posts: [
      {
        handle: "coreaiinnovations",
        text: "Google DeepMind said on 27 December it has started rolling out safeguards on its latest Gemini models, Carbon and Neon, to block requests to break widely used cryptographic schemes or weaken the assumptions they rely on.",
        url: "https://coreaiinnovations.com/",
      },
    ],
  },
  {
    id: "anthropic-device-check-dec28",
    topic: "Anthropic wyłączyło ukryty test urządzenia Umber Finch w Claude Desktop (anty-farm/reseller)",
    posts: [
      {
        handle: "addyosmani",
        text: "This was a test on some Claude Desktop accounts to help us catch account farms and people who resell access to Claude, which is against our policy. It didn’t read your chats and we’ve turned off the test. We’ll share more about how it works if we decide to make this part of our abuse prevention.",
        url: "https://x.com/addyosmani/status/2137276318526148657",
      },
    ],
  },
  {
    id: "claude-opus-math-restrictions-dec28",
    topic: "Claude Opus 5.6 odmawia części matematyki ze względu na zabezpieczenia kryptograficzne",
    posts: [
      {
        handle: "LFGAction",
        text: "The new Claude is refusing to do math. For mathematicians. AnthropicAI released Opus 5.6 with conservative safeguards because advanced math can also help break encryption. MIT's Ryan Williams tried well over 20 of his old chats and says nothing related to his work gets through.",
        url: "https://x.com/LFGAction/status/2136031632767561914",
      },
    ],
  },
  {
    id: "btc-extreme-fear-dec28",
    topic: "BTC ~48 400 USD, Fear & Greed ~13 (Extreme Fear), trudność wydobycia w dół",
    posts: [
      {
        handle: "bitcoinbagger",
        text: "Bitcoin is trading at $48,377, down 1.77% over 24 hours and up 6.0% over seven days. The Crypto Fear & Greed Index reads 13 (extreme fear). Bitcoin accounts for 54.0% of the total crypto market value.",
        url: "https://bitcoinbagger.com/bitcoin-daily-wrap/",
      },
    ],
  },
  {
    id: "github-orca-agents-dec28",
    topic: "GitHub Trending: Orca (stablyai) — flota botów z własną subskrypcją Claude Code / Codex / Grok",
    posts: [
      {
        handle: "tengzh78",
        text: "都有 Codex、Claude、Antigravity 这些原厂工具了，还要多装一个 Orca 吗？ Orca 本身不自带模型，是靠调用你电脑上装好的各家工具干活。不被单一厂商锁死。",
        url: "https://x.com/tengzh78/status/2137447148992303120",
      },
      {
        handle: "stablyai",
        text: "Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, mobile and remote runtime.",
        url: "https://github.com/stablyai/orca",
      },
    ],
  },
  {
    id: "hermes-openclaw-daily-dec28",
    topic: "Codzienna orkiestracja: Hermes Agent, OpenClaw, Claude Code, Codex i lokalne modele",
    posts: [
      {
        handle: "d4m1n",
        text: "There's just so much you can produce in all of these different systems. I have Hermes, grok bot, Claude code, codex, grok build cloud just from the top of my head. Very difficult to stay in charge of all this output.",
        url: "https://x.com/d4m1n/status/2137447024886735042",
      },
    ],
  },
  {
    id: "nvidia-frontier-models-dec28",
    topic: "Jensen Huang: NVIDIA stanie się firmą modeli frontier z open-weight",
    posts: [
      {
        handle: "ai_info",
        text: "Nvidia will become a frontier AI model company, CEO Jensen Huang said on the No Priors podcast. The company plans to build open models close to the leading general-purpose systems.",
        url: "https://ai.info/daily/2026-12-28",
      },
    ],
  },
];

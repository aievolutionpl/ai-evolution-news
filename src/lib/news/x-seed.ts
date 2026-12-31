import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "nsa-crypto-ai-dec31",
    topic: "NSA/CISA/NIST: P-256, Ed25519 i inne krzywe narażone na odkrycia laboratoriów AI",
    posts: [
      {
        handle: "apjone",
        text: "Daily Briefing — 31 Dec: NSA/CISA name 4 crypto algorithms to migrate NOW (P-256 deadline March); 26yr glibc root exploit; Gemini source code stolen; 5 Blue Cross entities hit",
        url: "https://x.com/apjone/status/2138533385509200044",
      },
    ],
  },
  {
    id: "gemini-code-theft-dec31",
    topic: "Google: skradziony kod modeli Gemini 4 Hydrogen i Carbon z środowiska testowego",
    posts: [
      {
        handle: "thenamanraj",
        text: "GOOGLE CONFIRMS HACKERS STOLE CODE FROM TWO OF ITS GEMINI 4 AI MODELS. On December 24 and 25, 2026, an attacker gained unauthorized access to a standalone cloud testing environment... copies of code were obtained from versions of: Gemini 4 Hydrogen, Gemini 4 Carbon.",
        url: "https://x.com/thenamanraj/status/2138534370378125629",
      },
      {
        handle: "NHKWORLD_News",
        text: "Google says the code of two Gemini artificial intelligence models has been stolen in a cyberattack.",
        url: "https://x.com/NHKWORLD_News/status/2138533454384107767",
      },
    ],
  },
  {
    id: "spacex-claude-grok-dec31",
    topic: "NYT: SpaceX używało Claude do trenowania Grok; Musk kwestionuje skalę",
    posts: [
      {
        handle: "25shubha",
        text: "nyt: spacex engineers secretly trained grok on anthropic's claude for over a year. anthropic caught it and cut access. musk says he cut them off first over \"tainted data\". spacex fell 3%.",
        url: "https://x.com/25shubha/status/2138534662016524404",
      },
      {
        handle: "KrakowiakK",
        text: "SpaceX reportedly cut staff access to Claude after they used it to train Grok; Musk: 0.0001% Claude tokens",
        url: "https://x.com/KrakowiakK/status/2138534257442066674",
      },
    ],
  },
  {
    id: "minicpm-o-5-5-dec31",
    topic: "OpenBMB: open-weight MiniCPM-o 5.5 (Apache-2.0) do full-duplex audio/video + tools",
    posts: [
      {
        handle: "web22617924",
        text: "映像を見て音声を聞きながら話して、ツールまで呼べるMiniCPM-o 5.5がApache 2.0でダウンロードできるようになって、軽くした量子化版も出てるらしいんだけど、日本語で話せるのかは公式の説明を見ても分からないみたい https://github.com/OpenBMB/MiniCPM-o",
        url: "https://x.com/web22617924/status/2138533362214310228",
      },
    ],
  },
  {
    id: "btc-extreme-fear-dec31",
    topic: "BTC ~48 600 USD, najgorszy rok od 2022, Fear & Greed ekstremalny",
    posts: [
      {
        handle: "bitcoinmagazine",
        text: "Bitcoin Price Holds Near $48,600 and Heads for Worst Year Since 2022 as Fed Minutes Loom. Bitcoin opened 2026 at $87,497.95... 44.5% lower for 2026.",
        url: "https://bitcoinmagazine.com/markets/bitcoin-price-holds-near-48600",
      },
    ],
  },
  {
    id: "github-orca-agents-dec31",
    topic: "GitHub Trending: Orca (stablyai) — flota botów na własnych subskrypcjach Claude Code / Codex / Grok",
    posts: [
      {
        handle: "stablyai",
        text: "Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available on desktop, mobile and remote runtime.",
        url: "https://github.com/stablyai/orca",
      },
    ],
  },
  {
    id: "claude-code-device-id-dec31",
    topic: "Claude Code wysyła stałe device_id na każdym zapytaniu API (fingerprinting)",
    posts: [
      {
        handle: "getreadyforagents",
        text: "Security researcher Pawel Miech found that Claude Code 2.1.358 transmits an identical 64-character device_id on every API request, stored locally in .claude.json and transmitted regardless of API key or hardware changes.",
        url: "https://www.getreadyforagents.com/news/",
      },
    ],
  },
  {
    id: "hermes-openclaw-agents-dec31",
    topic: "Hermes Agent, OpenClaw i lokalne runnerzy Claude Code / Codex",
    posts: [
      {
        handle: "NousResearch",
        text: "Hermes Agent: The agent that grows with you. Still climbing on GitHub Trending.",
        url: "https://github.com/NousResearch/hermes-agent",
      },
      {
        handle: "openclaw",
        text: "OpenClaw: The AI that really does things. Any OS. Any Platform. The lobster way.",
        url: "https://github.com/openclaw/openclaw",
      },
    ],
  },
];

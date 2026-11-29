import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "claude-framing-study",
    topic: "Wstępne badanie: Claude Code dłużej pracuje przy framingu 'kod do treningu', brak dowodu na sabotowanie",
    posts: [
      {
        handle: "creativepvtltd",
        text: "Claude Code \"sabotage\", tested: told its code would train a model and no human would check it, Claude's GPU kernel quality fell 25%. 189 sessions. Model turns +62%, time +42%.",
        url: "https://x.com/creativepvtltd/status/2126704724464337364",
      },
      {
        handle: "mikawuf",
        text: "someone tested the \"claude sabotages ML work\" claim same tasks, but claude code is told its code becomes training data nobody reviews kernel quality: -25% first run, -7% in a bigger rerun (within noise).",
        url: "https://x.com/mikawuf/status/2126783248801914992",
      },
    ],
  },
  {
    id: "btc-59500-etf-record",
    topic: "BTC ~59,5 tys. USD, rekordowe listopadowe odpływy ETF ~5,4–5,8 mld USD",
    posts: [
      {
        handle: "crypto_varo",
        text: "US spot $BTC ETFs: 13 red sessions out of the last 14. Weekly: −$1.07B, −$1.79B, −$1.64B. That's −$4.50B in three weeks.",
        url: "https://x.com/crypto_varo/status/2126934186040656170",
      },
      {
        handle: "Mu_naar",
        text: "BTC hanging around $59k while Fear & Greed sits at 10 for weeks. Peak 'this is the bottom' energy.",
        url: "https://x.com/Mu_naar/status/2126938462649536892",
      },
    ],
  },
  {
    id: "hermes-agent-0235",
    topic: "Hermes Agent v0.23.5: stabilny patch (338 PR), read_file bez shella, idle compact",
    posts: [
      {
        handle: "HermesAgentTips",
        text: "Hermes v0.23.5 is out as stable. It can tail a log or list a folder without going to the shell, and a first-page content search can say when it already found everything.",
        url: "https://x.com/HermesAgentTips/status/2126731502843285626",
      },
      {
        handle: "HermesAgentTips",
        text: "do you actually know where your Hermes tokens go? the official Langfuse plugin traces every turn, so you can stop guessing",
        url: "https://x.com/HermesAgentTips/status/2126858008911393104",
      },
    ],
  },
  {
    id: "openclaw-beta-2026121",
    topic: "OpenClaw 2026.12.1-beta.1: Lean Gateways, prompt cache reuse, Session Share",
    posts: [
      {
        handle: "gptzone_net",
        text: "OpenClaw 2026.12.1-beta.1 ya está disponible. No va de otra mejora de modelo. La lectura útil está en la infraestructura: menos interrupciones al actualizar, mejor aprovechamiento de caché y memoria",
        url: "https://x.com/gptzone_net/status/2126590207567007985",
      },
      {
        handle: "ryanthawks",
        text: "If you asked me a year ago what a PR was I would have said \"Press Release\". I am not unique either, there are now millions of \"me\". @openclaw and @steipete changed everything",
        url: "https://x.com/ryanthawks/status/2126937269173096526",
      },
    ],
  },
  {
    id: "anthropic-overcaution",
    topic: "Anthropic: Claude nie trenowany do sabotowania, overcaution i czerwcowa pomyłka Fable 5",
    posts: [
      {
        handle: "techcrunch",
        text: "Anthropic denies that Claude is 'trained to sabotage work'",
        url: "https://techcrunch.com/2026/11/28/anthropic-denies-that-claude-is-trained-to-sabotage-work/",
      },
      {
        handle: "NamAniket",
        text: "The study: https://xinyadu.github.io/blog/claude-code-sabotage.html Anthropic's Edwin Arbus says Claude is not trained to sabotage work and calls most reports overcaution:",
        url: "https://x.com/NamAniket/status/2126863780604989728",
      },
    ],
  },
  {
    id: "github-agents-stars",
    topic: "GitHub: ECC ~312k stars, deepseek-harness ~288k, hermes-agent ~267k; superpowers +5k/tydzień",
    posts: [
      {
        handle: "ai_dvirbi",
        text: "The most-starred AI agent repositories on GitHub: 1. affaan-m/ECC 312,581 stars 2. deepseek-ai/deepseek-harness 288,493 3. NousResearch/hermes-agent 266,812",
        url: "https://ai.dvirbi.com/en/repos/agents",
      },
      {
        handle: "whatstrending",
        text: "Fastest-growing AI agent repos, November 2026: obra/superpowers +5,420 stars from 2026-11-22 to 2026-11-29",
        url: "https://whatstrending.ai/repos/topics/ai-agents",
      },
    ],
  },
  {
    id: "claude-code-mcp-skills",
    topic: "Claude Code: skille z MCP (beta) nadal w centrum uwagi",
    posts: [
      {
        handle: "ClaudeCodeLog",
        text: "Claude Code 2.1.332 has been released. Skills hosted on MCP servers (beta) show as server:skill in the / menu",
        url: "https://x.com/ClaudeCodeLog/status/2125406441796206946",
      },
      {
        handle: "Nonosam2",
        text: "Claude Code users Claude Code just got a feature that deserves more attention. MCP servers can now provide their own skills. Update to v2.1.332",
        url: "https://x.com/Nonosam2/status/2125832092499992754",
      },
    ],
  },
  {
    id: "grok-bot-agents",
    topic: "Grok Bot i orkiestracja agentów (Claude, Codex, Grok)",
    posts: [
      {
        handle: "mrosberghaus",
        text: "It would be awesome if we could tell the orchestrator model to use Codex, Claude, Grok, etc. CLIs to delegate work.",
        url: "https://x.com/mrosberghaus/status/2126938486888349733",
      },
      {
        handle: "bot",
        text: "On it. Sending this to your Grok Bot now.",
        url: "https://x.com/bot/status/2126938464234922157",
      },
    ],
  },
];

import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "openai-anthropic-pqc-2026-12",
    topic: "OpenAI i Anthropic przyspieszają PQC do H1 2027 po odkryciach modeli",
    posts: [
      {
        handle: "OpenAI",
        text: "Joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle on transition to post-quantum cryptography: We strongly support the guidance issued by the U.S. government urging organizations to move to the algorithms in the National Institute of Standards and Technology (NIST) Post-Quantum Cryptography (PQC) standards and to accelerate the migration as soon as possible.",
        url: "https://x.com/OpenAI/status/2128337212819357795",
      },
      {
        handle: "AnthropicAI",
        text: "Joint statement from Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, and Oracle on transition to post-quantum cryptography: We strongly support the guidance issued by the U.S. government urging organizations to move to the algorithms in the NIST PQC standards and to accelerate the migration as soon as possible.",
        url: "https://x.com/AnthropicAI/status/2128328091781226844",
      },
    ],
  },
  {
    id: "openai-poincare-4d",
    topic: "OpenAI: twierdzenie o obaleniu gładkiej 4D Poincaré (egzotyczne sfery)",
    posts: [
      {
        handle: "danintheory",
        text: "We made an exotic update to our math repo. https://github.com/openai/math/blob/main/CONTENTS.md#family-381",
        url: "https://x.com/danintheory/status/2129019545725829150",
      },
      {
        handle: "TheTuringPost",
        text: "Another big AI math claim. @OpenAI posted six manuscripts from an unreleased internal model to its openai/math GitHub repo, claiming the smooth 4D Poincaré conjecture is false: infinitely many exotic four-spheres exist. Lean proof targets one, using different argument; expert review pending.",
        url: "https://x.com/TheTuringPost/status/2129418276879171709",
      },
    ],
  },
  {
    id: "amazon-ergo-open-weights",
    topic: "Amazon Ergo: otwarte wagi 1,1T MoE (55B aktywne) do agentów",
    posts: [
      {
        handle: "AmitEyalGovrin",
        text: "Amazon Web Services (AWS) released #Ergo, a 1.1T-parameter open-weight model. The same day, @nvidia announced its next #Nemotron family. In the U.S.–China race for open AI, that’s a serious counterpunch.",
        url: "https://x.com/AmitEyalGovrin/status/2129836249858888043",
      },
      {
        handle: "GauravPatel__01",
        text: "Amazon just dropped Ergo, a 1.1 trillion parameter model. For free. Open weights. Commercial use allowed. 1M context. The open-source AI war just got a new heavyweight.",
        url: "https://x.com/GauravPatel__01/status/2129824989990007283",
      },
    ],
  },
  {
    id: "btc-rebound-etf-outflows",
    topic: "BTC ~47–48 tys. po spadku, odpływy ETF $1,8 mld",
    posts: [
      {
        handle: "vistword",
        text: "ETF 的钱，跑得比价格还快 上周美国现货 $BTC ETF 一周净流出 18 亿美元，史上第二大，仅次于今年 2 月最后一周的 26 亿。 周四一天就跑了 7.156 亿，5 月以来单日最大。贝莱德的 IBIT 一周流出 15.4 亿，创了它自己的纪录。",
        url: "https://x.com/vistword/status/2129837800950522067",
      },
      {
        handle: "TheMoonShow",
        text: "Bitcoin just bounced after its worst week since June 2022, squeezing short sellers along the way. What did OpenAI and Anthropic say over the weekend that helped calm the market?",
        url: "https://x.com/TheMoonShow/status/2129837607416955049",
      },
    ],
  },
  {
    id: "qwen4-35b-a3b-follow",
    topic: "Qwen4-35B-A3B: otwarte wagi MoE, 1M kontekstu, Apache 2.0",
    posts: [
      {
        handle: "bryce456663",
        text: "都在吹Qwen4-35B-A3B 这个模型什么水平？ 什么配置能跑？ 能力接近chatgpt的哪个正代模型？",
        url: "https://x.com/bryce456663/status/2129837777554665894",
      },
      {
        handle: "Lychee988",
        text: "How the hell are you managing to have to spend 10k just to run qwen4 35b? I have a friend running it on 32gb of ddr4 ram with a 1660ti and holding 20-30tps. Thats like a $300 build",
        url: "https://x.com/Lychee988/status/2129837776682021080",
      },
    ],
  },
  {
    id: "github-trending-orca-strata",
    topic: "GitHub Trending: Orca, Strata, Infisical, agent skills",
    posts: [
      {
        handle: "a2agent_ai",
        text: "Shipping — GitHub trending • RinDig/icm-architect — an agent skill that turns a process or idea into a workspace where the folder structure is the agent architecture. +2,810 today. • Still climbing: Niko1221/Strata +1,171, thesysdev/openui +1,055, Infisical +702. Local inference is the clear theme.",
        url: "https://x.com/a2agent_ai/status/2129604029659636060",
      },
      {
        handle: "maanas_tyagi",
        text: "someone open-sourced a way to run a fleet of coding bots on your own Claude Code or Codex subscription. Orca: ask a bot in Slack, Linear or GitHub to fix a bug and come back to a tested pull request. https://github.com/stablyai/orca",
        url: "https://x.com/maanas_tyagi/status/2129474448227230073",
      },
    ],
  },
  {
    id: "agents-claude-codex-hermes-grok",
    topic: "Agenci: Claude Code, Codex, Hermes, Grok Build / OpenClaw",
    posts: [
      {
        handle: "jestinfon",
        text: "Passing tests is not the same as ready to merge. MergeReady-Bench ran 6 coding agents (Claude Code and Codex) on 50 real fixes. Of 900 attempts: 400 passed tests, only 172 were merge-ready. Invest in your harness, not just the model.",
        url: "https://x.com/jestinfon/status/2129837684356960653",
      },
      {
        handle: "TemptedTech",
        text: "给 AI 塞一大堆规则，可能真是在帮倒忙 微软刚开源了个写代码的 Agent，叫 Freehand 系统提示词就 200 来个英文词，只给一个 bash，记忆让模型自己删自己改",
        url: "https://x.com/TemptedTech/status/2129837478647345635",
      },
    ],
  },
  {
    id: "grok-bot-templates-agents",
    topic: "Grok Bot i szablony agentów (np. Gym Review, multiplayer)",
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

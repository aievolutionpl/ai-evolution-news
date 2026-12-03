import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "amazon-ergo-day0",
    topic: "Amazon Ergo 1,1T MoE: day-0 support SGLang/Miles, Bedrock i HF",
    posts: [
      {
        handle: "falsaif",
        text: "رسمياً أمازون أطلقت نموذجها المفتوح Amazon Ergo وهو أول نموذج ذكاء اصطناعي مفتوح الأوزان تطوّره الشركة بنفسها، ومخصص للبرمجة ووكلاء الذكاء الاصطناعي والمهام الطويلة والمعقدة. حجمه 1.1 تريليون باراميتر، بس اللي يشتغل منها مع كل توكن 55 مليار فقط .. مع نافذة سياق تصل لـ 1 مليون توكن",
        url: "https://x.com/falsaif/status/2128006637596078117",
      },
      {
        handle: "yhuzhung1",
        text: "亚马逊昨天发了开放权重模型 Ergo，偏写代码和 agent。1.1 万亿参数 MoE，每次只用 550 亿。Bedrock 上输入 1 美元/百万 token，输出 3 美元，速度超过 400 token/秒。权重在 Hugging Face 能下，最小档约 626 GB。",
        url: "https://x.com/yhuzhung1/status/2128025818844528982",
      },
    ],
  },
  {
    id: "claude-code-335",
    topic: "Claude Code 2.1.335: remote MCP connectors, auto-compact ~400K",
    posts: [
      {
        handle: "ai_hack_dx",
        text: "ハーネスの役割を3つに分けて見る整理、面白いですね。モデルが賢くなるほど外側の決めごとを減らす方向は、実際に使っていても実感があります。",
        url: "https://x.com/ai_hack_dx/status/2128388331268661493",
      },
      {
        handle: "GoKiteAI",
        text: "Anthropic put Skills over MCP into public beta in Claude and Claude Code for Pro, Max and Ultra users, with admin enablement required for Team.",
        url: "https://x.com/GoKiteAI/status/2127956527617364135",
      },
    ],
  },
  {
    id: "gemini-4-live",
    topic: "Gemini 4 Live i Live Translate: niska latencja, 70+ języków",
    posts: [
      {
        handle: "GoogleDeepMind",
        text: "We’re releasing two new Gemini Audio models:\n\n🔵 Gemini 4 Live: Fast, natural voice conversations, plus optional thinking for complex tasks.\n\n🔵 Gemini 4 Live Translate: Quicker, more accurate spoken translation across 70+ languages.",
        url: "https://x.com/GoogleDeepMind/status/2128176059686248660",
      },
      {
        handle: "orangercat",
        text: "70 多种语言实时翻译，Gemini 4 Live Translate 这次是真把口语翻译做成随身功能了。Live 那边还能边聊边想，复杂任务不丢上下文。语音助手这条线，Google 终于不只是在追了。你们会拿它当出国翻译用吗？",
        url: "https://x.com/orangercat/status/2128388338860327246",
      },
    ],
  },
  {
    id: "btc-etf-inflow",
    topic: "BTC ETF +190 mln USD 2.12, koniec 10-dniowych odpływów",
    posts: [
      {
        handle: "cryptosatred",
        text: "ETF Flows Update (2 December 2026)\n\n• $BTC : +$190.24 Million\n• $ETH : -$8.15 Million\n• $XRP : $0\n• $SOL : $0\n• $HYPE : $0\n• $ZEC : +$9.03 Million\n\nBitcoin ETF recorded strong inflows of $190.24M on December 2. Ethereum saw outflows of $8.15M, Solana, XRP and Hyperliquid remained flat, while ZEC attracted inflows of $9.03M.",
        url: "https://x.com/cryptosatred/status/2128388313862279481",
      },
      {
        handle: "Jinox51",
        text: "3/ Context, still not a call: US spot BTC ETFs flipped to ~$190M inflows on Dec 2, ending a 10-day outflow streak. This morning's drop is a leverage flush (BTC -5.7%, SOL -7.6% on Coinbase), not a collapse.",
        url: "https://x.com/Jinox51/status/2128388360058053110",
      },
    ],
  },
  {
    id: "agents-stack",
    topic: "Claude Code, Codex, Hermes, Grok Bot — stacki agentów",
    posts: [
      {
        handle: "lamxnt",
        text: "Update:\n\nI have fully moved to Hermes Agent from @NousResearch \n\nMain model is using Codex 5.3 with OAuth through OpenAI (so I don't just burn my wallet on credits)\n\nWith the ability to call Claude through OpenRouter sub agents (so Claude can still write copy)",
        url: "https://x.com/lamxnt/status/2030390230579281958",
      },
      {
        handle: "_yroy_",
        text: "Yeah same here. Claude is now my Grok Bot's employee. 😅\nGrok Bot is now the orchestrator I use and Claude is the Coder, Codex is the challenger/reviewer of all work.\n\nAre you still using OpenClaw, Hermes?\nHave you tried Muse yet?",
        url: "https://x.com/_yroy_/status/2128109204451832141",
      },
    ],
  },
  {
    id: "github-trending-agents",
    topic: "GitHub Trending: agent tools (superpowers, Claude-BugHunter, stitch-skills)",
    posts: [
      {
        handle: "githubtrending",
        text: "GitHub trending this week: elementalsouls/Claude-BugHunter (+1.5k), obra/superpowers (+1k), google-labs-code/stitch-skills. Agent-focused tools dominate.",
        url: "https://githubtrending.today/",
      },
      {
        handle: "ai_dvirbi",
        text: "Most-starred AI agent repos: affaan-m/ECC (315k), deepseek-ai/deepseek-harness (290k), NousResearch/hermes-agent (268k).",
        url: "https://ai.dvirbi.com/en/repos/agents",
      },
    ],
  },
  {
    id: "cellgemma-deepmind",
    topic: "Google DeepMind open-source CellGemma: model predykcji odpowiedzi komórek",
    posts: [
      {
        handle: "GoogleDeepMind",
        text: "We’re open-sourcing CellGemma, a foundation model that predicts how human cells respond to candidate treatments.",
        url: "https://x.com/GoogleDeepMind",
      },
      {
        handle: "aibriefing",
        text: "Google DeepMind open-sources CellGemma under Apache 2.0 for cell response prediction.",
        url: "https://aibriefing.dev/",
      },
    ],
  },
  {
    id: "openai-dots-aws",
    topic: "OpenAI Dots globalnie, modele na Bedrock AI Factories",
    posts: [
      {
        handle: "OpenAIDevs",
        text: "The OpenAI Developers plugin for ChatGPT and Codex now has a new skill built in to migrate existing LLM apps to the OpenAI Responses API.",
        url: "https://x.com/OpenAIDevs/status/2128203645791641664",
      },
      {
        handle: "aibriefing",
        text: "OpenAI brings models to Amazon Bedrock with credits; AWS AI Factories enable on-prem inference for Claude and OpenAI models.",
        url: "https://aibriefing.dev/",
      },
    ],
  },
];

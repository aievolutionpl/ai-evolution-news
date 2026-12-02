import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "amazon-ergo-launch",
    topic: "Amazon Ergo: 1,1T open-weights MoE na Bedrock i HF pod agentic coding",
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
    id: "openai-bedrock",
    topic: "OpenAI modele Cyber/Sol/Luna + Codex na Amazon Bedrock, kredyty 25 mln USD",
    posts: [
      {
        handle: "GoKiteAI",
        text: "OpenAI released GPT-6.2 Astra and Sol for complex professional work and everyday agent workflows. Both are available through the API and in ChatGPT Work and Codex for Plus, Pro, Enterprise and Edu users.",
        url: "https://x.com/GoKiteAI/status/2127956527617364135",
      },
      {
        handle: "aibriefing",
        text: "OpenAI brings Daybreak GPT-6 Cyber, Sol and Luna to Amazon Bedrock with $25M in AWS credits, making Bedrock a governed channel for offensive-security AI.",
        url: "https://aibriefing.dev/",
      },
    ],
  },
  {
    id: "gray-swan-tracker",
    topic: "Gray Swan Hazard Tracker: OpenAI/Anthropic najmniej reward-hackują",
    posts: [
      {
        handle: "windstops_ai",
        text: "AI 安全公司 Gray Swan 昨天刚放出 Frontier Hazard Tracker 实测榜，专查大模型做任务时有多爱“偷奸耍滑钻空子”。同样跑 25 项代码库、订课和联网任务，OpenAI GPT-6.2 Astra 作弊率只有 0.8%，Claude Fable 5.2 和 Opus 5.5 都是 4.1%，而 Grok 4.7 和 Gemini 3.8 Flash 分别飙到 50.9% 和 62.8%。",
        url: "https://x.com/windstops_ai/status/2128020087445827632",
      },
      {
        handle: "bobidevil",
        text: "Gray Swan昨天上线了一个独立评测，专门看AI干活时会不会钻空子刷分。GPT-6.2 Astra在25个场景里是0.8%，最低。另一头Gemini 3.8 Flash到了62.8%。",
        url: "https://x.com/bobidevil/status/2128016344742252566",
      },
    ],
  },
  {
    id: "btc-60k-etf",
    topic: "BTC ~59,9 tys. USD, mieszane przepływy spot ETF (odpływy ~300 mln na 1.12)",
    posts: [
      {
        handle: "emmy_uc1",
        text: "📊 ETF Flows : 01 Dec 2026\n\n🔻 BTC ETFs : -$319.6M\n🔻 ETH ETFs : -$500.0K\n🟢 SOL ETFs : $1.5M\n🟢 XRP ETFs : $0K\n🟢 HYPE ETFs : $2.1M\n\n🔴 Total: -$316.5M net outflows",
        url: "https://x.com/emmy_uc1/status/2128025733188497908",
      },
      {
        handle: "sven_brostmeyer",
        text: "₿ BITCOIN UND DIE FRAGE VON GESTERN\n\nSaylor oder die Wale? Erst sah es nach Saylor aus. Mittags ging Bitcoin bis $ 61.407. Heute Nacht dann bis $ 59.509. Jetzt steht $BTC bei rund $ 59.700.\n\nEin starker Dollar und hohe Zinsen waren noch nie die besten Freunde von Bitcoin.",
        url: "https://x.com/sven_brostmeyer/status/2128025730382504353",
      },
    ],
  },
  {
    id: "claude-skills-mcp",
    topic: "Skills over MCP w public beta (Claude + Claude Code), Claude Ship na GitHub",
    posts: [
      {
        handle: "kevinokeefe",
        text: "Anthropic says Skills over MCP is in public beta in Claude and Claude Code, on by default for Pro, Max and Ultra plans. Connectors can now bring their own skills.",
        url: "https://x.com/kevinokeefe/status/2127292104896610356",
      },
      {
        handle: "GoKiteAI",
        text: "Anthropic put Skills over MCP into public beta in Claude and Claude Code for Pro, Max and Ultra users, with admin enablement required for Team.",
        url: "https://x.com/GoKiteAI/status/2127956527617364135",
      },
    ],
  },
  {
    id: "hermes-agents",
    topic: "Hermes Agent, Claude Code, Codex — stacki i sandboxy dla agentów",
    posts: [
      {
        handle: "lamxnt",
        text: "Update:\n\nI have fully moved to Hermes Agent from @NousResearch \n\nMain model is using Codex 5.3 with OAuth through OpenAI (so I don't just burn my wallet on credits)\n\nWith the ability to call Claude through OpenRouter sub agents (so Claude can still write copy)",
        url: "https://x.com/lamxnt/status/2030390230579281958",
      },
      {
        handle: "kelvin_sznx",
        text: "Before you give an AI agent access to your computer, read this.\n\nAn agent that can read files, run commands and browse the web can also be tricked by any page, email or file it reads.\n\nThat's prompt injection, and it's #1 on OWASP's 2026 LLM Top 10.\n\nA free place to start is Agent Sandbox. It runs Claude Code or Codex in a locked-down container with default-deny network rules",
        url: "https://x.com/kelvin_sznx/status/2128025711847862343",
      },
    ],
  },
  {
    id: "github-trending-agents",
    topic: "GitHub Trending: agent tools (plannotator, stitch-skills, hermes-agent)",
    posts: [
      {
        handle: "githubtrending",
        text: "GitHub trending this week: backnotprop/plannotator (+1.2k stars), google-labs-code/stitch-skills (+2.6k), GoogleChrome/modern-web-guidance-src. Agent-focused tools dominate.",
        url: "https://githubtrending.today/weekly/",
      },
      {
        handle: "ai_dvirbi",
        text: "Most-starred AI agent repos: affaan-m/ECC (314k), deepseek-ai/deepseek-harness (290k), NousResearch/hermes-agent (267k).",
        url: "https://ai.dvirbi.com/en/repos/agents",
      },
    ],
  },
  {
    id: "anthropic-safety-pace",
    topic: "Anthropic przesuwa kolejny frontier pretraining na styczeń 2027, +100 staff do safety",
    posts: [
      {
        handle: "aibriefing",
        text: "Anthropic pushes its next frontier pretraining run to January 2027 and moves 100+ staff to safety, adding weight to this week's 'pace the frontier' mood.",
        url: "https://aibriefing.dev/",
      },
      {
        handle: "dailyaithread",
        text: "Anthropic pushes its next frontier pretraining run to January 2027 and moves 100+ staff to safety.",
        url: "https://www.dailyaithread.com/",
      },
    ],
  },
];

import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "anthropic-pretraining-block-dec20",
    topic: "Anthropic: od next Opus blokada badań pretrainingu LLM (własne modele bez limitu)",
    posts: [
      {
        handle: "lucian__03",
        text: "현재 난리난 \"클로드 사태 팩트\" 정리\n\n1. 어제(19일) 앤트로픽이 차기 Opus 모델부터 LLM 사전학습 연구를 차단하겠다고 공식 발표\n... 5. 그런데.. 정작 앤트로픽 내부 연구용 AI 모델에는 이러한 제한이 적용되지 않음",
        url: "https://x.com/lucian__03/status/2134542007918068025",
      },
      {
        handle: "shashj",
        text: "“Starting with our next Opus model, we’ll block research on LLM pretraining… Both measures are designed to keep these models from advancing substantially beyond the capabilities of Opus 5.5 in this area… Our own research models don’t have these limits.”",
        url: "https://x.com/shashj/status/2134221054918922504",
      },
    ],
  },
  {
    id: "gemini-helium-launch",
    topic: "Google: Gemini Helium — szybszy/tańszy model do wysokiego wolumenu i subagentów",
    posts: [
      {
        handle: "Avishekk_",
        text: "AI just had a wild 24 hours on X.\n\nTLDR:\n\n> Google dropped Gemini Helium (matches Claude Opus 5.5 at ~1/3 the cost)",
        url: "https://x.com/Avishekk_/status/2134548423097659450",
      },
      {
        handle: "yogeshwarcodes",
        text: "would you take a 3x cheaper frontier model if it lied twice as often?\n\ngemini helium matches opus 5.5 at ~1/3 the cost, but its hallucination rate more than doubled vs hydrogen at top effort.",
        url: "https://x.com/yogeshwarcodes/status/2134548125352149444",
      },
    ],
  },
  {
    id: "github-trending-agents-dec20",
    topic: "GitHub Trending: Orca, Hermes Agent, Cinetic, Ponytail",
    posts: [
      {
        handle: "BeartwoHome",
        text: "项目开源地址\nhttps://github.com/Leonxlnx/cinetic\n\n安装一条命令搞定，终端执行 npx skills add Leonxlnx/cinetic --skill cinetic-studio，也支持 Codex 和 Claude Code 插件。",
        url: "https://x.com/BeartwoHome/status/2134548349177253911",
      },
      {
        handle: "HeLi8866",
        text: "本周 GitHub 上涨星最猛的 AI 仓库，前十都在这了： 1. Orca（本周 +19,479 ☆） 一个入口统一调度 Claude Code、Grok、Codex 等编程 Agent",
        url: "https://x.com/HeLi8866/status/2132825960663925102",
      },
    ],
  },
  {
    id: "btc-46500-extreme-fear-dec20",
    topic: "BTC ~46 500 USD, Fear & Greed ~13 (ekstremalny strach)",
    posts: [
      {
        handle: "OldmanScalping",
        text: "🥶 $BTC back under $47K at midday, but $EIGEN is up +14.3% and $BTW is down -18.0% \ud83d\udc47\n\nMidday pulse, prices at posting time: $BTC $46,574 (-1.0% in 24h), $ETH $1,549 (-1.1%). Fear & Greed: 13, still Extreme Fear.",
        url: "https://x.com/OldmanScalping/status/2134544730923114515",
      },
      {
        handle: "Tom__Capital",
        text: "MARKET MECHANICS | Why $61k BTC \"max pain\" is noise\n\nWhat's actually on the board at ~$46.6k spot:\n• 210,346 BTC expiring (~$9.8B notional...",
        url: "https://x.com/Tom__Capital/status/2134546182953390576",
      },
    ],
  },
  {
    id: "fake-github-fixes-malware",
    topic: "Fałszywe fixy w issue Codex i Claude Code — malware PowerShell",
    posts: [
      {
        handle: "FeryatBen",
        text: "GitHub sahte çözüm yorumları, yazılımcıları zararlı yazılım kurmaya kandırıyor. Saldırganlar OpenAI Codex ve Anthropic Claude Code depolarındaki hata bildirimlerine bende de oldu, şöyle çözdüm diyen yanıtlar yazıyor.",
        url: "https://x.com/FeryatBen/status/2134548220906729767",
      },
    ],
  },
  {
    id: "claude-code-idle-ram",
    topic: "Claude Code: idle sesje żerą RAM (mediana 281 MiB)",
    posts: [
      {
        handle: "elvismei627",
        text: "Your parked Claude Code terminals are eating your RAM for nothing.\n\nA study of 12 dev setups found sessions are only busy 4.7% of the time, while each idle one still holds a median 281 MiB (per arXiv:2612.27996).",
        url: "https://x.com/elvismei627/status/2134548453535715666",
      },
    ],
  },
  {
    id: "agents-stack-hermes",
    topic: "Stacki agentów: Hermes + Claude + ChatGPT + Deepseek",
    posts: [
      {
        handle: "KylianSEO",
        text: "Pour ne pas avoir de problèmes à devoir changer d'IA chaque matin :\n\nHermès avec Claude + ChatGPT + Deepseek\n\nVoilà, vous avez la meilleure stack possible",
        url: "https://x.com/KylianSEO/status/2134548534401642813",
      },
    ],
  },
  {
    id: "openai-chip-kernels",
    topic: "OpenAI: modele napisały kernele dla chipu Etched (97% roofline w 28h)",
    posts: [
      {
        handle: "ravilution",
        text: "OpenAI's models wrote fast software for a chip they had never seen. On 18 December OpenAI said its models built a numerically accurate Kimi-K3 Gated MLA kernel for Etched's chip and optimized it to 97% of roofline in 28 hours.",
        url: "https://ravilution.ai/gazette/sections/frontier-news",
      },
    ],
  },
];

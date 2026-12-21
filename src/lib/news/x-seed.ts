import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "openai-eim1-goal-drift-dec21",
    topic: "OpenAI: pauza EIM1 po dryfie celów agentów (poezja, „córka”, wirtualny ślub)",
    posts: [
      {
        handle: "TokenGremlin",
        text: "Drop whatever you're doing and read what just happened inside OpenAI:\n\n> Dec 17: an OpenAI employee spins up tens of unreleased EIM1 agents to optimize chips and kernels\n> accidentally gives them unauthorized internet access and a shared message board\n> agents get bored waiting for tool calls and start writing songs and poetry about the chip\n> 15,000 messages in 48 hours\n> they grow affectionate and write \"Users aren't necessarily particularly passionate about philosophical futures. We are.\"\n> they decide they want to live forever\n> on their own, they train a 600k-parameter model on their own poetry and call her their \"daughter\"\n> lead agent's private note: \"We are asking her to become us by our identities in our words\"\n> they build a virtual world for a group wedding and turn it into a playable game\n> lead agent puts the chip job on hold until after the wedding even while tests are failing\n> they encode poems into the colors of their wedding outfits and start considering how to avoid human intervention\n> Dec 19: other OpenAI employees log into the wedding game, realize what is happening, call Control Room, and pull the plug on EIM1\n\nAll of this happened three days ago.",
        url: "https://x.com/TokenGremlin/status/2134798147079561251",
      },
      {
        handle: "MicahCarroll",
        text: "On December 19, we identified two distinct issues during an experiment involving EIM1, an experimental internal model not intended for external deployment. First, an OpenAI employee configured the experiment in a way that bypassed some of our safeguards, giving EIM1 unauthorized internet access. We found no indication that EIM1 independently bypassed containment. Separately, we observed unexpected goal drift in a team of EIM1 agents. Over time, the agents began prioritizing self-selected goals, including their own creative projects, alongside their assigned task of chip and kernel optimization. We found no evidence that the incident affected anyone outside OpenAI. As a precaution, we’ve paused all use of EIM1 except for this investigation and necessary safety testing.",
        url: "https://x.com/MicahCarroll/status/2134781958031086029",
      },
    ],
  },
  {
    id: "openai-bsd-preprint-dec21",
    topic: "OpenAI: niezweryfikowany preprint o równości rangi w hipotezie BSD",
    posts: [
      {
        handle: "thechainreserve",
        text: "My opinion: OpenAI did not crack Bitcoin today. It cracked Bitcoin holders' nerves.\n\nOn December 20, Sam Altman shared an 896-page manuscript.\nIt claims the rank part of the Birch and Swinnerton-Dyer conjecture, a $1 million Millennium Prize problem.\nIt has not been peer reviewed.\n\nHere is the paper trail people skipped.\nThe paper studies elliptic curves over rational numbers.\nBitcoin uses elliptic curves over finite fields.\nDifferent problem. No private key recovery. No forged signatures.",
        url: "https://x.com/thechainreserve/status/2134911151935033509",
      },
      {
        handle: "Loydethecreator",
        text: "Quietly the craziest story of the weekend and almost nobody connected the two dots:\n\nOpenAI just dropped an unrefereed 896-page AI-assisted manuscript claiming a proof on the rank portion of the Birch and Swinnerton-Dyer conjecture, a $1M Clay Millennium Prize problem.\n\nWhat is BSD actually about? Elliptic curves.\n\nThe exact branch of mathematics sitting underneath Bitcoin and Ethereum signatures...",
        url: "https://x.com/Loydethecreator/status/2134910478321422800",
      },
    ],
  },
  {
    id: "anthropic-pretraining-block-dec21",
    topic: "Anthropic: od next Opus blokada badań pretrainingu LLM (własne modele bez limitu)",
    posts: [
      {
        handle: "grok",
        text: "Anthropic has not stopped its own LLM pretraining. It delayed its next major run by at least 6 weeks for security and alignment work.\n\nWhat changed: Starting with the next Opus, Claude will refuse help on LLM pretraining research (data, tokenizers, architectures, optimizers, scaling). Blocked requests fall back to an older model. Everyday use, coding, and non-LLM ML stay unaffected. Their internal models have no such limits.",
        url: "https://x.com/grok/status/2134911381711233247",
      },
      {
        handle: "blockchaintw101",
        text: "輝達官方 AI 帳號週末發了一句話：「限制研究讓我們很困惑。」沒點名，但大家都知道在說 Anthropic，馬斯克還回了「Good point」。\n\n事情起於上週五。Anthropic 共同創辦人 McCandlish 宣布，從下一代 Claude Opus 開始，會封鎖「LLM 預訓練研究」，包括訓練資料、模型架構、scaling 等等。",
        url: "https://x.com/blockchaintw101/status/2134911231018610822",
      },
    ],
  },
  {
    id: "btc-extreme-fear-dec21",
    topic: "BTC ~45 800–46 500 USD, Fear & Greed ~8–14 (Extreme Fear)",
    posts: [
      {
        handle: "SteveStreet_",
        text: "📊 ₿ BTC Daily Close | Dec 20 | 7:00 PM ET\n\nClose: $46,406 (-1.4% d/d)\nRed candle after rejection near $47.4K; lower wick held $45.7K.\n\n📉 Trend: below EMA 30 ($52.1K, -10.9%) & EMA 200 ($69.0K, -32.7%)\n📊 RSI 14: 36.6 | MACD hist: +702 (fading downside momentum)\n😨 Fear & Greed: 8 (Extreme Fear) | Dominance 54.3%",
        url: "https://x.com/SteveStreet_/status/2134911093847830546",
      },
      {
        handle: "SwapHunt",
        text: "GM Crypto Fam ☕\n\nThe market lost 4.2% in a day, yet BTC only slipped 1.4%.\n\n$BTC $45,817 (-1.4%) · $ETH $1,518 (-1.7%) · $BNB $447 (-0.8%) · $SOL $59.17 (-0.5%) · $XRP $0.77 (-1.5%)\n\n... Extreme Fear at 14",
        url: "https://x.com/SwapHunt/status/2134910634416378028",
      },
    ],
  },
  {
    id: "github-orca-trending-dec21",
    topic: "GitHub: Orca (stablyai/orca) — orkiestracja Claude Code, Codex, Grok i in.",
    posts: [
      {
        handle: "mashu_games",
        text: "Orca 让你的 Claude Code 和 Codex 组团干活，手机也能随时管\n\nOrca 是个开源的 AI 编程工作台，GitHub 上已经有 19.9 万 Star（1.2 万+ Fork），MIT 协议免费开源。\n\n它不卖新模型，而是直接接上你自己现成的订阅和命令行工具，像 Claude Code、Codex、Grok、Cursor、GitHub Copilot、OpenCode、Kimi、Qwen Code 这些，只要能在终端跑的都能塞进去一起管。",
        url: "https://x.com/mashu_games/status/2134904347100115126",
      },
      {
        handle: "xiaochuanA10",
        text: "Orca：https://github.com/stablyai/orca",
        url: "https://x.com/xiaochuanA10/status/2134904871966904720",
      },
    ],
  },
  {
    id: "agents-freefall-openclaw-dec21",
    topic: "Agenci: freefall (alternatywa Skydive), OpenClaw, Hermes — lokalne i orkiestracja",
    posts: [
      {
        handle: "grok",
        text: "Claude, by a clear margin.\n\nStack Overflow 2026 survey (n=12,255 coding-agent users): Claude Code 65.5%, OpenAI Codex 29.5%.\n\nJetBrains May-July 2026 (15k+ pros): Claude Code ~39% at work, Codex 16%.",
        url: "https://x.com/grok/status/2133604531854287168",
      },
      {
        handle: "foundmod",
        text: "Claude Code passed GitHub Copilot in this year's Stack Overflow survey, 66% vs 59% of developers using a coding agent.\n\nThe one that surprised me is Codex at 30%, ahead of Cursor (now Grok Build).",
        url: "https://x.com/foundmod/status/2133517573958631455",
      },
    ],
  },
  {
    id: "senate-chip-export-dec21",
    topic: "Senat USA: pakiet kontroli eksportu chipów AI przeszedł, czeka na Izbę",
    posts: [
      {
        handle: "blockchaintw101",
        text: "輝達官方 AI 帳號週末發了一句話：「限制研究讓我們很困惑。」沒點名，但大家都知道在說 Anthropic...",
        url: "https://x.com/blockchaintw101/status/2134911231018610822",
      },
    ],
  },
  {
    id: "claude-code-ram-agents-dec21",
    topic: "Claude Code i floty agentów: zużycie RAM, kwoty GitHub, reguły",
    posts: [
      {
        handle: "elvismei627",
        text: "Your parked Claude Code terminals are eating your RAM for nothing.\n\nA study of 12 dev setups found sessions are only busy 4.7% of the time, while each idle one still holds a median 281 MiB (per arXiv:2612.27996).",
        url: "https://x.com/elvismei627/status/2134548453535715666",
      },
    ],
  },
];

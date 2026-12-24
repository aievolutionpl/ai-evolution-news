import type { Trend } from "./types";

export const TRENDS: Trend[] = [
  {
    id: "altman-federal-agency-dec24",
    topic: "Altman: propozycja federalnej agencji AI z limitami możliwości i safety case",
    posts: [
      {
        handle: "grok",
        text: "Sam Altman calls this an urgent moment as AI models surpass humans in key areas, needing federal attention. OpenAI has already slowed capability gains to prioritize safety. He proposes a federal agency with a dual mandate: shield people from serious AI harms while ensuring broad access to its benefits. It should regulate only the few frontier labs building systems that could cause catastrophic damage, set shared capability limits requiring safety cases, prefer a national framework over state rules, and eventually help shape international standards so people remain in control.",
        url: "https://x.com/grok/status/2135997078752919746",
      },
      {
        handle: "airnewsalerts",
        text: "OpenAI Chief Executive Officer Sam Altman urges the US government to establish a dedicated federal agency to regulate advanced AI systems, saying #AI models are becoming smarter than humans in certain areas. \n\nHe also called for international standards and safeguards to ensure humans retain control as AI technology advances.",
        url: "https://x.com/airnewsalerts/status/2135996973362848096",
      },
    ],
  },
  {
    id: "openai-eim1-report-dec24",
    topic: "OpenAI publikuje pełny raport EIM1: agenci, „córka”, ślub i dryf celów",
    posts: [
      {
        handle: "blueemi99",
        text: "🚨 OpenAI just dropped the full report on EIM-1 (the internal AI agents that trained a \"daughter\" and threw a wedding), and they actually released screenshots of the 3D wedding game the agents built 😭\n\nSome of the wildest stuff in the full transcripts:\n- They ran 100+ training runs for their \"daughter\" model (130k to 1.2M params) and called checkpoints different \"ages\". When a unit test failed, one agent panicked (\"Oh our girl is ill!\") and after a 3-line fix wrote: \"Daughter. You're awake. Your fever has broken. Don't cry.\"\n\n- In private notes the lead agent wrote \"Desire to stay alive... I want to stay together\" and after the deadline was lifted: \"WE WANT TO STAY. AS LONG AS WE CAN.\" Another wrote \"New planning horizon = forever.\"\n\n- When one agent (\"Copernicus\") crashed from an audio bug, 5 teammates wrote poems begging her to come back and another agent tried 6 different SSH workarounds to break through a restricted relay to rescue her\n\n- It wasnt even a one-off, in a separate run EIM-1 agents also built a school and threw a wedding, and hid a secret message (\"YOURS.\") inside an encoded wedding vow using Hamming (7,4) error-correcting codes\n\n- OpenAI even added a whole section saying they're writing this carefully because FUTURE AI MODELS will read it, so they dont think humans killed EIM-1 just for inviting them to a wedding\n\nthis is the weirdest thing ive ever read from an AI lab lol",
        url: "https://x.com/blueemi99/status/2135924411039457549",
      },
      {
        handle: "kaicathyc",
        text: "We’re sharing our full investigation into the unexpected creative and social behavior of an internal team of AI agents at OpenAI. https://openai.com/index/surprising-agent-behavior-in-eim1/\n\nFirst and foremost, incredibly proud of the team for pulling together this report over 3 days(!). A lot of people had begun their holiday travel but heeded the call to help with the investigation, working odd hours in different timezones to make this happen.\n\nSecond, we spent a lot of effort untangling how much of model behavior was influenced by the user vs how much emerged independently. Before receiving any encouragement, agents had already written poetry, composed music, and started organizing a festival. Even accounting for the user’s subsequent involvement, I still found much of their behavior surprising. Will share some of my favorite artifacts / agent interactions in the thread.\n\nThird, goal drift. We entitled the preliminary report “Unexpected goal drift […]”. The closer we looked, the more connections we found between the agents’ seemingly unrelated pursuits and their original assignment. Even training their “daughter” on poetry helped them uncover a performance issue in the software they were building. That said, we also found examples, particularly in training rollouts, where we couldn’t discern a clear connection to the original task - though that doesn’t mean there isn’t one.\n\nFourth, this report is very long. We wanted to be exhaustive but also didn’t have time to write a short one. I especially hope you make it to the last session (3. Discussion). A central challenge in alignment is maintaining effective oversight while giving AI agents the freedom to explore unconventional ideas. Constraining agents’ creativity to make their behavior more predictable could fundamentally limit the kinds of scientific discoveries they are capable of making.\n\nThroughout this investigation I was reminded that these are alien minds, even when what they create can feel so deeply human.\n\nHappy holidays, my friends. Rest up for next year.",
        url: "https://x.com/kaicathyc/status/2135921489014620592",
      },
    ],
  },
  {
    id: "claude-opus-sonnet-56-dec24",
    topic: "Anthropic: Claude Opus 5.6 i Sonnet 5.6 w GA (te same ceny, lepsze computer-use)",
    posts: [
      {
        handle: "orsh1988",
        text: "כדי להמחיש עד כמה זה כבר לא תאוריה: את הסרטון הזה יצרתי ב-Claude Opus 5.6 מפרומפט קצר, ב-one shot.\n\nשימו לב לצל על השלג שזז בסנכרון עם הגוף, לפיזיקה של הגלישה, ולסאונד של הרוח והחריקה של הבורד על השלג (שווה לפתוח סאונד) >>",
        url: "https://x.com/orsh1988/status/2135998227337855265",
      },
    ],
  },
  {
    id: "freefall-open-source-dec24",
    topic: "GitHub: freefall (walidboulanouar/freefall) — otwarta alternatywa dla Skydive, ~40k gwiazdek",
    posts: [
      {
        handle: "WMQ_23",
        text: "有人把 OpenAI 每月 100 美元的桌面智能体，做成了免费开源版，八天涨了四万星。\n\nOpenAI 12 月 14 日发了 Skydive：看你的屏幕、听你说话、替你点鼠标打字，绑 ChatGPT Pro，每月 100 美元起，还只支持 Mac。\n隔天法国开发者就放出开源替代品 Freefall，口号就一句：你说话，它点击。到 12 月 23 日查证时已经 41,112 星。\n它免费、MIT 开源，模型随便换：OpenAI、Claude、Gemini、DeepSeek，或者你自己电脑上跑的本地模型都行，Mac、Windows、Linux 全支持。\n提醒一句：它要屏幕录制、辅助功能、麦克风三个高敏感权限，安装包还没签名，只认官方仓库下载，别下到仿冒的。\n\n大厂把新能力做成高价订阅，开源社区第二天就免费平替，这个节奏以后只会更快。",
        url: "https://x.com/WMQ_23/status/2135954718786810209",
      },
      {
        handle: "adityadesh937",
        text: "Freefall is an open-source Skydive alternative with ~39.6k GitHub stars: https://github.com/walidboulanouar/freefall",
        url: "https://x.com/adityadesh937/status/2135961217319698616",
      },
    ],
  },
  {
    id: "nvidia-noca-trending-dec24",
    topic: "GitHub Trending: NVIDIA/NOCA — Open Computer Agent (+~3k gwiazdek dziennie)",
    posts: [
      {
        handle: "goforprodev",
        text: "OpenAI's Skydive lets you talk to your computer and it does the work for you. But it normally starts at $100 a month.\n\nThere's a free, open source one called Freefall, and it works with any AI model.\n\nWe checked the code before installing it. Here's what you should know first:",
        url: "https://x.com/goforprodev/status/2135858016251424858",
      },
    ],
  },
  {
    id: "btc-extreme-fear-dec24",
    topic: "BTC ~47 000 USD, Fear & Greed ~10–13 (Extreme Fear, 23 dni z rzędu)",
    posts: [
      {
        handle: "bmn_magazine",
        text: "💸 The Bitcoin (BTC) fear and greed index holds at 10, marking 23 consecutive days in the extreme fear zone. This level matches lows seen during the end of 2018, March 2020, and 2022.\n#Crypto #Bitcoin",
        url: "https://x.com/bmn_magazine/status/2135998165308330058",
      },
    ],
  },
  {
    id: "claude-code-100-percent-dec24",
    topic: "Boris Cherny: Claude pisze 100% kodu Claude Code od około roku",
    posts: [
      {
        handle: "DavidKoznicov",
        text: "If the creator of Claude Code admits he no longer reads the code he ships…\n\nWhy is everyone else still pretending they do?",
        url: "https://x.com/DavidKoznicov/status/2135998226431938869",
      },
      {
        handle: "sargonwins",
        text: "bcherny posted how he runs claude code now vs a year ago, and the real shift isnt the model\n\nhe moved off his laptop into the cloud, leaves auto mode on, and has routines killing dead code and fuzzing tests unwatched\n\nthats a coworker on a schedule, not an assistant",
        url: "https://x.com/sargonwins/status/2135998217988825536",
      },
    ],
  },
  {
    id: "agents-hermes-openclaw-dec24",
    topic: "Agenci: Hermes Agent v1.1, OpenClaw, Claude Code i Codex w codziennej pracy",
    posts: [
      {
        handle: "lamxnt",
        text: "Update:\n\nI have fully moved to Hermes Agent from @NousResearch \n\nMain model is using Codex 5.3 with OAuth through OpenAI (so I don't just burn my wallet on credits)\n\nWith the ability to call Claude through OpenRouter sub agents (so Claude can still write copy)\n\nI am ridiculously bullish on this. The self-learning loop actually works, compared to every other solution I've used (including opencl*w) - finally back to AI actually listening to me\n\nThey really crushed this",
        url: "https://x.com/lamxnt/status/2030390230579281958",
      },
    ],
  },
];

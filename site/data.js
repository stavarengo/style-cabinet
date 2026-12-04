const gallery = {
  "categories": {
    "readme": {
      "title": "README.md",
      "filters": [
        "Visual",
        "Structure",
        "Profile"
      ],
      "groups": {
        "Emerging": {
          "title": "Emerging patterns",
          "note": "Recent README conventions with documented examples. Open a card to see what changed."
        },
        "Established": {
          "title": "Established styles",
          "note": "Newest documented examples first. Dates mark examples or platform milestones."
        }
      }
    },
    "ui": {
      "title": "UI aesthetics",
      "filters": [
        "Trending",
        "Historical"
      ],
      "groups": {
        "Emerging": {
          "title": "New & emerging",
          "filter": "Trending"
        },
        "Revival": {
          "title": "In revival",
          "filter": "Trending"
        },
        "Historical": {
          "title": "Historical collection",
          "filter": "Historical"
        }
      }
    },
    "profiles": {
      "title": "GitHub profiles",
      "filters": [
        "Trending",
        "Historical",
        "Further aesthetics"
      ],
      "groups": {
        "Emerging and receiving attention in 2026": {
          "title": "Emerging in 2026",
          "filter": "Trending"
        },
        "Generation 4 — Design-led and experimental": {
          "title": "Generation 4: Design-led and experimental",
          "period": "Approximately 2024–2026 · 0–2 years",
          "filter": "Historical"
        },
        "Generation 3 — Modern visual identities": {
          "title": "Generation 3: Modern visual identities",
          "period": "Approximately 2022–2025 · 1–4 years",
          "filter": "Historical"
        },
        "Generation 2 — Dynamic and widget-driven": {
          "title": "Generation 2: Dynamic and widget-driven",
          "period": "Approximately 2020–2023 · 3–6 years",
          "filter": "Historical"
        },
        "Generation 1 — The original GitHub profile styles": {
          "title": "Generation 1: The original GitHub profile styles",
          "period": "From 2020 onward · Approximately 6 years",
          "filter": "Historical"
        },
        "Further aesthetics to explore": {
          "title": "Further aesthetics to explore",
          "filter": "Further aesthetics",
          "linksTitle": "Style galleries"
        }
      }
    }
  },
  "directory": [
    {
      "label": "Awesome GitHub Profile",
      "url": "https://beydemirfurkan.github.io/awesome-github-profile/",
      "desc": "Design-focused templates, grouped by category.",
      "note": "Best for experimental visual design."
    },
    {
      "label": "GitSkins",
      "url": "https://www.gitskins.com/templates",
      "desc": "A template gallery with free and paid templates.",
      "note": "Best for unusual concepts and complete visual compositions."
    },
    {
      "label": "Awesome GitHub Profile Gallery",
      "url": "https://roypriyanshu02.github.io/awesome-github-profile-readme/",
      "desc": "A gallery of real developer profiles.",
      "note": "Best for real-world implementations."
    },
    {
      "label": "Awesome GitHub Profile README",
      "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme",
      "desc": "Established community collection of profiles and tools.",
      "note": "Best for classic styles and discovering new widgets."
    },
    {
      "label": "Gitlytics Profile Card Studio",
      "url": "https://widgets.gitlytics.dev/profile-cards/",
      "desc": "Profile cards in many visual styles and themes.",
      "note": "Best for customizing individual visual components."
    },
    {
      "label": "Pretty GitHub",
      "url": "https://github.com/Jenesyx/pretty-github",
      "desc": "A small collection of carefully composed visual systems.",
      "note": "Best for cohesive, modern developer identities."
    }
  ],
  "favorites": [
    "profiles/dither-dot-matrix",
    "profiles/engineering-blueprint",
    "profiles/swiss-international-typographic",
    "profiles/neo-brutalism",
    "profiles/cinematic-hud",
    "profiles/generative-identity"
  ],
  "items": [
    {
      "category": "readme",
      "id": "skill-catalog",
      "name": "Skill catalog",
      "group": "Emerging",
      "kind": "Structure",
      "era": "2026",
      "desc": "A directory of agent skills pairs each capability with a trigger or use case. An install command at the top makes the collection usable directly from the README.",
      "sample": "Field kit|Install the collection|npx skills add org/field-kit|Review UI · Audit docs · Check forms",
      "basis": "Vercel launched its skills CLI and directory in January 2026. Its own collection shows how the install command and capability summaries work together.",
      "url": "https://github.com/vercel-labs/agent-skills",
      "links": [
        {
          "url": "https://vercel.com/changelog/introducing-skills-the-open-agent-skills-ecosystem"
        }
      ],
      "drawn": "images/readme/drawn/skill-catalog.svg",
      "real": {
        "image": "images/readme/real/skill-catalog.webp",
        "kind": "screenshot",
        "sourceTitle": "getsentry/skills: Agent Skills used by the Sentry team for development.",
        "sourceUrl": "https://github.com/getsentry/skills",
        "author": "getsentry",
        "licence": "Apache-2.0",
        "licenceUrl": "https://github.com/getsentry/skills/blob/a582c51ee29d0f35e6ac321340796f77d43da733/LICENSE",
        "notices": [
          "licences/getsentry/skills/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "mcp-install-buttons",
      "name": "MCP install buttons",
      "group": "Emerging",
      "kind": "Visual",
      "era": "2025",
      "desc": "A row of editor-specific buttons opens the connection flow for a Model Context Protocol server. The README typically puts manual configuration below the buttons.",
      "sample": "Connect your editor|VS Code     Insiders|Manual setup|Add the server URL",
      "basis": "GitHub's June 2025 remote MCP launch featured one-click installation. The recent element is connecting the agent's tool from the README; button rows themselves are older.",
      "url": "https://github.com/github/github-mcp-server",
      "links": [
        {
          "url": "https://blog.github.com/changelog/2025-06-12-remote-github-mcp-server-is-now-available-in-public-preview/"
        }
      ],
      "drawn": "images/readme/drawn/mcp-install-buttons.svg",
      "real": {
        "image": "images/readme/real/mcp-install-buttons.webp",
        "kind": "screenshot",
        "sourceTitle": "github/github-mcp-server: GitHub's official MCP Server",
        "sourceUrl": "https://github.com/github/github-mcp-server"
      }
    },
    {
      "category": "readme",
      "id": "ask-the-repository-badge",
      "name": "Ask-the-repository badge",
      "group": "Emerging",
      "kind": "Visual",
      "era": "2025",
      "desc": "A question-oriented badge links to a conversational guide to the repository. Readers can ask about a subsystem or follow links into the source.",
      "sample": "Harbor|Ask DeepWiki|Explore the codebase|How are jobs retried?",
      "basis": "Cognition launched DeepWiki in May 2025 and documents its README badge. This is a new destination for an established badge format.",
      "url": "https://github.com/CognitionAI/deepwiki",
      "links": [
        {
          "url": "https://cognition.com/blog/deepwiki"
        }
      ],
      "drawn": "images/readme/drawn/ask-the-repository-badge.svg",
      "real": {
        "image": "images/readme/real/ask-the-repository-badge.webp",
        "kind": "screenshot",
        "sourceTitle": "CognitionAI/deepwiki: Devin-generated docs for any public repo",
        "sourceUrl": "https://github.com/CognitionAI/deepwiki"
      }
    },
    {
      "category": "readme",
      "id": "ai-documentation-index",
      "name": "AI documentation index",
      "group": "Emerging",
      "kind": "Structure",
      "era": "2024–26",
      "desc": "A short section gives readers a single documentation URL to pass to their coding assistant. The linked Markdown index lets the assistant select relevant pages.",
      "sample": "Docs for your assistant|llms.txt|Quickstart.md|API reference.md",
      "basis": "The llms.txt proposal appeared in September 2024 and was revised in 2026. FastHTML's README includes a section showing readers how to use its index.",
      "url": "https://github.com/AnswerDotAI/fasthtml#getting-help-from-ai",
      "links": [
        {
          "url": "https://llmstxt.org/changes.html"
        }
      ],
      "drawn": "images/readme/drawn/ai-documentation-index.svg",
      "real": {
        "image": "images/readme/real/ai-documentation-index.webp",
        "kind": "screenshot",
        "sourceTitle": "AnswerDotAI/fasthtml: The fastest way to create an HTML app",
        "sourceUrl": "https://github.com/AnswerDotAI/fasthtml#getting-help-from-ai",
        "author": "AnswerDotAI",
        "licence": "Apache-2.0",
        "licenceUrl": "https://github.com/AnswerDotAI/fasthtml/blob/1c88d27fcc30d69699136fc80f9c9ec9af283e90/LICENSE",
        "notices": [
          "licences/AnswerDotAI/fasthtml/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "build-provenance-verification",
      "name": "Build provenance verification",
      "group": "Emerging",
      "kind": "Structure",
      "era": "2024 onward",
      "desc": "The download instructions include a reproducible check tying the binary to the repository that built it. The verification command sits next to the named artifact.",
      "sample": "Verify the release|Download the binary|gh attestation verify ./fieldkit|--repo example/fieldkit",
      "basis": "GitHub Artifact Attestations became generally available in June 2024. Fulcio's README illustrates the newer workflow alongside its Sigstore key-based alternative.",
      "url": "https://github.com/sigstore/fulcio/blob/main/README.md",
      "links": [
        {
          "url": "https://blog.github.com/changelog/2024-06-25-artifact-attestations-is-generally-available/"
        }
      ],
      "drawn": "images/readme/drawn/build-provenance-verification.svg",
      "real": {
        "image": "images/readme/real/build-provenance-verification.webp",
        "kind": "screenshot",
        "sourceTitle": "fulcio/README.md at main · sigstore/fulcio",
        "sourceUrl": "https://github.com/sigstore/fulcio/blob/main/README.md",
        "author": "sigstore",
        "licence": "Apache-2.0",
        "licenceUrl": "https://github.com/sigstore/fulcio/blob/41a7714293faca78d38e480e7e24d5e702e6724b/LICENSE",
        "notices": [
          "licences/sigstore/fulcio/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "callout-led-guide",
      "name": "Callout-led guide",
      "group": "Established",
      "kind": "Visual",
      "era": "Early 2020s",
      "desc": "Colored notes, warnings and prerequisites give a procedure its visual rhythm. It suits setup guides where skipping a step changes the outcome.",
      "sample": "Before you begin|NOTE  Save the config|WARNING  Restart required|Run the check",
      "basis": "GitHub announced its native Markdown alert styles in December 2023.",
      "url": "https://blog.github.com/changelog/2023-12-14-new-markdown-extension-alerts-provide-distinctive-styling-for-significant-content/",
      "drawn": "images/readme/drawn/callout-led-guide.svg",
      "real": {
        "image": "images/readme/real/callout-led-guide.webp",
        "kind": "screenshot",
        "sourceTitle": "immich-app/immich: High performance self-hosted photo and video management solution.",
        "sourceUrl": "https://github.com/immich-app/immich"
      }
    },
    {
      "category": "readme",
      "id": "light-dark-adaptive-artwork",
      "name": "Light/dark adaptive artwork",
      "group": "Established",
      "kind": "Visual",
      "era": "Early 2020s",
      "desc": "A logo, diagram or hero switches with the viewer's color scheme. The same document remains legible on either canvas.",
      "sample": "Day edition|Night edition|One mark, two palettes",
      "basis": "GitHub added support for this Markdown rendering feature in 2022.",
      "url": "https://blog.github.com/changelog/2022-08-15-specify-theme-context-for-images-in-markdown-ga/",
      "drawn": "images/readme/drawn/light-dark-adaptive-artwork.svg",
      "real": {
        "image": "images/readme/real/light-dark-adaptive-artwork.webp",
        "kind": "screenshot",
        "sourceTitle": "tailwindlabs/heroicons: A set of free MIT-licensed high-quality SVG icons for UI development.",
        "sourceUrl": "https://github.com/tailwindlabs/heroicons"
      }
    },
    {
      "category": "readme",
      "id": "diagram-led-architecture",
      "name": "Diagram-led architecture",
      "group": "Established",
      "kind": "Structure",
      "era": "Early 2020s",
      "desc": "Readers meet the system through its components and their connections. The accompanying prose explains where data moves and where work happens.",
      "sample": "Client|Queue|Worker|Store",
      "basis": "GitHub added support for this Markdown rendering feature in 2022.",
      "url": "https://blog.github.com/developer-skills/github/include-diagrams-markdown-files-mermaid/",
      "drawn": "images/readme/drawn/diagram-led-architecture.svg",
      "real": {
        "image": "images/readme/real/diagram-led-architecture.webp",
        "kind": "screenshot",
        "sourceTitle": "sopaco/deepwiki-rs: Turn code into clarity. Generate accurate technical docs and AI-ready context in minutes—perfectly structured for human teams and intelligent agents.",
        "sourceUrl": "https://github.com/sopaco/deepwiki-rs",
        "author": "Sopaco",
        "licence": "MIT",
        "licenceUrl": "https://github.com/sopaco/deepwiki-rs/blob/0935056cf5fe881f55474450f86876b71f61249a/LICENSE",
        "notices": [
          "licences/sopaco/deepwiki-rs/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "equation-led-research-note",
      "name": "Equation-led research note",
      "group": "Established",
      "kind": "Structure",
      "era": "Early 2020s",
      "desc": "Definitions, equations and a worked result carry the explanation. Native math rendering lets readers follow the argument in the repository.",
      "sample": "Loss function|L = (y - p)²|Example: y = 4, p = 3|L = 1",
      "basis": "GitHub added support for this Markdown rendering feature in 2022.",
      "url": "https://blog.github.com/news-insights/product-news/math-support-in-markdown/",
      "drawn": "images/readme/drawn/equation-led-research-note.svg",
      "real": {
        "image": "images/readme/real/equation-led-research-note.webp",
        "kind": "screenshot",
        "sourceTitle": "314arhaam/burger-pinn: A Physics-Informed Neural Network for solving Burgers' equation.",
        "sourceUrl": "https://github.com/314arhaam/burger-pinn",
        "author": "Parham Abbasi",
        "licence": "MIT",
        "licenceUrl": "https://github.com/314arhaam/burger-pinn/blob/030807a1133203fece38d2dc6cbc592c7f85a883/LICENSE",
        "notices": [
          "licences/314arhaam/burger-pinn/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "organization-front-page",
      "name": "Organization front page",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "A team introduces its mission, flagship repositories and ways to participate in a README displayed on its organization profile.",
      "sample": "Coastal Tools|Our libraries|Meet the team|Get involved",
      "basis": "GitHub introduced the referenced profile or Markdown feature in 2021.",
      "url": "https://blog.github.com/changelog/readmes-for-organization-profiles/",
      "drawn": "images/readme/drawn/organization-front-page.svg"
    },
    {
      "category": "readme",
      "id": "video-walkthrough",
      "name": "Video walkthrough",
      "group": "Established",
      "kind": "Visual",
      "era": "Early 2020s",
      "desc": "An embedded player puts the product's full interaction sequence near the top. It works especially well when timing or motion carries the explanation.",
      "sample": "Field recorder|Watch the walkthrough|00:12 / 01:04",
      "basis": "GitHub introduced the referenced profile or Markdown feature in 2021.",
      "url": "https://blog.github.com/changelog/2021-05-13-video-uploads-now-generally-available/",
      "drawn": "images/readme/drawn/video-walkthrough.svg"
    },
    {
      "category": "readme",
      "id": "footnoted-technical-essay",
      "name": "Footnoted technical essay",
      "group": "Established",
      "kind": "Structure",
      "era": "Early 2020s",
      "desc": "A continuous argument leaves citations and qualifications in numbered notes, keeping the main thread readable.",
      "sample": "Why batch writes? [1]|Small writes dominate.|Notes|[1] Test environment",
      "basis": "GitHub introduced the referenced profile or Markdown feature in 2021.",
      "url": "https://blog.github.com/changelog/2021-09-30-footnotes-now-supported-in-markdown-fields/",
      "drawn": "images/readme/drawn/footnoted-technical-essay.svg",
      "real": {
        "image": "images/readme/real/footnoted-technical-essay.webp",
        "kind": "screenshot",
        "sourceTitle": "Jay Carlson’s one-dollar microcontroller review",
        "sourceUrl": "https://github.com/joeytian/amazing-one-dollar-mcus"
      }
    },
    {
      "category": "readme",
      "id": "pastel-palette-showcase",
      "name": "Pastel palette showcase",
      "group": "Established",
      "kind": "Visual",
      "era": "Early 2020s",
      "desc": "The README doubles as a color specimen. Named swatches, alternate flavors and sample applications let the reader judge the theme before installing it.",
      "sample": "Harbor palette|Fog · Moss · Blossom|Dusk · Dawn",
      "basis": "Catppuccin dates its first GitHub release to December 2021. Its README presents four named palettes with individual color values.",
      "url": "https://github.com/catppuccin/catppuccin",
      "links": [
        {
          "url": "https://catppuccin.com/blog/celebrating-three-years-of-catppuccin/"
        }
      ],
      "drawn": "images/readme/drawn/pastel-palette-showcase.svg",
      "real": {
        "image": "images/readme/real/pastel-palette-showcase.webp",
        "kind": "screenshot",
        "sourceTitle": "catppuccin/catppuccin: 😸 Soothing pastel theme for the high-spirited!",
        "sourceUrl": "https://github.com/catppuccin/catppuccin",
        "author": "Catppuccin",
        "licence": "MIT",
        "licenceUrl": "https://github.com/catppuccin/catppuccin/blob/d09787dd98ca6fba08af5ef2ae94a7e09f17daca/LICENSE",
        "notices": [
          "licences/catppuccin/catppuccin/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "self-updating-activity-digest",
      "name": "Self-updating activity digest",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "A scheduled job refreshes recent releases, writing or work. Dates tell a returning reader what changed since their previous visit.",
      "sample": "Latest releases|Sep 14 · Fieldkit 2.0|Sep 10 · Map CLI|Recent writing",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://simonwillison.net/2020/jul/10/self-updating-profile-readme/",
      "drawn": "images/readme/drawn/self-updating-activity-digest.svg",
      "real": {
        "image": "images/readme/real/self-updating-activity-digest.webp",
        "kind": "screenshot",
        "sourceTitle": "simonw/simonw: https://simonwillison.net/2020/Jul/10/self-updating-profile-readme/",
        "sourceUrl": "https://github.com/simonw/simonw"
      }
    },
    {
      "category": "readme",
      "id": "developer-calling-card",
      "name": "Developer calling card",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "A brief first-person introduction ends with one or two contact links. The most useful versions name the work a visitor can ask about.",
      "sample": "Hi, I'm Sam.|I build mapping tools.|Projects · Get in touch",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://docs.github.com/en/account-and-profile/how-tos/profile-customization/managing-your-profile-readme",
      "drawn": "images/readme/drawn/developer-calling-card.svg",
      "real": {
        "image": "images/readme/real/developer-calling-card.webp",
        "kind": "screenshot",
        "sourceTitle": "kathryncodes/kathryncodes",
        "sourceUrl": "https://github.com/kathryncodes/kathryncodes"
      }
    },
    {
      "category": "readme",
      "id": "code-as-biography",
      "name": "Code-as-biography",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "A valid-looking object or function introduces a person. Fields such as interests, tools and current work replace the usual paragraphs.",
      "sample": "const sam = {|  builds: \"maps\",|  uses: \"Rust\"|}",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#code-mode-%E2%80%8D",
      "drawn": "images/readme/drawn/code-as-biography.svg",
      "real": {
        "image": "images/readme/real/code-as-biography.webp",
        "kind": "screenshot",
        "sourceTitle": "Thaiane/Thaiane",
        "sourceUrl": "https://github.com/Thaiane/Thaiane"
      }
    },
    {
      "category": "readme",
      "id": "stats-dashboard",
      "name": "Stats dashboard",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "Generated cards summarize contributions or languages across repositories. A date range helps readers interpret the numbers.",
      "sample": "This year|118 commits|24 reviews|7 projects",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://github.com/anuraghazra/github-readme-stats",
      "drawn": "images/readme/drawn/stats-dashboard.svg",
      "real": {
        "image": "images/readme/real/stats-dashboard.webp",
        "kind": "screenshot",
        "sourceTitle": "DenverCoder1/DenverCoder1: Jonah Lawrence's Profile README",
        "sourceUrl": "https://github.com/DenverCoder1/DenverCoder1"
      }
    },
    {
      "category": "readme",
      "id": "playable-profile",
      "name": "Playable profile",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "A persistent board invites visitors to choose a move through links or issues. Automation writes the resulting game state back into the README.",
      "sample": "Community chess|8  ♜ ♞ ♝ ♛|7  ♟ ♟ ♟ ♟|Choose a move",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://github.com/timburgan/timburgan",
      "drawn": "images/readme/drawn/playable-profile.svg",
      "real": {
        "image": "images/readme/real/playable-profile.webp",
        "kind": "screenshot",
        "sourceTitle": "timburgan/timburgan: Play chess via GitHub",
        "sourceUrl": "https://github.com/timburgan/timburgan"
      }
    },
    {
      "category": "readme",
      "id": "retro-terminal-profile",
      "name": "Retro terminal profile",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "An introduction looks like a shell session, using prompts and aligned output. A reader learns about the author by following the simulated commands.",
      "sample": "$ whoami|sam, systems engineer|$ cat projects|fieldkit   tide",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#retro-",
      "drawn": "images/readme/drawn/retro-terminal-profile.svg",
      "real": {
        "image": "images/readme/real/retro-terminal-profile.webp",
        "kind": "screenshot",
        "sourceTitle": "Bernardo-Txa/Bernardo-Txa: Animated terminal-style GitHub profile README",
        "sourceUrl": "https://github.com/Bernardo-Txa/Bernardo-Txa"
      }
    },
    {
      "category": "readme",
      "id": "typing-banner",
      "name": "Typing banner",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "One animated line types and erases successive introductions. A short static description underneath preserves the message for readers who skip the animation.",
      "sample": "Hi, I'm Sam_|I build tools_|Field notes & projects",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://github.com/DenverCoder1/readme-typing-svg",
      "drawn": "images/readme/drawn/typing-banner.svg",
      "real": {
        "image": "images/readme/real/typing-banner.webp",
        "kind": "screenshot",
        "sourceTitle": "DenverCoder1/readme-typing-svg: ⚡ Dynamically generated, customizable SVG that gives the appearance of typing and deleting text for use on your profile page, repositories, or website.",
        "sourceUrl": "https://github.com/DenverCoder1/readme-typing-svg",
        "author": "Jonah Lawrence",
        "licence": "MIT",
        "licenceUrl": "https://github.com/DenverCoder1/readme-typing-svg/blob/6cc43203b8456f953bc2da1855720652b0bbf23e/LICENSE",
        "notices": [
          "licences/DenverCoder1/readme-typing-svg/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "tech-stack-icon-wall",
      "name": "Tech-stack icon wall",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "A compact grid groups language, tool and platform marks. Visible names let unfamiliar readers identify each mark.",
      "sample": "My toolkit|Rust · Go · Lua|Linux · Git · Podman",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#icons-",
      "drawn": "images/readme/drawn/tech-stack-icon-wall.svg",
      "real": {
        "image": "images/readme/real/tech-stack-icon-wall.webp",
        "kind": "screenshot",
        "sourceTitle": "vbriand/vbriand: Yet another profile readme, but this one's mine!",
        "sourceUrl": "https://github.com/vbriand/vbriand"
      }
    },
    {
      "category": "readme",
      "id": "illustrated-character-profile",
      "name": "Illustrated character profile",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "A mascot, avatar or anime scene sets the visual tone, with a small caption connecting the illustration to the author's work.",
      "sample": "Night shift|Sketchbook of a toolmaker|Code · Art · Notes",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#anime-",
      "drawn": "images/readme/drawn/illustrated-character-profile.svg"
    },
    {
      "category": "readme",
      "id": "ascii-portrait",
      "name": "ASCII portrait",
      "group": "Established",
      "kind": "Profile",
      "era": "Early 2020s",
      "desc": "Monospaced characters form an avatar or wordmark. The portrait can sit beside a short, plain-text biography.",
      "sample": " /\\_/\\| ( o.o )|  > ^ <|sam / open-source tools",
      "basis": "The era refers to GitHub's July 2020 profile README launch. The linked example illustrates this profile family; individual variants may be younger.",
      "url": "https://news.ycombinator.com/item?id=23807881",
      "drawn": "images/readme/drawn/ascii-portrait.svg"
    },
    {
      "category": "readme",
      "id": "runnable-notebook-launchpad",
      "name": "Runnable notebook launchpad",
      "group": "Established",
      "kind": "Structure",
      "era": "Late 2010s",
      "desc": "A launch link opens a prepared environment so readers can execute the accompanying example on sample data.",
      "sample": "Coastal notebook|Launch in Binder|Open tides.ipynb|Run all cells",
      "basis": "A 2019 Binder teaching example documents the launch badge in a repository README.",
      "url": "https://mybinder.readthedocs.io/en/latest/howto/badges.html",
      "drawn": "images/readme/drawn/runnable-notebook-launchpad.svg",
      "real": {
        "image": "images/readme/real/runnable-notebook-launchpad.webp",
        "kind": "screenshot",
        "sourceTitle": "binder-examples/requirements: Simple requirements.txt based example",
        "sourceUrl": "https://github.com/binder-examples/requirements"
      }
    },
    {
      "category": "readme",
      "id": "model-card",
      "name": "Model card",
      "group": "Established",
      "kind": "Structure",
      "era": "Late 2010s",
      "desc": "A model's intended uses, evaluation and limitations sit beside its identity. Readers can judge whether a checkpoint fits their own setting.",
      "sample": "Coast classifier|Use: shoreline images|F1: 0.81|Limit: cloudy scenes",
      "basis": "The anchor is the 2018 model-card or dataset-datasheet proposal; today's Hub illustrates its implementation as README.md.",
      "url": "https://huggingface.co/docs/hub/model-cards",
      "drawn": "images/readme/drawn/model-card.svg",
      "real": {
        "image": "images/readme/real/model-card.webp",
        "kind": "screenshot",
        "sourceTitle": "models/validated/vision/classification/mobilenet/README.md at main · onnx/models",
        "sourceUrl": "https://github.com/onnx/models/blob/main/validated/vision/classification/mobilenet/README.md",
        "author": "onnx",
        "licence": "Apache-2.0",
        "licenceUrl": "https://github.com/onnx/models/blob/c5cae0f1942c8d7727372c7b1f6b485aa39e4421/LICENSE",
        "notices": [
          "licences/onnx/models/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "dataset-card",
      "name": "Dataset card",
      "group": "Established",
      "kind": "Structure",
      "era": "Late 2010s",
      "desc": "Provenance, collection methods, splits, licensing and known gaps explain the data that the repository distributes.",
      "sample": "Tide observations|2012–2021 · daily|Train / validation / test|Gap: offshore sensors",
      "basis": "The anchor is the 2018 model-card or dataset-datasheet proposal; today's Hub illustrates its implementation as README.md.",
      "url": "https://huggingface.co/docs/hub/datasets-cards",
      "drawn": "images/readme/drawn/dataset-card.svg",
      "real": {
        "image": "images/readme/real/dataset-card.webp",
        "kind": "screenshot",
        "sourceTitle": "google-research/goemotions at master · google-research/google-research",
        "sourceUrl": "https://github.com/google-research/google-research/tree/master/goemotions",
        "author": "google-research",
        "licence": "Apache-2.0",
        "licenceUrl": "https://github.com/google-research/google-research/blob/431d68437ec3689c6e0b9b01c1b0c58e50acd57d/LICENSE",
        "notices": [
          "licences/google-research/google-research/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "centered-product-masthead",
      "name": "Centered product masthead",
      "group": "Established",
      "kind": "Visual",
      "era": "Late 2010s",
      "desc": "A centered logo, product name and one-line promise introduce the project above a row of navigation links.",
      "sample": "FIELDKIT|Local tools for fieldwork|Docs · Demo · Report a bug",
      "basis": "The linked reference project began in 2018. Its README is an example of the family, and may have evolved since launch.",
      "url": "https://github.com/othneildrew/Best-README-Template",
      "drawn": "images/readme/drawn/centered-product-masthead.svg",
      "real": {
        "image": "images/readme/real/centered-product-masthead.webp",
        "kind": "screenshot",
        "sourceTitle": "emanuele-em/kanzo: Self-hosted, sharable kanban for humans and agents. One 4.7 MB binary, 5 MB of RAM, 10 to 60 tokens per agent reply, starts in 3 ms, zero setup.",
        "sourceUrl": "https://github.com/emanuele-em/kanzo"
      }
    },
    {
      "category": "readme",
      "id": "build-it-yourself-tutorial-index",
      "name": "Build-it-yourself tutorial index",
      "group": "Established",
      "kind": "Structure",
      "era": "Late 2010s",
      "desc": "Each entry identifies something to build and the language used. Readers pick a target and follow the linked implementation tutorial.",
      "sample": "Build a tiny database|Go · Write a storage engine|Rust · Parse a query|Python · Build an index",
      "basis": "The linked reference project began in 2018. Its README is an example of the family, and may have evolved since launch.",
      "url": "https://github.com/codecrafters-io/build-your-own-x",
      "drawn": "images/readme/drawn/build-it-yourself-tutorial-index.svg",
      "real": {
        "image": "images/readme/real/build-it-yourself-tutorial-index.webp",
        "kind": "screenshot",
        "sourceTitle": "codecrafters-io/build-your-own-x: Master programming by recreating your favorite technologies from scratch.",
        "sourceUrl": "https://github.com/codecrafters-io/build-your-own-x"
      }
    },
    {
      "category": "readme",
      "id": "operator-s-field-manual",
      "name": "Operator's field manual",
      "group": "Established",
      "kind": "Structure",
      "era": "Late 2010s",
      "desc": "Short command recipes are grouped by operational problem, making it easy to skim for a fix during day-to-day work.",
      "sample": "Inspect a service|$ systemctl status tide|Follow the log|$ journalctl -u tide -f",
      "basis": "The linked reference project began in 2018. Its README is an example of the family, and may have evolved since launch.",
      "url": "https://github.com/trimstray/the-book-of-secret-knowledge",
      "drawn": "images/readme/drawn/operator-s-field-manual.svg",
      "real": {
        "image": "images/readme/real/operator-s-field-manual.webp",
        "kind": "screenshot",
        "sourceTitle": "jlevy/the-art-of-command-line: Master the command line, in one page",
        "sourceUrl": "https://github.com/jlevy/the-art-of-command-line",
        "author": "Joshua Levy and contributors",
        "licence": "CC BY-SA 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
      }
    },
    {
      "category": "readme",
      "id": "curriculum-and-study-plan",
      "name": "Curriculum and study plan",
      "group": "Established",
      "kind": "Structure",
      "era": "Late 2010s",
      "desc": "An ordered path links topics to readings, exercises and self-tests. Readers can tell what they should learn before starting the next unit.",
      "sample": "Systems primer|1 · Caching|2 · Replication|Practice: design a feed",
      "basis": "The reference project dates to 2017, or the feature is present in GitHub's 2017 formal Markdown specification.",
      "url": "https://github.com/donnemartin/system-design-primer",
      "drawn": "images/readme/drawn/curriculum-and-study-plan.svg",
      "real": {
        "image": "images/readme/real/curriculum-and-study-plan.webp",
        "kind": "screenshot",
        "sourceTitle": "donnemartin/system-design-primer: Learn how to design large-scale systems. Prep for the system design interview. Includes Anki flashcards.",
        "sourceUrl": "https://github.com/donnemartin/system-design-primer",
        "author": "Donne Martin",
        "licence": "CC BY 4.0",
        "licenceUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    },
    {
      "category": "readme",
      "id": "app-store-showcase",
      "name": "App-store showcase",
      "group": "Established",
      "kind": "Visual",
      "era": "Late 2010s",
      "desc": "Store links and mobile screenshots put the user-facing app up front. Build instructions appear further down for contributors.",
      "sample": "Tide Pocket|iOS   Android|Today · Map · Alerts",
      "basis": "The reference project dates to 2017, or the feature is present in GitHub's 2017 formal Markdown specification.",
      "url": "https://github.com/gitpoint/git-point",
      "drawn": "images/readme/drawn/app-store-showcase.svg",
      "real": {
        "image": "images/readme/real/app-store-showcase.webp",
        "kind": "screenshot",
        "sourceTitle": "organicmaps/organicmaps: 🍃 Organic Maps is a free Android & iOS offline maps app for more than 12M travelers, tourists, hikers, and cyclists. It uses crowd-sourced OpenStreetMap data and is developed with love by the community. No ads, no tracking, no data collection, no crapware. Please donate to support the development!",
        "sourceUrl": "https://github.com/organicmaps/organicmaps"
      }
    },
    {
      "category": "readme",
      "id": "comparison-matrix",
      "name": "Comparison matrix",
      "group": "Established",
      "kind": "Structure",
      "era": "Late 2010s",
      "desc": "Options form columns and capabilities form rows, making trade-offs visible without reading a series of feature descriptions.",
      "sample": "Feature   Local   Cloud|Offline      yes      no|Shared      no      yes",
      "basis": "The reference project dates to 2017, or the feature is present in GitHub's 2017 formal Markdown specification.",
      "url": "https://github.github.com/gfm/#tables-extension-",
      "drawn": "images/readme/drawn/comparison-matrix.svg",
      "real": {
        "image": "images/readme/real/comparison-matrix.webp",
        "kind": "screenshot",
        "sourceTitle": "finish06/homepad: Self-hosted homelab dashboard for the whole household: per-person favorites, live service health, OIDC login, installable PWA. MIT.",
        "sourceUrl": "https://github.com/finish06/homepad",
        "author": "Caleb Dunn",
        "licence": "MIT",
        "licenceUrl": "https://github.com/finish06/homepad/blob/87874ae3b20fd92b296a8f04cfb9c0d509425833/LICENSE",
        "notices": [
          "licences/finish06/homepad/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "compatibility-matrix",
      "name": "Compatibility matrix",
      "group": "Established",
      "kind": "Structure",
      "era": "Late 2010s",
      "desc": "Platform or runtime names align against supported versions. Use it when readers need to know whether a combination will work.",
      "sample": "Runtime   Linux   macOS|v2.x         yes      yes|v1.x         yes      no",
      "basis": "The reference project dates to 2017, or the feature is present in GitHub's 2017 formal Markdown specification.",
      "url": "https://github.github.com/gfm/#tables-extension-",
      "drawn": "images/readme/drawn/compatibility-matrix.svg",
      "real": {
        "image": "images/readme/real/compatibility-matrix.webp",
        "kind": "screenshot",
        "sourceTitle": "sass/node-sass: :rainbow: Node.js bindings to libsass",
        "sourceUrl": "https://github.com/sass/node-sass",
        "author": "Andrew Nesbitt",
        "licence": "MIT",
        "licenceUrl": "https://github.com/sass/node-sass/blob/107ded9434cfca43dbd9dfbaeb5c349228bf5cee/LICENSE",
        "notices": [
          "licences/sass/node-sass/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "standard-readme",
      "name": "Standard README",
      "group": "Established",
      "kind": "Structure",
      "era": "Mid-2010s",
      "desc": "A predictable sequence covers purpose, installation, usage, maintainers, contributing and license. Readers know where to look across a family of packages.",
      "sample": "Fieldkit|Installation|Usage|Contributing · License",
      "basis": "The Standard Readme project provides a mid-2010s reference for this convention.",
      "url": "https://github.com/RichardLitt/standard-readme",
      "drawn": "images/readme/drawn/standard-readme.svg",
      "real": {
        "image": "images/readme/real/standard-readme.webp",
        "kind": "screenshot",
        "sourceTitle": "RichardLitt/standard-readme: A standard style for README files",
        "sourceUrl": "https://github.com/RichardLitt/standard-readme",
        "author": "Richard Littauer",
        "licence": "MIT",
        "licenceUrl": "https://github.com/RichardLitt/standard-readme/blob/5d18ad4db6a39fde5dc845258828153eda9828e8/LICENSE",
        "notices": [
          "licences/RichardLitt/standard-readme/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "screenshot-first-showcase",
      "name": "Screenshot-first showcase",
      "group": "Established",
      "kind": "Visual",
      "era": "Mid-2010s",
      "desc": "A still image of the product sits before the installation instructions. It lets readers decide quickly whether the tool solves their problem.",
      "sample": "Tide Monitor|Harbor level: 2.4 m|Live chart · 24 hours",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/ai/size-limit",
      "drawn": "images/readme/drawn/screenshot-first-showcase.svg"
    },
    {
      "category": "readme",
      "id": "animated-gif-demo",
      "name": "Animated GIF demo",
      "group": "Established",
      "kind": "Visual",
      "era": "Mid-2010s",
      "desc": "A short repeating capture demonstrates a single interaction. A caption names the action so the reader knows where to look.",
      "sample": "Quick capture|Select → trim → export|Looping demo",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/amitmerchant1990/electron-markdownify",
      "drawn": "images/readme/drawn/animated-gif-demo.svg"
    },
    {
      "category": "readme",
      "id": "before-and-after-comparison",
      "name": "Before-and-after comparison",
      "group": "Established",
      "kind": "Visual",
      "era": "Mid-2010s",
      "desc": "Matched inputs and outputs sit next to each other. Converters, formatters and themes benefit because a reader can inspect precisely what changed.",
      "sample": "Markdown source|# Tides|Rendered heading|Tides",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/JoyHak/MarkdownToBBCode",
      "drawn": "images/readme/drawn/before-and-after-comparison.svg"
    },
    {
      "category": "readme",
      "id": "feature-gallery",
      "name": "Feature gallery",
      "group": "Established",
      "kind": "Visual",
      "era": "Mid-2010s",
      "desc": "Each capability gets its own captioned preview, so a reader can recognize a feature before learning its name.",
      "sample": "Explore the tools|Map view|History view|Compare view",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/gitpoint/git-point",
      "drawn": "images/readme/drawn/feature-gallery.svg",
      "real": {
        "image": "images/readme/real/feature-gallery.webp",
        "kind": "screenshot",
        "sourceTitle": "openflowkit/openflowkit: Free, open-source diagram canvas. Draw it, write it as code (Mermaid, D2, Structurizr in), ask any AI model or a local one, let Claude Code edit it live over MCP, or map a GitHub repo with every arrow cited to a file and line. MIT, local-first, no account.",
        "sourceUrl": "https://github.com/openflowkit/openflowkit",
        "author": "Varun",
        "licence": "MIT",
        "licenceUrl": "https://github.com/openflowkit/openflowkit/blob/1e87d40c7e55797a09c3c407308b95a5912c8571/LICENSE",
        "notices": [
          "licences/openflowkit/openflowkit/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "mascot-led-identity",
      "name": "Mascot-led identity",
      "group": "Established",
      "kind": "Visual",
      "era": "Mid-2010s",
      "desc": "A character carries the project's personality across its header, illustrations and section dividers.",
      "sample": "Meet Pip|A pocket-sized helper|Getting started",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/doomemacs/core",
      "drawn": "images/readme/drawn/mascot-led-identity.svg",
      "real": {
        "image": "images/readme/real/mascot-led-identity.webp",
        "kind": "screenshot",
        "sourceTitle": "doomemacs/core: An Emacs framework for the stubborn martian hacker",
        "sourceUrl": "https://github.com/doomemacs/core"
      }
    },
    {
      "category": "readme",
      "id": "emoji-signposts",
      "name": "Emoji signposts",
      "group": "Established",
      "kind": "Visual",
      "era": "Mid-2010s",
      "desc": "Consistent symbols help readers locate common sections on a long page. The accompanying words still identify every destination.",
      "sample": "✦ Features|↓ Install|▷ Try it|♡ Contribute",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/nhn/tui.editor",
      "drawn": "images/readme/drawn/emoji-signposts.svg",
      "real": {
        "image": "images/readme/real/emoji-signposts.webp",
        "kind": "screenshot",
        "sourceTitle": "nhn/tui.editor: 🍞📝 Markdown WYSIWYG Editor. GFM Standard + Chart & UML Extensible.",
        "sourceUrl": "https://github.com/nhn/tui.editor",
        "author": "NHN Cloud Corp",
        "licence": "MIT",
        "licenceUrl": "https://github.com/nhn/tui.editor/blob/892eb6f7941a77f12bab9bee80d01d048ce42907/LICENSE",
        "notices": [
          "licences/nhn/tui.editor/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "collapsible-handbook",
      "name": "Collapsible handbook",
      "group": "Established",
      "kind": "Structure",
      "era": "Mid-2010s",
      "desc": "Expandable sections hide platform-specific instructions or advanced cases until a reader chooses the one that applies.",
      "sample": "Install Fieldkit|▸ Linux|▸ macOS|▸ From source",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/release-it/release-it",
      "drawn": "images/readme/drawn/collapsible-handbook.svg",
      "real": {
        "image": "images/readme/real/collapsible-handbook.webp",
        "kind": "screenshot",
        "sourceTitle": "ajeetdsouza/zoxide: A smarter cd command. Supports all major shells.",
        "sourceUrl": "https://github.com/ajeetdsouza/zoxide",
        "author": "Ajeet D'Souza",
        "licence": "MIT",
        "licenceUrl": "https://github.com/ajeetdsouza/zoxide/blob/155acd3c836306a662b02983e4b77bcfe3a5e9dd/LICENSE",
        "notices": [
          "licences/ajeetdsouza/zoxide/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "language-gateway",
      "name": "Language gateway",
      "group": "Established",
      "kind": "Structure",
      "era": "Mid-2010s",
      "desc": "A language selector comes before the introduction, linking to parallel README files whose section order stays consistent.",
      "sample": "Fieldkit|English · Português · 日本語|## Getting started",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/gofiber/fiber",
      "drawn": "images/readme/drawn/language-gateway.svg",
      "real": {
        "image": "images/readme/real/language-gateway.webp",
        "kind": "screenshot",
        "sourceTitle": "firstcontributions/first-contributions: 🚀✨ Help beginners to contribute to open source projects",
        "sourceUrl": "https://github.com/firstcontributions/first-contributions"
      }
    },
    {
      "category": "readme",
      "id": "faq-index",
      "name": "FAQ index",
      "group": "Established",
      "kind": "Structure",
      "era": "Mid-2010s",
      "desc": "Reader questions become headings. Each answer resolves one concrete decision or points to a longer explanation.",
      "sample": "Common questions|Can I run it offline?|Where is data stored?|How do I upgrade?",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/github-changelog-generator/github-changelog-generator",
      "drawn": "images/readme/drawn/faq-index.svg",
      "real": {
        "image": "images/readme/real/faq-index.webp",
        "kind": "screenshot",
        "sourceTitle": "github-changelog-generator/github-changelog-generator: Automatically generate change log from your tags, issues, labels and pull requests on GitHub.",
        "sourceUrl": "https://github.com/github-changelog-generator/github-changelog-generator",
        "author": "Petr Korolev",
        "licence": "MIT",
        "licenceUrl": "https://github.com/github-changelog-generator/github-changelog-generator/blob/bbef204834bd7905648ed9968e9f2f4f2a231274/LICENSE",
        "notices": [
          "licences/github-changelog-generator/github-changelog-generator/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "design-philosophy-essay",
      "name": "Design philosophy essay",
      "group": "Established",
      "kind": "Structure",
      "era": "Mid-2010s",
      "desc": "A sustained argument explains the problem, assumptions and trade-offs behind the project before turning to usage.",
      "sample": "Why events?|A UI changes over time.|Model the transitions.|Then draw the view.",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/Day8/re-frame",
      "drawn": "images/readme/drawn/design-philosophy-essay.svg",
      "real": {
        "image": "images/readme/real/design-philosophy-essay.webp",
        "kind": "screenshot",
        "sourceTitle": "t3-oss/create-t3-app: The best way to start a full-stack, typesafe Next.js app",
        "sourceUrl": "https://github.com/t3-oss/create-t3-app",
        "author": "Shoubhit Dash",
        "licence": "MIT",
        "licenceUrl": "https://github.com/t3-oss/create-t3-app/blob/4709861f7e67a15564c0460c13e7b4b6cfcae40d/LICENSE",
        "notices": [
          "licences/t3-oss/create-t3-app/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "api-mini-reference",
      "name": "API mini-reference",
      "group": "Established",
      "kind": "Structure",
      "era": "Mid-2010s",
      "desc": "Repeated signatures, parameters and return values let readers look up the public interface directly in the README.",
      "sample": "open(path)|Returns a Stream|read(stream, n)|Returns up to n bytes",
      "basis": "The Awesome README collection began in 2015. The linked repository illustrates a family from that collection; its current design may be newer.",
      "url": "https://github.com/MananTank/radioactive-state",
      "drawn": "images/readme/drawn/api-mini-reference.svg",
      "real": {
        "image": "images/readme/real/api-mini-reference.webp",
        "kind": "screenshot",
        "sourceTitle": "sindresorhus/slugify: Slugify a string",
        "sourceUrl": "https://github.com/sindresorhus/slugify",
        "author": "Sindre Sorhus",
        "licence": "MIT",
        "licenceUrl": "https://github.com/sindresorhus/slugify/blob/99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7/license",
        "notices": [
          "licences/sindresorhus/slugify/license.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "awesome-list",
      "name": "Awesome list",
      "group": "Established",
      "kind": "Structure",
      "era": "Mid-2010s",
      "desc": "The README itself is the collection. Short annotations and topic headings help readers choose among curated resources.",
      "sample": "Awesome field tools|Mapping|· Trace — route editor|· Buoy — tide viewer",
      "basis": "The linked 2014 project or platform announcement provides the dating anchor.",
      "url": "https://github.com/sindresorhus/awesome",
      "drawn": "images/readme/drawn/awesome-list.svg",
      "real": {
        "image": "images/readme/real/awesome-list.webp",
        "kind": "screenshot",
        "sourceTitle": "sindresorhus/awesome: 😎 Awesome lists about all kinds of interesting topics [NOTE: Pull requests are temporarily disabled until I have a chance to catch up with the existing ones]",
        "sourceUrl": "https://github.com/sindresorhus/awesome",
        "author": "Sindre Sorhus",
        "licence": "CC0 1.0",
        "licenceUrl": "https://raw.githubusercontent.com/sindresorhus/awesome/HEAD/license"
      }
    },
    {
      "category": "readme",
      "id": "public-roadmap",
      "name": "Public roadmap",
      "group": "Established",
      "kind": "Structure",
      "era": "Mid-2010s",
      "desc": "Checkboxes separate delivered milestones from planned work. Readers can scan what is available and what remains open.",
      "sample": "Release roadmap|[x] Local storage|[x] CSV export|[ ] Shared notebooks",
      "basis": "The linked 2014 project or platform announcement provides the dating anchor.",
      "url": "https://blog.github.com/news-insights/product-news/task-lists-in-all-markdown-documents/",
      "drawn": "images/readme/drawn/public-roadmap.svg",
      "real": {
        "image": "images/readme/real/public-roadmap.webp",
        "kind": "screenshot",
        "sourceTitle": "jasoncronje/print-kit: Claude Code plugin for designing OpenSCAD parts for your own 3D printer",
        "sourceUrl": "https://github.com/jasoncronje/print-kit",
        "author": "Jason Cronje",
        "licence": "MIT",
        "licenceUrl": "https://github.com/jasoncronje/print-kit/blob/240a805fd7dba789e71370d2227752ab3c2ffabb/LICENSE",
        "notices": [
          "licences/jasoncronje/print-kit/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "one-click-deployment",
      "name": "One-click deployment",
      "group": "Established",
      "kind": "Structure",
      "era": "Mid-2010s",
      "desc": "A deploy button launches a hosted instance. Configuration notes follow for readers who need to customize the default deployment.",
      "sample": "Fieldkit server|Deploy to Heroku|Set your region|Open the app",
      "basis": "The linked 2014 project or platform announcement provides the dating anchor.",
      "url": "https://www.heroku.com/blog/heroku-button/",
      "drawn": "images/readme/drawn/one-click-deployment.svg",
      "real": {
        "image": "images/readme/real/one-click-deployment.webp",
        "kind": "screenshot",
        "sourceTitle": "supabase-community/nextjs-subscription-payments: Clone, deploy, and fully customize a SaaS subscription application with Next.js.",
        "sourceUrl": "https://github.com/supabase-community/nextjs-subscription-payments"
      }
    },
    {
      "category": "readme",
      "id": "status-badge-strip",
      "name": "Status badge strip",
      "group": "Established",
      "kind": "Visual",
      "era": "Early 2010s",
      "desc": "A horizontal row reports build status, package version, coverage or licensing. Each badge can link to the data behind it.",
      "sample": "Fieldkit|build · passing|coverage · 92%|license · MIT",
      "basis": "Shields' badge design specification and thoughtbot's README guide both date to 2013.",
      "url": "https://github.com/badges/shields",
      "drawn": "images/readme/drawn/status-badge-strip.svg",
      "real": {
        "image": "images/readme/real/status-badge-strip.webp",
        "kind": "screenshot",
        "sourceTitle": "fastapi/fastapi: FastAPI framework, high performance, easy to learn, fast to code, ready for production",
        "sourceUrl": "https://github.com/fastapi/fastapi"
      }
    },
    {
      "category": "readme",
      "id": "example-first-quickstart",
      "name": "Example-first quickstart",
      "group": "Established",
      "kind": "Structure",
      "era": "Early 2010s",
      "desc": "A small, runnable example demonstrates value before explaining every option. Show the output so the reader knows when it worked.",
      "sample": "Try it|$ tide next harbor|High tide at 14:26|See all options",
      "basis": "Shields' badge design specification and thoughtbot's README guide both date to 2013.",
      "url": "https://thoughtbot.com/blog/how-to-write-a-great-readme",
      "drawn": "images/readme/drawn/example-first-quickstart.svg",
      "real": {
        "image": "images/readme/real/example-first-quickstart.webp",
        "kind": "screenshot",
        "sourceTitle": "sindresorhus/slugify: Slugify a string",
        "sourceUrl": "https://github.com/sindresorhus/slugify",
        "author": "Sindre Sorhus",
        "licence": "MIT",
        "licenceUrl": "https://github.com/sindresorhus/slugify/blob/99b35c2b0d6ccfad2b96ba9ce6997c6365b9a4b7/license",
        "notices": [
          "licences/sindresorhus/slugify/license.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "problem-and-solution-narrative",
      "name": "Problem-and-solution narrative",
      "group": "Established",
      "kind": "Structure",
      "era": "Early 2010s",
      "desc": "A recognizable frustration opens the page, followed by a concrete example of how the project changes the reader's workflow.",
      "sample": "Three logs, one incident|Searching by hand is slow.|Merge them by timestamp.|Find the first error.",
      "basis": "Shields' badge design specification and thoughtbot's README guide both date to 2013.",
      "url": "https://thoughtbot.com/blog/how-to-write-a-great-readme",
      "drawn": "images/readme/drawn/problem-and-solution-narrative.svg",
      "real": {
        "image": "images/readme/real/problem-and-solution-narrative.webp",
        "kind": "screenshot",
        "sourceTitle": "cross-env · The problem / This solution",
        "sourceUrl": "https://github.com/kentcdodds/cross-env",
        "author": "Kent C. Dodds",
        "licence": "MIT",
        "licenceUrl": "https://github.com/kentcdodds/cross-env/blob/9951937a7d3d4a1ea7bd2ce3133bcfb687125813/LICENSE",
        "notices": [
          "licences/kentcdodds/cross-env/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "terminal-recording",
      "name": "Terminal recording",
      "group": "Established",
      "kind": "Visual",
      "era": "Early 2010s",
      "desc": "A recorded shell session shows prompts, keystrokes and output in sequence. A linked player can let visitors pause or replay at their own pace.",
      "sample": "$ tide watch|Reading harbor feed…|2.4 m  rising|00:04 / 00:18",
      "basis": "The source documents a 2012 milestone for terminal recordings or contributor guidance.",
      "url": "https://docs.asciinema.org/history/",
      "drawn": "images/readme/drawn/terminal-recording.svg",
      "real": {
        "image": "images/readme/real/terminal-recording.webp",
        "kind": "screenshot",
        "sourceTitle": "olafrv/blinkstick_square: BlinkStick Square RESTful API server and test Python3 scripts (Unofficial)",
        "sourceUrl": "https://github.com/olafrv/blinkstick_square"
      }
    },
    {
      "category": "readme",
      "id": "contributor-onboarding",
      "name": "Contributor onboarding",
      "group": "Established",
      "kind": "Structure",
      "era": "Early 2010s",
      "desc": "Local setup, tests and a first patch form the main route through the project. Many projects link from this entry point to CONTRIBUTING.md.",
      "sample": "Your first patch|1 · Clone the repo|2 · Run the tests|3 · Open a pull request",
      "basis": "The source documents a 2012 milestone for terminal recordings or contributor guidance.",
      "url": "https://blog.github.com/news-insights/contributing-guidelines/",
      "drawn": "images/readme/drawn/contributor-onboarding.svg",
      "real": {
        "image": "images/readme/real/contributor-onboarding.webp",
        "kind": "screenshot",
        "sourceTitle": "firstcontributions/first-contributions: 🚀✨ Help beginners to contribute to open source projects",
        "sourceUrl": "https://github.com/firstcontributions/first-contributions"
      }
    },
    {
      "category": "readme",
      "id": "readme-as-design-specification",
      "name": "README as design specification",
      "group": "Established",
      "kind": "Structure",
      "era": "Early 2010s",
      "desc": "An imagined usage example defines the interface before implementation. This helps the team discuss the experience it actually wants to build.",
      "sample": "Proposed interface|$ tide next --port west|14:26 high tide|Expected behavior",
      "basis": "Tom Preston-Werner's 2010 essay describes README-driven development.",
      "url": "https://tom.preston-werner.com/2010/08/23/readme-driven-development.html",
      "drawn": "images/readme/drawn/readme-as-design-specification.svg",
      "real": {
        "image": "images/readme/real/readme-as-design-specification.webp",
        "kind": "screenshot",
        "sourceTitle": "toml-lang/toml at v0.1.0",
        "sourceUrl": "https://github.com/toml-lang/toml/tree/v0.1.0",
        "author": "Tom Preston-Werner",
        "licence": "MIT",
        "licenceUrl": "https://github.com/toml-lang/toml/blob/5ef84d506bd3632d898d6bccce4d9ce713a4614e/LICENSE",
        "notices": [
          "licences/toml-lang/toml/LICENSE.txt"
        ]
      }
    },
    {
      "category": "readme",
      "id": "internals-first-technical-memo",
      "name": "Internals-first technical memo",
      "group": "Established",
      "kind": "Structure",
      "era": "2005",
      "desc": "A technical note introduces the underlying objects and storage format. It serves readers who need to understand or implement the system.",
      "sample": "Storage layout|Objects are immutable.|Trees refer to objects.|The index tracks paths.",
      "basis": "Git's April 2005 initial commit contains a plain-text README explaining its internal data model.",
      "url": "https://github.com/git/git/blob/e83c5163316f89bfbde7d9ab23ca2e25604af290/README",
      "drawn": "images/readme/drawn/internals-first-technical-memo.svg",
      "real": {
        "image": "images/readme/real/internals-first-technical-memo.webp",
        "kind": "screenshot",
        "sourceTitle": "git/README at e83c5163316f89bfbde7d9ab23ca2e25604af290 · git/git",
        "sourceUrl": "https://github.com/git/git/blob/e83c5163316f89bfbde7d9ab23ca2e25604af290/README"
      }
    },
    {
      "category": "readme",
      "id": "release-handoff",
      "name": "Release handoff",
      "group": "Established",
      "kind": "Structure",
      "era": "1991",
      "desc": "A version, hardware requirements and known limitations tell the recipient what this particular distribution can do.",
      "sample": "Tide release 0.1|Supported hardware|Known limitations|Installation notes",
      "basis": "Linux 0.01's release notes from 1991 illustrate the pre-Markdown distribution-note tradition.",
      "url": "https://kernel.googlesource.com/pub/scm/linux/kernel/git/nico/archive/+/v0.01",
      "drawn": "images/readme/drawn/release-handoff.svg",
      "real": {
        "image": "images/readme/real/release-handoff.webp",
        "kind": "screenshot",
        "sourceTitle": "linux-0.01/README at master · kalamangga-net/linux-0.01",
        "sourceUrl": "https://github.com/kalamangga-net/linux-0.01/blob/master/README"
      }
    },
    {
      "category": "readme",
      "id": "plain-text-distribution-manifest",
      "name": "Plain-text distribution manifest",
      "group": "Established",
      "kind": "Visual",
      "era": "1974",
      "desc": "A simple monospaced note inventories the files in a distribution, explains their requirements and records sample results.",
      "sample": "CONTENTS OF THIS TAPE|SRC   source files|IN    test data|OUT   expected output",
      "basis": "A surviving DECUS tape README is signed November 27, 1974. This is a plain-text ancestor of README.md.",
      "url": "https://pdp-10.trailing-edge.com/decus_20tap3_198111/01/decus/20-0079/readme.txt.html",
      "drawn": "images/readme/drawn/plain-text-distribution-manifest.svg",
      "real": {
        "image": "images/readme/real/plain-text-distribution-manifest.webp",
        "kind": "screenshot",
        "sourceTitle": "vim/README.txt at master · vim/vim",
        "sourceUrl": "https://github.com/vim/vim/blob/master/README.txt"
      }
    },
    {
      "category": "ui",
      "id": "liquid-glass",
      "name": "Liquid Glass",
      "group": "Emerging",
      "period": "2025",
      "note": "Clear, lens-like controls bend light at their edges.",
      "drawn": "images/ui/drawn/liquid-glass.svg"
    },
    {
      "category": "ui",
      "id": "material-3-expressive",
      "name": "Material 3 Expressive",
      "group": "Emerging",
      "period": "2025",
      "note": "Elastic shapes, generous type and lively color give controls personality.",
      "drawn": "images/ui/drawn/material-3-expressive.svg"
    },
    {
      "category": "ui",
      "id": "elevated-brutalism",
      "name": "Elevated Brutalism",
      "group": "Emerging",
      "period": "2025–2026",
      "note": "Raw grids and emphatic rules meet carefully spaced typography.",
      "drawn": "images/ui/drawn/elevated-brutalism.svg"
    },
    {
      "category": "ui",
      "id": "tactile-maximalism",
      "name": "Tactile Maximalism",
      "group": "Emerging",
      "period": "2025–2026",
      "note": "Plush textures, dimensional lettering and dense layers invite touch.",
      "drawn": "images/ui/drawn/tactile-maximalism.svg"
    },
    {
      "category": "ui",
      "id": "nature-distilled",
      "name": "Nature Distilled",
      "group": "Emerging",
      "period": "2026",
      "note": "Botanical forms and mineral colors reduce landscapes to their essentials.",
      "drawn": "images/ui/drawn/nature-distilled.svg"
    },
    {
      "category": "ui",
      "id": "museumcore",
      "name": "Museumcore",
      "group": "Emerging",
      "period": "2025–2026",
      "note": "Archival labels, specimen studies and quiet serif typography borrow from museum collections.",
      "drawn": "images/ui/drawn/museumcore.svg"
    },
    {
      "category": "ui",
      "id": "retrofuture-femme",
      "name": "Retrofuture Femme",
      "group": "Emerging",
      "period": "2026",
      "note": "Pearlescent surfaces, cosmetic pinks and chrome recall imagined futures.",
      "drawn": "images/ui/drawn/retrofuture-femme.svg"
    },
    {
      "category": "ui",
      "id": "hyperrealism",
      "name": "Hyperrealism",
      "group": "Emerging",
      "period": "2025–2026",
      "note": "Precisely rendered materials make a digital object feel tangible.",
      "drawn": "images/ui/drawn/hyperrealism.svg"
    },
    {
      "category": "ui",
      "id": "exaggerated-hierarchy",
      "name": "Exaggerated Hierarchy",
      "group": "Emerging",
      "period": "2025–2026",
      "note": "Oversized type and abrupt changes of scale direct the eye.",
      "drawn": "images/ui/drawn/exaggerated-hierarchy.svg"
    },
    {
      "category": "ui",
      "id": "human-crafted-digital",
      "name": "Human-crafted Digital",
      "group": "Emerging",
      "period": "2025–2026",
      "note": "Irregular ink, cut edges and hand-drawn marks show traces of the maker.",
      "drawn": "images/ui/drawn/human-crafted-digital.svg",
      "real": {
        "image": "images/ui/real/human-crafted-digital.webp",
        "kind": "screenshot",
        "sourceTitle": "Excalidraw Whiteboard",
        "sourceUrl": "https://excalidraw.com/",
        "author": "Excalidraw",
        "licence": "MIT",
        "licenceUrl": "https://github.com/excalidraw/excalidraw/blob/4372494df0805507ec302026cdc69ae76b9304dc/LICENSE",
        "notices": [
          "licences/excalidraw/excalidraw/LICENSE.txt"
        ]
      }
    },
    {
      "category": "ui",
      "id": "pixel-art-8-bit",
      "name": "Pixel Art / 8-bit",
      "group": "Revival",
      "period": "1970s–1980s",
      "note": "Stepped silhouettes and limited palettes turn pixels into visible building blocks.",
      "drawn": "images/ui/drawn/pixel-art-8-bit.svg",
      "real": {
        "image": "images/ui/real/pixel-art-8-bit.webp",
        "kind": "screenshot",
        "sourceTitle": "PICO-8 Fantasy Console",
        "sourceUrl": "https://www.lexaloffle.com/pico-8.php"
      }
    },
    {
      "category": "ui",
      "id": "immersive-3d",
      "name": "Immersive 3D",
      "group": "Revival",
      "period": "2010s",
      "note": "Perspective, lighting and depth arrange an interface in navigable space.",
      "drawn": "images/ui/drawn/immersive-3d.svg",
      "real": {
        "image": "images/ui/real/immersive-3d.webp",
        "kind": "screenshot",
        "sourceTitle": "Bruno's",
        "sourceUrl": "https://bruno-simon.com/"
      }
    },
    {
      "category": "ui",
      "id": "digital-collage",
      "name": "Digital Collage",
      "group": "Revival",
      "period": "1910s",
      "note": "Cutouts, paper textures and mismatched scales build a layered composition.",
      "drawn": "images/ui/drawn/digital-collage.svg"
    },
    {
      "category": "ui",
      "id": "dial-up-webcore-revival",
      "name": "Dial-up / Webcore Revival",
      "group": "Revival",
      "period": "1990s",
      "note": "Tiled backdrops, underlined links and tiny badges recall the personal web.",
      "drawn": "images/ui/drawn/dial-up-webcore-revival.svg",
      "real": {
        "image": "images/ui/real/dial-up-webcore-revival.webp",
        "kind": "screenshot",
        "sourceTitle": "ODDITYCOMMODDITY - HOME",
        "sourceUrl": "https://odditycommoddity.neocities.org/"
      }
    },
    {
      "category": "ui",
      "id": "dopamine-design",
      "name": "Dopamine Design",
      "group": "Revival",
      "period": "Early 2020s",
      "note": "Saturated color and playful shapes make routine interactions feel exuberant.",
      "drawn": "images/ui/drawn/dopamine-design.svg"
    },
    {
      "category": "ui",
      "id": "kinetic-typography",
      "name": "Kinetic Typography",
      "group": "Revival",
      "period": "1990s–2000s",
      "note": "Type changes position, scale or rhythm to express movement.",
      "drawn": "images/ui/drawn/kinetic-typography.svg"
    },
    {
      "category": "ui",
      "id": "digital-maximalism",
      "name": "Digital Maximalism",
      "group": "Revival",
      "period": "Long-established",
      "note": "Clashing patterns, busy layers and ornamental type fill the available space.",
      "drawn": "images/ui/drawn/digital-maximalism.svg"
    },
    {
      "category": "ui",
      "id": "80s-excess-revival",
      "name": "80s Excess Revival",
      "group": "Revival",
      "period": "1980s",
      "note": "Glossy gradients, neon accents and dramatic lettering channel commercial spectacle.",
      "drawn": "images/ui/drawn/80s-excess-revival.svg"
    },
    {
      "category": "ui",
      "id": "spatial-ui",
      "name": "Spatial UI",
      "group": "Historical",
      "period": "2023–2024",
      "note": "Floating panels sit at different depths in a shared environment.",
      "drawn": "images/ui/drawn/spatial-ui.svg"
    },
    {
      "category": "ui",
      "id": "bento-grid",
      "name": "Bento Grid",
      "group": "Historical",
      "period": "2023",
      "note": "Rectangular modules of different sizes fit together in one grid.",
      "drawn": "images/ui/drawn/bento-grid.svg",
      "real": {
        "image": "images/ui/real/bento-grid.webp",
        "kind": "screenshot",
        "sourceTitle": "Bento Grids",
        "sourceUrl": "https://bentogrids.com/"
      }
    },
    {
      "category": "ui",
      "id": "quiet-luxury",
      "name": "Quiet Luxury",
      "group": "Historical",
      "period": "Early 2020s",
      "note": "Fine type, generous space and subtle material details suggest restraint.",
      "drawn": "images/ui/drawn/quiet-luxury.svg"
    },
    {
      "category": "ui",
      "id": "conversational-minimalism",
      "name": "Conversational Minimalism",
      "group": "Historical",
      "period": "2022 onward",
      "note": "A reading column and a simple prompt keep dialogue central.",
      "drawn": "images/ui/drawn/conversational-minimalism.svg"
    },
    {
      "category": "ui",
      "id": "claymorphism",
      "name": "Claymorphism",
      "group": "Historical",
      "period": "2021–2022",
      "note": "Inflated forms use inner shading to suggest soft sculpted clay.",
      "drawn": "images/ui/drawn/claymorphism.svg"
    },
    {
      "category": "ui",
      "id": "material-you",
      "name": "Material You",
      "group": "Historical",
      "period": "2021",
      "note": "A coordinated tonal palette ties rounded controls and surfaces together.",
      "drawn": "images/ui/drawn/material-you.svg"
    },
    {
      "category": "ui",
      "id": "cybercore",
      "name": "Cybercore",
      "group": "Historical",
      "period": "Early 2020s",
      "note": "Obsolete hardware motifs and metallic graphics evoke nostalgic digital futurism.",
      "drawn": "images/ui/drawn/cybercore.svg"
    },
    {
      "category": "ui",
      "id": "neobrutalism",
      "name": "Neobrutalism",
      "group": "Historical",
      "period": "2020",
      "note": "Heavy outlines and hard offset shadows define brightly colored controls.",
      "drawn": "images/ui/drawn/neobrutalism.svg",
      "real": {
        "image": "images/ui/real/neobrutalism.webp",
        "kind": "screenshot",
        "sourceTitle": "Neobrutalism components - Start making neobrutalism layouts today",
        "sourceUrl": "https://www.neobrutalism.dev/"
      }
    },
    {
      "category": "ui",
      "id": "glassmorphism",
      "name": "Glassmorphism",
      "group": "Historical",
      "period": "2020",
      "note": "Translucent panels soften the colors and shapes behind them.",
      "drawn": "images/ui/drawn/glassmorphism.svg",
      "real": {
        "image": "images/ui/real/glassmorphism.webp",
        "kind": "screenshot",
        "sourceTitle": "Glassmorphism admin panel demo | UI Trends",
        "sourceUrl": "https://trends.daisyui.com/glassmorphism/admin/demo/"
      }
    },
    {
      "category": "ui",
      "id": "soft-brutalism",
      "name": "Soft Brutalism",
      "group": "Historical",
      "period": "Early 2020s",
      "note": "Exposed structure and direct layouts pair with gentler colors.",
      "drawn": "images/ui/drawn/soft-brutalism.svg",
      "real": {
        "image": "images/ui/real/soft-brutalism.webp",
        "kind": "screenshot",
        "sourceTitle": "Neubrutalism admin panel demo | UI Trends",
        "sourceUrl": "https://trends.daisyui.com/neubrutalism/admin/demo/"
      }
    },
    {
      "category": "ui",
      "id": "cottagecore",
      "name": "Cottagecore",
      "group": "Historical",
      "period": "Late 2010s–2020",
      "note": "Pastoral illustrations, floral patterns and craft details evoke rural life.",
      "drawn": "images/ui/drawn/cottagecore.svg"
    },
    {
      "category": "ui",
      "id": "dark-academia",
      "name": "Dark Academia",
      "group": "Historical",
      "period": "Late 2010s–2020",
      "note": "Bookish typography, dark wood tones and archival details suggest a private library.",
      "drawn": "images/ui/drawn/dark-academia.svg"
    },
    {
      "category": "ui",
      "id": "neumorphism",
      "name": "Neumorphism",
      "group": "Historical",
      "period": "2019",
      "note": "Paired highlights and shadows press controls into a single soft surface.",
      "drawn": "images/ui/drawn/neumorphism.svg",
      "real": {
        "image": "images/ui/real/neumorphism.webp",
        "kind": "screenshot",
        "sourceTitle": "Neumorphism UI",
        "sourceUrl": "https://demo.themesberg.com/neumorphism-ui/"
      }
    },
    {
      "category": "ui",
      "id": "modern-saas-clean-ui",
      "name": "Modern SaaS / Clean UI",
      "group": "Historical",
      "period": "Late 2010s onward",
      "note": "Regular spacing, light cards and compact controls organize product data.",
      "drawn": "images/ui/drawn/modern-saas-clean-ui.svg"
    },
    {
      "category": "ui",
      "id": "cyberminimalism",
      "name": "Cyberminimalism",
      "group": "Historical",
      "period": "Late 2010s",
      "note": "Sparse layouts carry small technical markings and sharp futuristic accents.",
      "drawn": "images/ui/drawn/cyberminimalism.svg",
      "real": {
        "image": "images/ui/real/cyberminimalism.webp",
        "kind": "screenshot",
        "sourceTitle": "teenage engineering",
        "sourceUrl": "https://teenage.engineering/"
      }
    },
    {
      "category": "ui",
      "id": "aurora-mesh-gradient",
      "name": "Aurora / Mesh Gradient",
      "group": "Historical",
      "period": "Late 2010s",
      "note": "Soft clouds of overlapping color flow across a continuous surface.",
      "drawn": "images/ui/drawn/aurora-mesh-gradient.svg",
      "real": {
        "image": "images/ui/real/aurora-mesh-gradient.webp",
        "kind": "screenshot",
        "sourceTitle": "Mesh Gradient / Aurora UI admin panel demo | UI Trends",
        "sourceUrl": "https://trends.daisyui.com/mesh-gradient-aurora-ui/admin/demo/"
      }
    },
    {
      "category": "ui",
      "id": "modern-dark-ui",
      "name": "Modern Dark UI",
      "group": "Historical",
      "period": "Late 2010s mainstream adoption",
      "note": "Layered charcoal surfaces and selective highlights establish hierarchy.",
      "drawn": "images/ui/drawn/modern-dark-ui.svg",
      "real": {
        "image": "images/ui/real/modern-dark-ui.webp",
        "kind": "screenshot",
        "sourceTitle": "Linear – The system for product development",
        "sourceUrl": "https://linear.app/"
      }
    },
    {
      "category": "ui",
      "id": "contemporary-acid-graphics",
      "name": "Contemporary Acid Graphics",
      "group": "Historical",
      "period": "2018 revival",
      "note": "Distorted type, fluorescent ink and abrasive shapes produce visual tension.",
      "drawn": "images/ui/drawn/contemporary-acid-graphics.svg"
    },
    {
      "category": "ui",
      "id": "fluent-design",
      "name": "Fluent Design",
      "group": "Historical",
      "period": "2017",
      "note": "Translucent materials, light and depth distinguish interface layers.",
      "drawn": "images/ui/drawn/fluent-design.svg"
    },
    {
      "category": "ui",
      "id": "corporate-memphis",
      "name": "Corporate Memphis",
      "group": "Historical",
      "period": "2017",
      "note": "Flat illustrations use elongated limbs and simplified geometric bodies.",
      "drawn": "images/ui/drawn/corporate-memphis.svg",
      "real": {
        "image": "images/ui/real/corporate-memphis.webp",
        "kind": "screenshot",
        "sourceTitle": "Humaaans: Mix-&-Match illustration library",
        "sourceUrl": "https://www.humaaans.com/"
      }
    },
    {
      "category": "ui",
      "id": "organic-blob-design",
      "name": "Organic / Blob Design",
      "group": "Historical",
      "period": "Mid-to-late 2010s",
      "note": "Asymmetric soft shapes interrupt conventional rectangular layouts.",
      "drawn": "images/ui/drawn/organic-blob-design.svg",
      "real": {
        "image": "images/ui/real/organic-blob-design.webp",
        "kind": "screenshot",
        "sourceTitle": "Blobmaker - Make organic SVG shapes for your next design",
        "sourceUrl": "https://www.blobmaker.app/"
      }
    },
    {
      "category": "ui",
      "id": "isometric-ui",
      "name": "Isometric UI",
      "group": "Historical",
      "period": "Mid-to-late 2010s",
      "note": "Parallel axes depict volumes and spaces without a vanishing point.",
      "drawn": "images/ui/drawn/isometric-ui.svg"
    },
    {
      "category": "ui",
      "id": "lo-fi-aesthetic",
      "name": "Lo-fi Aesthetic",
      "group": "Historical",
      "period": "Mid-to-late 2010s",
      "note": "Muted color, rough pixels and imperfect textures evoke everyday recordings.",
      "drawn": "images/ui/drawn/lo-fi-aesthetic.svg"
    },
    {
      "category": "ui",
      "id": "digital-anti-design",
      "name": "Digital Anti-design",
      "group": "Historical",
      "period": "Mid-to-late 2010s",
      "note": "Unconventional alignment and clashing type disrupt familiar reading patterns.",
      "drawn": "images/ui/drawn/digital-anti-design.svg",
      "real": {
        "image": "images/ui/real/digital-anti-design.webp",
        "kind": "screenshot",
        "sourceTitle": "Yale School of Art",
        "sourceUrl": "https://art.yale.edu/"
      }
    },
    {
      "category": "ui",
      "id": "sports-brutalism",
      "name": "Sports Brutalism",
      "group": "Historical",
      "period": "2010s–2020s",
      "note": "Compressed lettering, hard cuts and scoreboard graphics convey athletic intensity.",
      "drawn": "images/ui/drawn/sports-brutalism.svg",
      "real": {
        "image": "images/ui/real/sports-brutalism.webp",
        "kind": "screenshot",
        "sourceTitle": "Sports Brutalism admin panel demo | UI Trends",
        "sourceUrl": "https://trends.daisyui.com/sports-brutalism/admin/demo/"
      }
    },
    {
      "category": "ui",
      "id": "material-design",
      "name": "Material Design",
      "group": "Historical",
      "period": "2014",
      "note": "Layered surfaces, shadows and deliberate motion clarify relationships.",
      "drawn": "images/ui/drawn/material-design.svg"
    },
    {
      "category": "ui",
      "id": "web-brutalism",
      "name": "Web Brutalism",
      "group": "Historical",
      "period": "2014 onward",
      "note": "Bare typography, exposed links and direct structure foreground the page itself.",
      "drawn": "images/ui/drawn/web-brutalism.svg",
      "real": {
        "image": "images/ui/real/web-brutalism.webp",
        "kind": "screenshot",
        "sourceTitle": "Brutalist Websites",
        "sourceUrl": "https://brutalistwebsites.com/"
      }
    },
    {
      "category": "ui",
      "id": "flat-2-0-semi-flat",
      "name": "Flat 2.0 / Semi-flat",
      "group": "Historical",
      "period": "2013–2014",
      "note": "Mostly flat shapes use occasional shadows to signal depth.",
      "drawn": "images/ui/drawn/flat-2-0-semi-flat.svg",
      "real": {
        "image": "images/ui/real/flat-2-0-semi-flat.webp",
        "kind": "screenshot",
        "sourceTitle": "Material Palette — Indigo and Pink",
        "sourceUrl": "https://www.materialpalette.com/indigo/pink"
      }
    },
    {
      "category": "ui",
      "id": "flat-design",
      "name": "Flat Design",
      "group": "Historical",
      "period": "2010–2013",
      "note": "Solid colors and simple silhouettes describe controls in two dimensions.",
      "drawn": "images/ui/drawn/flat-design.svg"
    },
    {
      "category": "ui",
      "id": "vaporwave",
      "name": "Vaporwave",
      "group": "Historical",
      "period": "2011 onward",
      "note": "Pastel neon, antique statuary and obsolete media recast commercial nostalgia.",
      "drawn": "images/ui/drawn/vaporwave.svg"
    },
    {
      "category": "ui",
      "id": "seapunk",
      "name": "Seapunk",
      "group": "Historical",
      "period": "2011",
      "note": "Aquatic imagery, cyan gradients and early CGI create a digital seascape.",
      "drawn": "images/ui/drawn/seapunk.svg"
    },
    {
      "category": "ui",
      "id": "synthwave-outrun",
      "name": "Synthwave / Outrun",
      "group": "Historical",
      "period": "Late 2000s–early 2010s",
      "note": "A neon sun and receding grids suggest a cinematic night drive.",
      "drawn": "images/ui/drawn/synthwave-outrun.svg"
    },
    {
      "category": "ui",
      "id": "low-poly",
      "name": "Low-poly",
      "group": "Historical",
      "period": "Early 2010s",
      "note": "Faceted triangles describe volume through shifts in color.",
      "drawn": "images/ui/drawn/low-poly.svg"
    },
    {
      "category": "ui",
      "id": "luminous-eco-skeuomorphism",
      "name": "Luminous Eco-skeuomorphism",
      "group": "Historical",
      "period": "Early 2010s",
      "note": "Glowing controls combine simulated materials with ecological motifs.",
      "drawn": "images/ui/drawn/luminous-eco-skeuomorphism.svg",
      "real": {
        "image": "images/ui/real/luminous-eco-skeuomorphism.webp",
        "kind": "screenshot",
        "sourceTitle": "Luminous Eco-Skeuomorphism admin panel demo | UI Trends",
        "sourceUrl": "https://trends.daisyui.com/luminous-eco-skeuomorphism/admin/demo/"
      }
    },
    {
      "category": "ui",
      "id": "metro-modern-ui",
      "name": "Metro / Modern UI",
      "group": "Historical",
      "period": "2010",
      "note": "Bold typography and flat, color-coded tiles organize navigation.",
      "drawn": "images/ui/drawn/metro-modern-ui.svg"
    },
    {
      "category": "ui",
      "id": "dieselpunk",
      "name": "Dieselpunk",
      "group": "Historical",
      "period": "2000s–2010s",
      "note": "Rivets, dials and industrial forms imagine an interwar machine age.",
      "drawn": "images/ui/drawn/dieselpunk.svg"
    },
    {
      "category": "ui",
      "id": "solarpunk",
      "name": "Solarpunk",
      "group": "Historical",
      "period": "2008–2010s",
      "note": "Green infrastructure and sunlit technology picture an ecological future.",
      "drawn": "images/ui/drawn/solarpunk.svg"
    },
    {
      "category": "ui",
      "id": "web-grunge",
      "name": "Web Grunge",
      "group": "Historical",
      "period": "Late 2000s",
      "note": "Scratches, stains and distressed typography weather the digital surface.",
      "drawn": "images/ui/drawn/web-grunge.svg"
    },
    {
      "category": "ui",
      "id": "skeuomorphism",
      "name": "Skeuomorphism",
      "group": "Historical",
      "period": "2007–2013 peak",
      "note": "Real-world materials and familiar objects explain digital controls.",
      "drawn": "images/ui/drawn/skeuomorphism.svg"
    },
    {
      "category": "ui",
      "id": "wood-skeuomorphism",
      "name": "Wood Skeuomorphism",
      "group": "Historical",
      "period": "Late 2000s",
      "note": "Grain, bevels and inlaid details turn panels into wooden furniture.",
      "drawn": "images/ui/drawn/wood-skeuomorphism.svg",
      "real": {
        "image": "images/ui/real/wood-skeuomorphism.webp",
        "kind": "screenshot",
        "sourceTitle": "Real-Wood Skeuomorphism admin panel demo | UI Trends",
        "sourceUrl": "https://trends.daisyui.com/real-wood-skeuomorphism/admin/demo/"
      }
    },
    {
      "category": "ui",
      "id": "indie-sleaze",
      "name": "Indie Sleaze",
      "group": "Historical",
      "period": "2006–2012",
      "note": "Flash photography, rough type and high contrast evoke nightlife ephemera.",
      "drawn": "images/ui/drawn/indie-sleaze.svg"
    },
    {
      "category": "ui",
      "id": "dorfic",
      "name": "DORFic",
      "group": "Historical",
      "period": "Mid-2000s",
      "note": "Glossy orange surfaces, white curves and technical details suggest domestic futurism.",
      "drawn": "images/ui/drawn/dorfic.svg"
    },
    {
      "category": "ui",
      "id": "new-nordic-millennial-beige",
      "name": "New Nordic / Millennial Beige",
      "group": "Historical",
      "period": "Mid-2000s–2010s",
      "note": "Warm neutrals, pale timber and ample space soften functional layouts.",
      "drawn": "images/ui/drawn/new-nordic-millennial-beige.svg"
    },
    {
      "category": "ui",
      "id": "frutiger-aero",
      "name": "Frutiger Aero",
      "group": "Historical",
      "period": "2004–2013",
      "note": "Glossy blues, clear water and fresh grass link technology with nature.",
      "drawn": "images/ui/drawn/frutiger-aero.svg",
      "real": {
        "image": "images/ui/real/frutiger-aero.webp",
        "kind": "screenshot",
        "sourceTitle": "Frutiger Aero Archive",
        "sourceUrl": "https://frutigeraeroarchive.org/"
      }
    },
    {
      "category": "ui",
      "id": "vectordelia-frutiger-metro",
      "name": "Vectordelia / Frutiger Metro",
      "group": "Historical",
      "period": "Mid-2000s",
      "note": "Sweeping vector flourishes layer bright flat silhouettes into rhythmic compositions.",
      "drawn": "images/ui/drawn/vectordelia-frutiger-metro.svg"
    },
    {
      "category": "ui",
      "id": "web-2-0",
      "name": "Web 2.0",
      "group": "Historical",
      "period": "2004–2010",
      "note": "Glossy buttons, reflections and rounded badges bring depth to the page.",
      "drawn": "images/ui/drawn/web-2-0.svg"
    },
    {
      "category": "ui",
      "id": "mcbling",
      "name": "McBling",
      "group": "Historical",
      "period": "2003–2008",
      "note": "Rhinestones, hot pink and shiny finishes turn decoration up high.",
      "drawn": "images/ui/drawn/mcbling.svg"
    },
    {
      "category": "ui",
      "id": "2k1",
      "name": "2K1",
      "group": "Historical",
      "period": "2001–2004",
      "note": "Compact tech graphics and futuristic lettering capture turn-of-the-millennium media.",
      "drawn": "images/ui/drawn/2k1.svg"
    },
    {
      "category": "ui",
      "id": "techno-skeuomorphism",
      "name": "Techno-skeuomorphism",
      "group": "Historical",
      "period": "2000s",
      "note": "Industrial panels translate switches, vents and hardware into screen controls.",
      "drawn": "images/ui/drawn/techno-skeuomorphism.svg"
    },
    {
      "category": "ui",
      "id": "aqua-ui",
      "name": "Aqua UI",
      "group": "Historical",
      "period": "2000–2001",
      "note": "Lustrous capsules and translucent blue surfaces resemble polished droplets.",
      "drawn": "images/ui/drawn/aqua-ui.svg"
    },
    {
      "category": "ui",
      "id": "superflat-pop",
      "name": "Superflat Pop",
      "group": "Historical",
      "period": "2000",
      "note": "Crisp outlines, character graphics and flat candy colors flatten perspective.",
      "drawn": "images/ui/drawn/superflat-pop.svg"
    },
    {
      "category": "ui",
      "id": "y2k-futurism",
      "name": "Y2K Futurism",
      "group": "Historical",
      "period": "Late 1990s–early 2000s",
      "note": "Chrome, translucent plastics and orbital curves picture a glossy digital future.",
      "drawn": "images/ui/drawn/y2k-futurism.svg"
    },
    {
      "category": "ui",
      "id": "gen-x-soft-club",
      "name": "Gen-X Soft Club",
      "group": "Historical",
      "period": "Late 1990s",
      "note": "Cool, muted colors and atmospheric imagery evoke understated urban futurism.",
      "drawn": "images/ui/drawn/gen-x-soft-club.svg"
    },
    {
      "category": "ui",
      "id": "chrome-liquid-metal",
      "name": "Chrome / Liquid Metal",
      "group": "Historical",
      "period": "1990s digital roots",
      "note": "Fluid metallic surfaces bend reflections around rounded forms.",
      "drawn": "images/ui/drawn/chrome-liquid-metal.svg"
    },
    {
      "category": "ui",
      "id": "holographic-iridescent",
      "name": "Holographic / Iridescent",
      "group": "Historical",
      "period": "1990s digital roots",
      "note": "Rainbow highlights shift across a pearlescent surface.",
      "drawn": "images/ui/drawn/holographic-iridescent.svg"
    },
    {
      "category": "ui",
      "id": "urbling-urban-grunge",
      "name": "UrBling / Urban Grunge",
      "group": "Historical",
      "period": "Late 1990s–2000s",
      "note": "Street graphics, textured lettering and grit borrow from urban music culture.",
      "drawn": "images/ui/drawn/urbling-urban-grunge.svg"
    },
    {
      "category": "ui",
      "id": "surf-crush",
      "name": "Surf Crush",
      "group": "Historical",
      "period": "Late 1990s–2000s",
      "note": "Beach imagery and bright coastal palettes evoke youthful surf culture.",
      "drawn": "images/ui/drawn/surf-crush.svg"
    },
    {
      "category": "ui",
      "id": "glitch-art",
      "name": "Glitch Art",
      "group": "Historical",
      "period": "1990s digital development",
      "note": "Signal breaks, pixel offsets and color-channel shifts simulate corruption.",
      "drawn": "images/ui/drawn/glitch-art.svg"
    },
    {
      "category": "ui",
      "id": "cyberdelia",
      "name": "Cyberdelia",
      "group": "Historical",
      "period": "1990s",
      "note": "Fractals and acid colors turn digital space psychedelic.",
      "drawn": "images/ui/drawn/cyberdelia.svg"
    },
    {
      "category": "ui",
      "id": "classic-windows-ui",
      "name": "Classic Windows UI",
      "group": "Historical",
      "period": "1990s",
      "note": "Beveled gray controls and rigid title bars frame desktop tasks.",
      "drawn": "images/ui/drawn/classic-windows-ui.svg"
    },
    {
      "category": "ui",
      "id": "utopian-scholastic",
      "name": "Utopian Scholastic",
      "group": "Historical",
      "period": "1990s",
      "note": "Diagrams and encyclopedic illustrations present knowledge as discovery.",
      "drawn": "images/ui/drawn/utopian-scholastic.svg"
    },
    {
      "category": "ui",
      "id": "global-village-coffeehouse",
      "name": "Global Village Coffeehouse",
      "group": "Historical",
      "period": "1990s",
      "note": "Earthy colors and folk-inspired drawings evoke illustrated cafe ephemera.",
      "drawn": "images/ui/drawn/global-village-coffeehouse.svg"
    },
    {
      "category": "ui",
      "id": "whimsigoth",
      "name": "Whimsigoth",
      "group": "Historical",
      "period": "1990s roots",
      "note": "Moon phases, stars and jewel tones suggest theatrical mysticism.",
      "drawn": "images/ui/drawn/whimsigoth.svg"
    },
    {
      "category": "ui",
      "id": "fui-hud",
      "name": "FUI / HUD",
      "group": "Historical",
      "period": "1980s–1990s development",
      "note": "Reticles, instrument scales and telemetry construct a fictional display.",
      "drawn": "images/ui/drawn/fui-hud.svg"
    },
    {
      "category": "ui",
      "id": "rpg-pixel-ui",
      "name": "RPG Pixel UI",
      "group": "Historical",
      "period": "1980s–1990s",
      "note": "Pixel portraits, framed menus and stat bars organize a game screen.",
      "drawn": "images/ui/drawn/rpg-pixel-ui.svg"
    },
    {
      "category": "ui",
      "id": "steampunk",
      "name": "Steampunk",
      "group": "Historical",
      "period": "Late 1980s–1990s",
      "note": "Brass gauges and mechanical fittings imagine steam-powered technology.",
      "drawn": "images/ui/drawn/steampunk.svg"
    },
    {
      "category": "ui",
      "id": "classic-macintosh",
      "name": "Classic Macintosh",
      "group": "Historical",
      "period": "1984 onward",
      "note": "Monochrome icons, fine borders and patterned fills define a compact desktop.",
      "drawn": "images/ui/drawn/classic-macintosh.svg"
    },
    {
      "category": "ui",
      "id": "cyberpunk",
      "name": "Cyberpunk",
      "group": "Historical",
      "period": "Early 1980s",
      "note": "Neon signs and dense, dark city textures frame high-tech urban life.",
      "drawn": "images/ui/drawn/cyberpunk.svg"
    },
    {
      "category": "ui",
      "id": "pc-98",
      "name": "PC-98",
      "group": "Historical",
      "period": "1982 onward",
      "note": "Dithered shading and limited color evoke Japanese personal computer graphics.",
      "drawn": "images/ui/drawn/pc-98.svg"
    },
    {
      "category": "ui",
      "id": "memphis-design",
      "name": "Memphis Design",
      "group": "Historical",
      "period": "1981",
      "note": "Squiggles, speckles and mismatched geometry build playful compositions.",
      "drawn": "images/ui/drawn/memphis-design.svg"
    },
    {
      "category": "ui",
      "id": "retro-computing",
      "name": "Retro Computing",
      "group": "Historical",
      "period": "1980s",
      "note": "Low-resolution displays and hardware-era typography evoke early computers.",
      "drawn": "images/ui/drawn/retro-computing.svg"
    },
    {
      "category": "ui",
      "id": "cassette-futurism",
      "name": "Cassette Futurism",
      "group": "Historical",
      "period": "1970s–1980s visual roots",
      "note": "Analog readouts, physical switches and chunky panels imagine tomorrow.",
      "drawn": "images/ui/drawn/cassette-futurism.svg"
    },
    {
      "category": "ui",
      "id": "postmodern-eclecticism",
      "name": "Postmodern Eclecticism",
      "group": "Historical",
      "period": "1970s–1980s",
      "note": "Contrasting historical references and unpredictable shapes coexist.",
      "drawn": "images/ui/drawn/postmodern-eclecticism.svg",
      "real": {
        "image": "images/ui/real/postmodern-eclecticism.webp",
        "kind": "screenshot",
        "sourceTitle": "Eric Hu Studio",
        "sourceUrl": "https://erichu.info/"
      }
    },
    {
      "category": "ui",
      "id": "punk-zine",
      "name": "Punk / Zine",
      "group": "Historical",
      "period": "Mid-1970s",
      "note": "Photocopy grain, ransom-note lettering and torn edges show handmade assembly.",
      "drawn": "images/ui/drawn/punk-zine.svg"
    },
    {
      "category": "ui",
      "id": "kawaii",
      "name": "Kawaii",
      "group": "Historical",
      "period": "1970s onward",
      "note": "Friendly faces and rounded pastel characters give objects personality.",
      "drawn": "images/ui/drawn/kawaii.svg"
    },
    {
      "category": "ui",
      "id": "new-wave-typography",
      "name": "New Wave Typography",
      "group": "Historical",
      "period": "Early 1970s",
      "note": "Offset baselines and experimental spacing animate the typographic grid.",
      "drawn": "images/ui/drawn/new-wave-typography.svg"
    },
    {
      "category": "ui",
      "id": "terminal-cli-aesthetic",
      "name": "Terminal / CLI Aesthetic",
      "group": "Historical",
      "period": "1960s–1970s",
      "note": "Monospaced prompts and phosphor-like text recall command-line displays.",
      "drawn": "images/ui/drawn/terminal-cli-aesthetic.svg"
    },
    {
      "category": "ui",
      "id": "tui-text-mode-ui",
      "name": "TUI / Text-mode UI",
      "group": "Historical",
      "period": "1970s onward",
      "note": "Box-drawing characters divide a text screen into menus and panes.",
      "drawn": "images/ui/drawn/tui-text-mode-ui.svg"
    },
    {
      "category": "ui",
      "id": "vector-display",
      "name": "Vector Display",
      "group": "Historical",
      "period": "1960s–1970s",
      "note": "Thin luminous strokes describe objects on a dark field.",
      "drawn": "images/ui/drawn/vector-display.svg"
    },
    {
      "category": "ui",
      "id": "data-dense-utilitarian",
      "name": "Data-dense Utilitarian",
      "group": "Historical",
      "period": "Early computing onward",
      "note": "Compact tables and fine rules prioritize scanning and comparison.",
      "drawn": "images/ui/drawn/data-dense-utilitarian.svg"
    },
    {
      "category": "ui",
      "id": "ascii-art",
      "name": "ASCII Art",
      "group": "Historical",
      "period": "1960s onward",
      "note": "Rows of text characters use density and spacing to make pictures.",
      "drawn": "images/ui/drawn/ascii-art.svg"
    },
    {
      "category": "ui",
      "id": "psychedelic",
      "name": "Psychedelic",
      "group": "Historical",
      "period": "Mid-1960s",
      "note": "Flowing letterforms and intense color create optical movement.",
      "drawn": "images/ui/drawn/psychedelic.svg"
    },
    {
      "category": "ui",
      "id": "dutch-total-design",
      "name": "Dutch Total Design",
      "group": "Historical",
      "period": "1963 onward",
      "note": "Experimental modern type works within systematic graphic grids.",
      "drawn": "images/ui/drawn/dutch-total-design.svg"
    },
    {
      "category": "ui",
      "id": "op-art",
      "name": "Op Art",
      "group": "Historical",
      "period": "1960s",
      "note": "Repeated geometric forms create optical illusions of movement.",
      "drawn": "images/ui/drawn/op-art.svg"
    },
    {
      "category": "ui",
      "id": "minimalism",
      "name": "Minimalism",
      "group": "Historical",
      "period": "1960s",
      "note": "A small set of essential elements carries the composition.",
      "drawn": "images/ui/drawn/minimalism.svg",
      "real": {
        "image": "images/ui/real/minimalism.webp",
        "kind": "screenshot",
        "sourceTitle": "Are.na",
        "sourceUrl": "https://www.are.na/"
      }
    },
    {
      "category": "ui",
      "id": "pop-art",
      "name": "Pop Art",
      "group": "Historical",
      "period": "1950s–1960s",
      "note": "Graphic contrast and commercial imagery borrow the language of mass media.",
      "drawn": "images/ui/drawn/pop-art.svg"
    },
    {
      "category": "ui",
      "id": "comic-book-halftone",
      "name": "Comic Book / Halftone",
      "group": "Historical",
      "period": "Mid-20th century",
      "note": "Print dots, ink outlines and panels organize sequential imagery.",
      "drawn": "images/ui/drawn/comic-book-halftone.svg"
    },
    {
      "category": "ui",
      "id": "swiss-style",
      "name": "Swiss Style",
      "group": "Historical",
      "period": "1950s",
      "note": "Asymmetric grids and objective typography make information easy to navigate.",
      "drawn": "images/ui/drawn/swiss-style.svg"
    },
    {
      "category": "ui",
      "id": "jet-age-atomic-age",
      "name": "Jet Age / Atomic Age",
      "group": "Historical",
      "period": "1950s",
      "note": "Atomic orbits and streamlined forms express technological optimism.",
      "drawn": "images/ui/drawn/jet-age-atomic-age.svg"
    },
    {
      "category": "ui",
      "id": "mid-century-modern",
      "name": "Mid-century Modern",
      "group": "Historical",
      "period": "1940s–1960s",
      "note": "Warm colors and functional geometry balance play with order.",
      "drawn": "images/ui/drawn/mid-century-modern.svg",
      "real": {
        "image": "images/ui/real/mid-century-modern.webp",
        "kind": "screenshot",
        "sourceTitle": "Eames Lounge and Ottoman - Lounge Chair - Herman Miller",
        "sourceUrl": "https://www.hermanmiller.com/products/seating/lounge-seating/eames-lounge-chair-and-ottoman/"
      }
    },
    {
      "category": "ui",
      "id": "editorial-design",
      "name": "Editorial Design",
      "group": "Historical",
      "period": "20th-century print roots",
      "note": "Art-directed compositions pair display headlines with reading columns.",
      "drawn": "images/ui/drawn/editorial-design.svg"
    },
    {
      "category": "ui",
      "id": "retrofuturism",
      "name": "Retrofuturism",
      "group": "Historical",
      "period": "Mid-20th-century visual roots",
      "note": "Historical visions of tomorrow inform contemporary images of the future.",
      "drawn": "images/ui/drawn/retrofuturism.svg"
    },
    {
      "category": "ui",
      "id": "afrofuturism",
      "name": "Afrofuturism",
      "group": "Historical",
      "period": "Mid-20th-century roots, named in the 1990s",
      "note": "African diasporic cultural references meet speculative visions of technology.",
      "drawn": "images/ui/drawn/afrofuturism.svg"
    },
    {
      "category": "ui",
      "id": "streamline-moderne",
      "name": "Streamline Moderne",
      "group": "Historical",
      "period": "1930s",
      "note": "Aerodynamic curves and horizontal bands suggest speed.",
      "drawn": "images/ui/drawn/streamline-moderne.svg"
    },
    {
      "category": "ui",
      "id": "scandinavian-modern",
      "name": "Scandinavian Modern",
      "group": "Historical",
      "period": "1930s onward",
      "note": "Natural materials and functional shapes give everyday objects quiet clarity.",
      "drawn": "images/ui/drawn/scandinavian-modern.svg"
    },
    {
      "category": "ui",
      "id": "art-deco",
      "name": "Art Deco",
      "group": "Historical",
      "period": "1920s–1930s",
      "note": "Stepped geometry, symmetry and metallic details create ornamental structure.",
      "drawn": "images/ui/drawn/art-deco.svg"
    },
    {
      "category": "ui",
      "id": "american-kitsch",
      "name": "American Kitsch",
      "group": "Historical",
      "period": "1920s–1960s",
      "note": "Cheerful nostalgia and exuberant commercial illustration celebrate everyday taste.",
      "drawn": "images/ui/drawn/american-kitsch.svg"
    },
    {
      "category": "ui",
      "id": "bauhaus",
      "name": "Bauhaus",
      "group": "Historical",
      "period": "1919",
      "note": "Primary colors and elementary geometry link form to function.",
      "drawn": "images/ui/drawn/bauhaus.svg",
      "real": {
        "image": "images/ui/real/bauhaus.webp",
        "kind": "source-image",
        "sourceTitle": "BauhausType.jpg, lettering on the Bauhaus Dessau building",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:BauhausType.jpg",
        "author": "Jim Hood (GearedBull)",
        "licence": "CC BY 2.5",
        "licenceUrl": "https://creativecommons.org/licenses/by/2.5/"
      }
    },
    {
      "category": "ui",
      "id": "de-stijl",
      "name": "De Stijl",
      "group": "Historical",
      "period": "1917",
      "note": "Orthogonal lines and primary-color planes organize abstract space.",
      "drawn": "images/ui/drawn/de-stijl.svg",
      "real": {
        "image": "images/ui/real/de-stijl.webp",
        "kind": "source-image",
        "sourceTitle": "Composition II in Red, Blue, and Yellow (1930)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Piet_Mondriaan%2C_1930_-_Mondrian_Composition_II_in_Red%2C_Blue%2C_and_Yellow.jpg",
        "author": "Piet Mondrian",
        "licence": "Public domain",
        "licenceUrl": "https://commons.wikimedia.org/wiki/File:Piet_Mondriaan%2C_1930_-_Mondrian_Composition_II_in_Red%2C_Blue%2C_and_Yellow.jpg"
      }
    },
    {
      "category": "ui",
      "id": "constructivism",
      "name": "Constructivism",
      "group": "Historical",
      "period": "1910s–1920s",
      "note": "Bold diagonals and graphic contrasts give compositions directional force.",
      "drawn": "images/ui/drawn/constructivism.svg",
      "real": {
        "image": "images/ui/real/constructivism.webp",
        "kind": "source-image",
        "sourceTitle": "Beat the Whites with the Red Wedge (1919)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Beat_the_Whites_with_the_Red_Wedge.jpg",
        "author": "El Lissitzky",
        "licence": "Public domain",
        "licenceUrl": "https://commons.wikimedia.org/wiki/File:Beat_the_Whites_with_the_Red_Wedge.jpg"
      }
    },
    {
      "category": "ui",
      "id": "dadaism",
      "name": "Dadaism",
      "group": "Historical",
      "period": "1916",
      "note": "Chance arrangements and found fragments undermine conventional order.",
      "drawn": "images/ui/drawn/dadaism.svg"
    },
    {
      "category": "ui",
      "id": "suprematism",
      "name": "Suprematism",
      "group": "Historical",
      "period": "1915",
      "note": "Simple geometric planes float across open space.",
      "drawn": "images/ui/drawn/suprematism.svg",
      "real": {
        "image": "images/ui/real/suprematism.webp",
        "kind": "source-image",
        "sourceTitle": "Black Square (1915)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:%D0%A7%D1%91%D1%80%D0%BD%D1%8B%D0%B9_%D1%81%D1%83%D0%BF%D1%80%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D0%B2%D0%B0%D0%B4%D1%80%D0%B0%D1%82._1915._%D0%93%D0%A2%D0%93.png",
        "author": "Kazimir Malevich",
        "licence": "Public domain",
        "licenceUrl": "https://commons.wikimedia.org/wiki/File:%D0%A7%D1%91%D1%80%D0%BD%D1%8B%D0%B9_%D1%81%D1%83%D0%BF%D1%80%D0%B5%D0%BC%D0%B0%D1%82%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D0%B2%D0%B0%D0%B4%D1%80%D0%B0%D1%82._1915._%D0%93%D0%A2%D0%93.png"
      }
    },
    {
      "category": "ui",
      "id": "historical-futurism",
      "name": "Historical Futurism",
      "group": "Historical",
      "period": "1909",
      "note": "Repetition and diagonals depict machine speed and simultaneous movement.",
      "drawn": "images/ui/drawn/historical-futurism.svg",
      "real": {
        "image": "images/ui/real/historical-futurism.webp",
        "kind": "source-image",
        "sourceTitle": "Montagne + Vallate + Strade x Joffre (1915)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Marinetti-Motagne.jpg",
        "author": "Filippo Tommaso Marinetti",
        "licence": "Public domain",
        "licenceUrl": "https://commons.wikimedia.org/wiki/File:Marinetti-Motagne.jpg"
      }
    },
    {
      "category": "ui",
      "id": "expressionism",
      "name": "Expressionism",
      "group": "Historical",
      "period": "Early 1900s",
      "note": "Distorted forms and forceful marks communicate emotional intensity.",
      "drawn": "images/ui/drawn/expressionism.svg",
      "real": {
        "image": "images/ui/real/expressionism.webp",
        "kind": "source-image",
        "sourceTitle": "The Scream (1893)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg",
        "author": "Edvard Munch",
        "licence": "Public domain",
        "licenceUrl": "https://commons.wikimedia.org/wiki/File:Edvard_Munch%2C_1893%2C_The_Scream%2C_oil%2C_tempera_and_pastel_on_cardboard%2C_91_x_73_cm%2C_National_Gallery_of_Norway.jpg"
      }
    },
    {
      "category": "ui",
      "id": "plakatstil",
      "name": "Plakatstil",
      "group": "Historical",
      "period": "Early 1900s",
      "note": "One clearly drawn object and bold lettering make a poster immediately legible.",
      "drawn": "images/ui/drawn/plakatstil.svg",
      "real": {
        "image": "images/ui/real/plakatstil.webp",
        "kind": "source-image",
        "sourceTitle": "Problem Cigarettes (1912)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hans_Rudi_Erdt_-Problem_Cigarettes%2C_1912.jpg",
        "author": "Hans Rudi Erdt",
        "licence": "Public domain",
        "licenceUrl": "https://commons.wikimedia.org/wiki/File:Hans_Rudi_Erdt_-Problem_Cigarettes%2C_1912.jpg"
      }
    },
    {
      "category": "ui",
      "id": "art-nouveau",
      "name": "Art Nouveau",
      "group": "Historical",
      "period": "1890s",
      "note": "Whiplash curves and botanical ornament flow around the composition.",
      "drawn": "images/ui/drawn/art-nouveau.svg",
      "real": {
        "image": "images/ui/real/art-nouveau.webp",
        "kind": "source-image",
        "sourceTitle": "Fouquet jewellery shop interior, Musée Carnavalet (MuchaFouquet3.jpg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:MuchaFouquet3.jpg",
        "author": "O.Taris",
        "licence": "CC BY-SA 3.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    {
      "category": "ui",
      "id": "arts-and-crafts",
      "name": "Arts and Crafts",
      "group": "Historical",
      "period": "1860s onward",
      "note": "Handcrafted details and rhythmic plant patterns emphasize materials.",
      "drawn": "images/ui/drawn/arts-and-crafts.svg",
      "real": {
        "image": "images/ui/real/arts-and-crafts.webp",
        "kind": "source-image",
        "sourceTitle": "Kelmscott Chaucer (1896)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kelmscott_chaucer.jpg",
        "author": "William Morris and Edward Burne-Jones",
        "licence": "Public domain",
        "licenceUrl": "https://commons.wikimedia.org/wiki/File:Kelmscott_chaucer.jpg"
      }
    },
    {
      "category": "ui",
      "id": "victorian-ornamental",
      "name": "Victorian Ornamental",
      "group": "Historical",
      "period": "19th century",
      "note": "Decorative borders and layered display type enrich dense layouts.",
      "drawn": "images/ui/drawn/victorian-ornamental.svg",
      "real": {
        "image": "images/ui/real/victorian-ornamental.webp",
        "kind": "source-image",
        "sourceTitle": "Victorian style dining room, USA, early 1900s",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Victorian_style_dining_room%2C_USA%2C_early_1900s.jpg",
        "author": "Unknown photographer (family of JGKlein)",
        "licence": "Public domain",
        "licenceUrl": "https://commons.wikimedia.org/wiki/File:Victorian_style_dining_room%2C_USA%2C_early_1900s.jpg"
      }
    },
    {
      "category": "ui",
      "id": "neoclassicism",
      "name": "Neoclassicism",
      "group": "Historical",
      "period": "18th–19th centuries",
      "note": "Symmetry, classical proportions and measured spacing establish order.",
      "drawn": "images/ui/drawn/neoclassicism.svg"
    },
    {
      "category": "ui",
      "id": "rococo",
      "name": "Rococo",
      "group": "Historical",
      "period": "18th century",
      "note": "Asymmetric flourishes, scalloped curves and delicate pastels build ornament.",
      "drawn": "images/ui/drawn/rococo.svg",
      "real": {
        "image": "images/ui/real/rococo.webp",
        "kind": "source-image",
        "sourceTitle": "Amalienburg Hall of Mirrors (Amalienburg_Spiegelsaal-1.jpg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Amalienburg_Spiegelsaal-1.jpg",
        "author": "Rufus46",
        "licence": "CC BY-SA 3.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    {
      "category": "ui",
      "id": "baroque",
      "name": "Baroque",
      "group": "Historical",
      "period": "17th century",
      "note": "Dramatic light, deep shadow and elaborate curves create theatrical depth.",
      "drawn": "images/ui/drawn/baroque.svg",
      "real": {
        "image": "images/ui/real/baroque.webp",
        "kind": "source-image",
        "sourceTitle": "The Calling of Saint Matthew",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Caravaggio_%E2%80%94_The_Calling_of_Saint_Matthew.jpg",
        "author": "Caravaggio; reproduction by Gleb Simonov",
        "licence": "CC0 1.0",
        "licenceUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
      }
    },
    {
      "category": "ui",
      "id": "ukiyo-e",
      "name": "Ukiyo-e",
      "group": "Historical",
      "period": "17th century onward",
      "note": "Flat color fields and expressive contours evoke Japanese woodblock prints.",
      "drawn": "images/ui/drawn/ukiyo-e.svg",
      "real": {
        "image": "images/ui/real/ukiyo-e.webp",
        "kind": "source-image",
        "sourceTitle": "The Great Wave off Kanagawa (detail)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa_-_wave.jpg",
        "author": "Katsushika Hokusai",
        "licence": "Public domain",
        "licenceUrl": "https://commons.wikimedia.org/wiki/File:The_Great_Wave_off_Kanagawa_-_wave.jpg"
      }
    },
    {
      "category": "ui",
      "id": "wabi-sabi",
      "name": "Wabi-sabi",
      "group": "Historical",
      "period": "15th century onward",
      "note": "Weathered surfaces and irregular forms emphasize impermanence.",
      "drawn": "images/ui/drawn/wabi-sabi.svg"
    },
    {
      "category": "ui",
      "id": "renaissance",
      "name": "Renaissance",
      "group": "Historical",
      "period": "14th–16th centuries",
      "note": "Measured proportions and linear perspective organize pictorial space.",
      "drawn": "images/ui/drawn/renaissance.svg"
    },
    {
      "category": "ui",
      "id": "gothic-neo-gothic",
      "name": "Gothic / Neo-Gothic",
      "group": "Historical",
      "period": "Medieval roots",
      "note": "Pointed arches and intricate tracery draw the eye upward.",
      "drawn": "images/ui/drawn/gothic-neo-gothic.svg",
      "real": {
        "image": "images/ui/real/gothic-neo-gothic.webp",
        "kind": "source-image",
        "sourceTitle": "Choir of Cathédrale Notre-Dame de Reims",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Choir_of_Cath%C3%A9drale_Notre-Dame_de_Reims_20140306.jpg",
        "author": "DXR / Daniel Vorndran",
        "licence": "CC BY-SA 3.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    {
      "category": "ui",
      "id": "manuscript-skeuomorphism",
      "name": "Manuscript Skeuomorphism",
      "group": "Historical",
      "period": "Ancient and medieval visual roots",
      "note": "Parchment textures, initials and marginalia evoke illuminated pages.",
      "drawn": "images/ui/drawn/manuscript-skeuomorphism.svg"
    },
    {
      "category": "ui",
      "id": "arabesque-geometric-ornament",
      "name": "Arabesque / Geometric Ornament",
      "group": "Historical",
      "period": "Medieval and earlier roots",
      "note": "Repeating interlocking shapes create intricate continuous patterns.",
      "drawn": "images/ui/drawn/arabesque-geometric-ornament.svg",
      "real": {
        "image": "images/ui/real/arabesque-geometric-ornament.webp",
        "kind": "source-image",
        "sourceTitle": "Alhambra tile detail (Alhambra-p3-closeup.jpg)",
        "sourceUrl": "https://commons.wikimedia.org/wiki/File:Alhambra-p3-closeup.jpg",
        "author": "Dmharvey",
        "licence": "CC BY-SA 3.0",
        "licenceUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
      }
    },
    {
      "category": "ui",
      "id": "japanese-minimalism",
      "name": "Japanese Minimalism",
      "group": "Historical",
      "period": "Traditional roots",
      "note": "Open intervals, natural materials and restrained forms shape the composition.",
      "drawn": "images/ui/drawn/japanese-minimalism.svg",
      "real": {
        "image": "images/ui/real/japanese-minimalism.webp",
        "kind": "screenshot",
        "sourceTitle": "works アーカイブ - nendo",
        "sourceUrl": "https://www.nendo.jp/en/works/"
      }
    },
    {
      "category": "profiles",
      "id": "dither-dot-matrix",
      "name": "Dither / Dot-matrix",
      "group": "Emerging and receiving attention in 2026",
      "number": "01",
      "desc": "Animated monochromatic portraits, digital grain and halftones.",
      "note": "New dedicated tool · August 2026",
      "links": [
        {
          "label": "Live demonstration",
          "url": "https://www.harksingh.com/posts/show-some-love-to-your-github-profile-readmes"
        }
      ],
      "drawn": "images/profiles/drawn/dither-dot-matrix.svg",
      "real": {
        "image": "images/profiles/real/dither-dot-matrix.webp",
        "kind": "screenshot",
        "sourceTitle": "@0xharkirat · GitHub profile README",
        "sourceUrl": "https://github.com/0xharkirat"
      }
    },
    {
      "category": "profiles",
      "id": "cinematic-hud",
      "name": "Cinematic HUD",
      "group": "Emerging and receiving attention in 2026",
      "number": "02",
      "desc": "Orbital graphics, telemetry, radar and mission-control interfaces.",
      "note": "Modern technical identity",
      "links": [
        {
          "label": "Live templates",
          "url": "https://github.com/Jenesyx/pretty-github"
        }
      ],
      "drawn": "images/profiles/drawn/cinematic-hud.svg"
    },
    {
      "category": "profiles",
      "id": "animated-bento",
      "name": "Animated Bento",
      "group": "Emerging and receiving attention in 2026",
      "number": "03",
      "desc": "Uneven modular panels with coordinated motion and live data.",
      "note": "Recent implementation · July 2026",
      "links": [
        {
          "label": "Live card examples",
          "url": "https://github.com/aryansrao/readme-badge"
        }
      ],
      "drawn": "images/profiles/drawn/animated-bento.svg",
      "real": {
        "image": "images/profiles/real/animated-bento.webp",
        "kind": "screenshot",
        "sourceTitle": "@anasjameel300 · GitHub profile README",
        "sourceUrl": "https://github.com/anasjameel300"
      }
    },
    {
      "category": "profiles",
      "id": "living-companion-tamagotchi",
      "name": "Living Companion / Tamagotchi",
      "group": "Emerging and receiving attention in 2026",
      "number": "04",
      "desc": "A virtual character that evolves in response to your coding activity.",
      "note": "Emerging developer mascot culture",
      "links": [
        {
          "label": "Live pet cards",
          "url": "https://github.com/yerdaulet-damir/awesome-github-readme"
        }
      ],
      "drawn": "images/profiles/drawn/living-companion-tamagotchi.svg",
      "real": {
        "image": "images/profiles/real/living-companion-tamagotchi.webp",
        "kind": "source-image",
        "sourceTitle": "Pet Streak Cards · Awesome GitHub Readme",
        "sourceUrl": "https://github.com/yerdaulet-damir/awesome-github-readme",
        "author": "Cool GitHub README Contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/yerdaulet-damir/awesome-github-readme/blob/025a3ccceb85dc1d279a467a265ac2a4b64d9b5d/LICENSE",
        "notices": [
          "licences/yerdaulet-damir/awesome-github-readme/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "platform-mimicry",
      "name": "Platform Mimicry",
      "group": "Emerging and receiving attention in 2026",
      "number": "05",
      "desc": "Your profile styled like Linear, Spotify, Hacker News or another familiar application.",
      "note": "New card collection · May 2026",
      "links": [
        {
          "label": "Live platform cards",
          "url": "https://github.com/yerdaulet-damir/awesome-github-readme"
        }
      ],
      "drawn": "images/profiles/drawn/platform-mimicry.svg",
      "real": {
        "image": "images/profiles/real/platform-mimicry.webp",
        "kind": "source-image",
        "sourceTitle": "Platform Cards · Awesome GitHub Readme",
        "sourceUrl": "https://github.com/yerdaulet-damir/awesome-github-readme",
        "author": "Cool GitHub README Contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/yerdaulet-damir/awesome-github-readme/blob/025a3ccceb85dc1d279a467a265ac2a4b64d9b5d/LICENSE",
        "notices": [
          "licences/yerdaulet-damir/awesome-github-readme/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "shader-like-svg",
      "name": "Shader-like SVG",
      "group": "Emerging and receiving attention in 2026",
      "number": "06",
      "desc": "Animated liquid surfaces, iridescence and atmospheric gradients without WebGL.",
      "note": "Experimental visual direction",
      "links": [
        {
          "label": "Live rendered examples",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#09--avant-garde--showcase-tier"
        }
      ],
      "drawn": "images/profiles/drawn/shader-like-svg.svg",
      "real": {
        "image": "images/profiles/real/shader-like-svg.webp",
        "kind": "source-image",
        "sourceTitle": "Aurora Veil · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#09--avant-garde--showcase-tier",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "matte-clay-tactile-ui",
      "name": "Matte Clay / Tactile UI",
      "group": "Emerging and receiving attention in 2026",
      "number": "07",
      "desc": "Soft three-dimensional icons, rounded surfaces and tactile visual depth.",
      "note": "Recent README design · November 2026",
      "links": [
        {
          "label": "Live component studio",
          "url": "https://widgets.gitlytics.dev/profile-cards/"
        }
      ],
      "drawn": "images/profiles/drawn/matte-clay-tactile-ui.svg"
    },
    {
      "category": "profiles",
      "id": "generative-identity",
      "name": "Generative Identity",
      "group": "Emerging and receiving attention in 2026",
      "number": "08",
      "desc": "Your actual coding activity expressed as algorithmically generated artwork.",
      "note": "Experimental visual direction",
      "links": [
        {
          "label": "Rendered examples",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#12--generative--data-art"
        }
      ],
      "drawn": "images/profiles/drawn/generative-identity.svg",
      "real": {
        "image": "images/profiles/real/generative-identity.webp",
        "kind": "source-image",
        "sourceTitle": "Flow Field · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#12--generative--data-art",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "neo-analog-risograph",
      "name": "Neo-analog / Risograph",
      "group": "Emerging and receiving attention in 2026",
      "number": "09",
      "desc": "Intentional printing imperfections, textured paper and physical-media aesthetics.",
      "note": "Emerging niche in README design",
      "links": [
        {
          "label": "Rendered examples",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#10--print--analog"
        }
      ],
      "drawn": "images/profiles/drawn/neo-analog-risograph.svg",
      "real": {
        "image": "images/profiles/real/neo-analog-risograph.webp",
        "kind": "source-image",
        "sourceTitle": "Risograph Poster · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#10--print--analog",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "living-pixel-scenes",
      "name": "Living Pixel Scenes",
      "group": "Emerging and receiving attention in 2026",
      "number": "10",
      "desc": "Animated miniature worlds influenced by contributions, weather and activity.",
      "note": "Newer template direction",
      "links": [
        {
          "label": "Live template gallery",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/living-pixel-scenes.svg"
    },
    {
      "category": "profiles",
      "id": "metaphorical-data-visualization",
      "name": "Metaphorical Data Visualization",
      "group": "Emerging and receiving attention in 2026",
      "number": "11",
      "desc": "GitHub repositories and contributions represented as cities, transit maps, galaxies or ecosystems.",
      "note": "Newer template direction",
      "links": [
        {
          "label": "Live template gallery",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/metaphorical-data-visualization.svg"
    },
    {
      "category": "profiles",
      "id": "independent-editorial",
      "name": "Independent Editorial",
      "group": "Emerging and receiving attention in 2026",
      "number": "12",
      "desc": "The profile as a small independent publication, with curated content and deliberate typography.",
      "note": "Renewed interest in text-first design",
      "links": [
        {
          "label": "Live Paper Signal template",
          "url": "https://github.com/Jenesyx/pretty-github"
        }
      ],
      "drawn": "images/profiles/drawn/independent-editorial.svg"
    },
    {
      "category": "profiles",
      "id": "swiss-international-typographic",
      "name": "Swiss / International Typographic",
      "group": "Generation 4 — Design-led and experimental",
      "number": "13",
      "desc": "Precise grids, asymmetric composition, disciplined typography.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#11--swiss--brutalist"
        }
      ],
      "drawn": "images/profiles/drawn/swiss-international-typographic.svg",
      "real": {
        "image": "images/profiles/real/swiss-international-typographic.webp",
        "kind": "source-image",
        "sourceTitle": "Swiss Grid · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#11--swiss--brutalist",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "neo-brutalism",
      "name": "Neo-brutalism",
      "group": "Generation 4 — Design-led and experimental",
      "number": "14",
      "desc": "Thick outlines, hard shadows and unapologetically bold colors.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#11--swiss--brutalist"
        }
      ],
      "drawn": "images/profiles/drawn/neo-brutalism.svg",
      "real": {
        "image": "images/profiles/real/neo-brutalism.webp",
        "kind": "source-image",
        "sourceTitle": "Brutalist Slab · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#11--swiss--brutalist",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "engineering-blueprint",
      "name": "Engineering Blueprint",
      "group": "Generation 4 — Design-led and experimental",
      "number": "15",
      "desc": "Drafting grids, measurements, exploded diagrams and technical annotations.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#10--print--analog"
        }
      ],
      "drawn": "images/profiles/drawn/engineering-blueprint.svg",
      "real": {
        "image": "images/profiles/real/engineering-blueprint.webp",
        "kind": "source-image",
        "sourceTitle": "Blueprint Schematic · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#10--print--analog",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "typographic-specimen",
      "name": "Typographic Specimen",
      "group": "Generation 4 — Design-led and experimental",
      "number": "16",
      "desc": "The developer's identity presented as an experimental study in typography.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#11--swiss--brutalist"
        }
      ],
      "drawn": "images/profiles/drawn/typographic-specimen.svg",
      "real": {
        "image": "images/profiles/real/typographic-specimen.webp",
        "kind": "source-image",
        "sourceTitle": "Type Specimen · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#11--swiss--brutalist",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "holographic-trading-card",
      "name": "Holographic Trading Card",
      "group": "Generation 4 — Design-led and experimental",
      "number": "17",
      "desc": "Collectible-card compositions with reflective foil and identity statistics.",
      "links": [
        {
          "label": "Rendered examples",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/holographic-trading-card.svg"
    },
    {
      "category": "profiles",
      "id": "boarding-pass-ticket",
      "name": "Boarding Pass / Ticket",
      "group": "Generation 4 — Design-led and experimental",
      "number": "18",
      "desc": "Personal information presented as a travel ticket or admission pass.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#10--print--analog"
        }
      ],
      "drawn": "images/profiles/drawn/boarding-pass-ticket.svg",
      "real": {
        "image": "images/profiles/real/boarding-pass-ticket.webp",
        "kind": "source-image",
        "sourceTitle": "Boarding Pass · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#10--print--analog",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "vinyl-album-cover",
      "name": "Vinyl / Album Cover",
      "group": "Generation 4 — Design-led and experimental",
      "number": "19",
      "desc": "Projects become tracks, and personal branding becomes album artwork.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#10--print--analog"
        }
      ],
      "drawn": "images/profiles/drawn/vinyl-album-cover.svg",
      "real": {
        "image": "images/profiles/real/vinyl-album-cover.webp",
        "kind": "source-image",
        "sourceTitle": "Vinyl Sleeve · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#10--print--analog",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "newspaper-front-page",
      "name": "Newspaper / Front Page",
      "group": "Generation 4 — Design-led and experimental",
      "number": "20",
      "desc": "Headlines, newspaper columns, mastheads and editorial hierarchies.",
      "links": [
        {
          "label": "Front Page template",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/newspaper-front-page.svg"
    },
    {
      "category": "profiles",
      "id": "cinematic-title-sequence",
      "name": "Cinematic Title Sequence",
      "group": "Generation 4 — Design-led and experimental",
      "number": "21",
      "desc": "Personal introductions styled as film opening credits.",
      "links": [
        {
          "label": "Title Sequence template",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/cinematic-title-sequence.svg"
    },
    {
      "category": "profiles",
      "id": "retro-television",
      "name": "Retro Television",
      "group": "Generation 4 — Design-led and experimental",
      "number": "22",
      "desc": "CRT screens, broadcast graphics, channel indicators and analog controls.",
      "links": [
        {
          "label": "Retro TV template",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/retro-television.svg"
    },
    {
      "category": "profiles",
      "id": "neural-network",
      "name": "Neural Network",
      "group": "Generation 4 — Design-led and experimental",
      "number": "23",
      "desc": "Connected nodes, flowing signals and network topology graphics.",
      "links": [
        {
          "label": "Neural Pulse Lattice template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#09--avant-garde--showcase-tier"
        }
      ],
      "drawn": "images/profiles/drawn/neural-network.svg",
      "real": {
        "image": "images/profiles/real/neural-network.webp",
        "kind": "source-image",
        "sourceTitle": "Neural Pulse Lattice · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#09--avant-garde--showcase-tier",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "celestial-astronomical",
      "name": "Celestial / Astronomical",
      "group": "Generation 4 — Design-led and experimental",
      "number": "24",
      "desc": "Constellations, orbital paths, star maps and astronomical imagery.",
      "links": [
        {
          "label": "Rendered examples",
          "url": "https://github.com/ryanpolasky/ryme.md"
        }
      ],
      "drawn": "images/profiles/drawn/celestial-astronomical.svg",
      "real": {
        "image": "images/profiles/real/celestial-astronomical.webp",
        "kind": "source-image",
        "sourceTitle": "RyMe.md · Celestial Chart",
        "sourceUrl": "https://ryme.md/#showcase",
        "author": "Ryan Polasky",
        "licence": "MIT",
        "licenceUrl": "https://github.com/ryanpolasky/ryme.md/blob/aede040201f5ed5168eb74c5e1fe319895b724ed/LICENSE",
        "notices": [
          "licences/ryanpolasky/ryme.md/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "neofetch",
      "name": "Neofetch",
      "group": "Generation 4 — Design-led and experimental",
      "number": "25",
      "desc": "Linux system-information displays repurposed as personal identity cards.",
      "links": [
        {
          "label": "Live generator",
          "url": "https://profile-forge-mauve.vercel.app/terminal"
        }
      ],
      "drawn": "images/profiles/drawn/neofetch.svg"
    },
    {
      "category": "profiles",
      "id": "dark-luxury",
      "name": "Dark Luxury",
      "group": "Generation 4 — Design-led and experimental",
      "number": "26",
      "desc": "Dark surfaces, gold accents, monograms and refined typography.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#07--themed"
        }
      ],
      "drawn": "images/profiles/drawn/dark-luxury.svg",
      "real": {
        "image": "images/profiles/real/dark-luxury.webp",
        "kind": "source-image",
        "sourceTitle": "Dark Elegant · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#07--themed",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "case-file-dossier",
      "name": "Case File / Dossier",
      "group": "Generation 4 — Design-led and experimental",
      "number": "27",
      "desc": "Identity presented as a technical report, personnel file or research dossier.",
      "links": [
        {
          "label": "Case File template",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/case-file-dossier.svg"
    },
    {
      "category": "profiles",
      "id": "wrapped-data-storytelling",
      "name": "Wrapped / Data Storytelling",
      "group": "Generation 4 — Design-led and experimental",
      "number": "28",
      "desc": "Achievements and activity arranged into visual narratives and annual summaries.",
      "links": [
        {
          "label": "Live GitHub Wrapped",
          "url": "https://gitshine.com/wrapped"
        }
      ],
      "drawn": "images/profiles/drawn/wrapped-data-storytelling.svg"
    },
    {
      "category": "profiles",
      "id": "classic-bento-grid",
      "name": "Classic Bento Grid",
      "group": "Generation 3 — Modern visual identities",
      "number": "29",
      "desc": "Static modular cards arranged in a carefully balanced grid.",
      "links": [
        {
          "label": "Profile design examples",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/classic-bento-grid.svg"
    },
    {
      "category": "profiles",
      "id": "glassmorphism",
      "name": "Glassmorphism",
      "group": "Generation 3 — Modern visual identities",
      "number": "30",
      "desc": "Translucent panels, soft blur effects and colorful backgrounds.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#06--designer-portfolio"
        }
      ],
      "drawn": "images/profiles/drawn/glassmorphism.svg",
      "real": {
        "image": "images/profiles/real/glassmorphism.webp",
        "kind": "source-image",
        "sourceTitle": "Glassmorphism Hero · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#06--designer-portfolio",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "cyberpunk",
      "name": "Cyberpunk",
      "group": "Generation 3 — Modern visual identities",
      "number": "31",
      "desc": "Futuristic urban imagery, neon colors, glitch graphics and dystopian themes.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#07--themed"
        }
      ],
      "drawn": "images/profiles/drawn/cyberpunk.svg",
      "real": {
        "image": "images/profiles/real/cyberpunk.webp",
        "kind": "source-image",
        "sourceTitle": "Cyberpunk Neon · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#07--themed",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "synthwave-outrun",
      "name": "Synthwave / Outrun",
      "group": "Generation 3 — Modern visual identities",
      "number": "32",
      "desc": "Neon sunsets, perspective grids and futuristic 1980s nostalgia.",
      "links": [
        {
          "label": "Rendered examples",
          "url": "https://github.com/ryanpolasky/ryme.md"
        }
      ],
      "drawn": "images/profiles/drawn/synthwave-outrun.svg",
      "real": {
        "image": "images/profiles/real/synthwave-outrun.webp",
        "kind": "source-image",
        "sourceTitle": "RyMe.md · Neon Synthwave",
        "sourceUrl": "https://ryme.md/#showcase",
        "author": "Ryan Polasky",
        "licence": "MIT",
        "licenceUrl": "https://github.com/ryanpolasky/ryme.md/blob/aede040201f5ed5168eb74c5e1fe319895b724ed/LICENSE",
        "notices": [
          "licences/ryanpolasky/ryme.md/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "vaporwave",
      "name": "Vaporwave",
      "group": "Generation 3 — Modern visual identities",
      "number": "33",
      "desc": "Dreamlike pastels, retro computer graphics and surreal digital nostalgia.",
      "links": [
        {
          "label": "Related themed template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#07--themed"
        }
      ],
      "drawn": "images/profiles/drawn/vaporwave.svg",
      "real": {
        "image": "images/profiles/real/vaporwave.webp",
        "kind": "screenshot",
        "sourceTitle": "GitHub Profile Templates · Vaporwave",
        "sourceUrl": "https://github.com/Legendscene/github-profiles-template/blob/master/templates/themed/vaporwave.md"
      }
    },
    {
      "category": "profiles",
      "id": "ide-code-editor",
      "name": "IDE / Code Editor",
      "group": "Generation 3 — Modern visual identities",
      "number": "34",
      "desc": "Editor tabs, syntax highlighting, file trees and code-window borders.",
      "links": [
        {
          "label": "Rendered examples",
          "url": "https://github.com/ryanpolasky/ryme.md"
        }
      ],
      "drawn": "images/profiles/drawn/ide-code-editor.svg",
      "real": {
        "image": "images/profiles/real/ide-code-editor.webp",
        "kind": "source-image",
        "sourceTitle": "RyMe.md · Code Editor",
        "sourceUrl": "https://ryme.md/#showcase",
        "author": "Ryan Polasky",
        "licence": "MIT",
        "licenceUrl": "https://github.com/ryanpolasky/ryme.md/blob/aede040201f5ed5168eb74c5e1fe319895b724ed/LICENSE",
        "notices": [
          "licences/ryanpolasky/ryme.md/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "desktop-os",
      "name": "Desktop OS",
      "group": "Generation 3 — Modern visual identities",
      "number": "35",
      "desc": "Window chrome, title bars, simulated applications and desktop layouts.",
      "links": [
        {
          "label": "Related profile templates",
          "url": "https://github.com/ryanpolasky/ryme.md"
        }
      ],
      "drawn": "images/profiles/drawn/desktop-os.svg",
      "real": {
        "image": "images/profiles/real/desktop-os.webp",
        "kind": "screenshot",
        "sourceTitle": "@nasifsafwan · GitHub profile README",
        "sourceUrl": "https://github.com/nasifsafwan"
      }
    },
    {
      "category": "profiles",
      "id": "arcade-pac-man",
      "name": "Arcade / Pac-Man",
      "group": "Generation 3 — Modern visual identities",
      "number": "36",
      "desc": "Contribution data transformed into retro arcade levels.",
      "links": [
        {
          "label": "Live demo",
          "url": "https://abozanona.github.io/pacman-contribution-graph/"
        }
      ],
      "drawn": "images/profiles/drawn/arcade-pac-man.svg",
      "real": {
        "image": "images/profiles/real/arcade-pac-man.webp",
        "kind": "screenshot",
        "sourceTitle": "@abozanona · GitHub profile README",
        "sourceUrl": "https://github.com/abozanona"
      }
    },
    {
      "category": "profiles",
      "id": "rpg-character-sheet",
      "name": "RPG Character Sheet",
      "group": "Generation 3 — Modern visual identities",
      "number": "37",
      "desc": "Character classes, levels, attributes, experience and achievements.",
      "links": [
        {
          "label": "Character Sheet template",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/rpg-character-sheet.svg"
    },
    {
      "category": "profiles",
      "id": "cozy-quaint",
      "name": "Cozy / Quaint",
      "group": "Generation 3 — Modern visual identities",
      "number": "38",
      "desc": "Warm palettes, pixel illustrations, wood and farming-game aesthetics.",
      "links": [
        {
          "label": "Quaint templates",
          "url": "https://github.com/ryanpolasky/ryme.md"
        }
      ],
      "drawn": "images/profiles/drawn/cozy-quaint.svg",
      "real": {
        "image": "images/profiles/real/cozy-quaint.webp",
        "kind": "source-image",
        "sourceTitle": "RyMe.md · Quaint",
        "sourceUrl": "https://ryme.md/#showcase",
        "author": "Ryan Polasky",
        "licence": "MIT",
        "licenceUrl": "https://github.com/ryanpolasky/ryme.md/blob/aede040201f5ed5168eb74c5e1fe319895b724ed/LICENSE",
        "notices": [
          "licences/ryanpolasky/ryme.md/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "isometric-3d",
      "name": "Isometric 3D",
      "group": "Generation 3 — Modern visual identities",
      "number": "39",
      "desc": "Three-dimensional contribution calendars and architectural perspectives.",
      "links": [
        {
          "label": "Live examples",
          "url": "https://github.com/yoshi389111/github-profile-3d-contrib"
        }
      ],
      "drawn": "images/profiles/drawn/isometric-3d.svg",
      "real": {
        "image": "images/profiles/real/isometric-3d.webp",
        "kind": "source-image",
        "sourceTitle": "GitHub Profile 3D Contrib · Night view",
        "sourceUrl": "https://github.com/yoshi389111/github-profile-3d-contrib",
        "author": "SATO, Yoshiyuki",
        "licence": "MIT",
        "licenceUrl": "https://github.com/yoshi389111/github-profile-3d-contrib/blob/e235d118909be71eb7edb05482a3de4e76156df3/LICENSE",
        "notices": [
          "licences/yoshi389111/github-profile-3d-contrib/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "orbital-tech-sphere",
      "name": "Orbital / Tech Sphere",
      "group": "Generation 3 — Modern visual identities",
      "number": "40",
      "desc": "Technology logos arranged around rotating spheres and spatial compositions.",
      "links": [
        {
          "label": "Rendered template",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#03--3d--immersive"
        }
      ],
      "drawn": "images/profiles/drawn/orbital-tech-sphere.svg",
      "real": {
        "image": "images/profiles/real/orbital-tech-sphere.webp",
        "kind": "source-image",
        "sourceTitle": "Tech Sphere · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#03--3d--immersive",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "monochromatic",
      "name": "Monochromatic",
      "group": "Generation 3 — Modern visual identities",
      "number": "41",
      "desc": "A single color family, usually grayscale, with restrained visual contrast.",
      "links": [
        {
          "label": "Minimal template collection",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#01--minimal"
        }
      ],
      "drawn": "images/profiles/drawn/monochromatic.svg",
      "real": {
        "image": "images/profiles/real/monochromatic.webp",
        "kind": "source-image",
        "sourceTitle": "Editorial Card · Awesome GitHub Profile",
        "sourceUrl": "https://github.com/beydemirfurkan/awesome-github-profile#01--minimal",
        "author": "Awesome GitHub Profile contributors",
        "licence": "MIT",
        "licenceUrl": "https://github.com/beydemirfurkan/awesome-github-profile/blob/b065d891d661cdaacff4e6a0be643199698931c1/LICENSE",
        "notices": [
          "licences/beydemirfurkan/awesome-github-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "modern-flat-product-ui",
      "name": "Modern Flat / Product UI",
      "group": "Generation 3 — Modern visual identities",
      "number": "42",
      "desc": "Clean cards, simple icons, clear spacing and a modern SaaS application feel.",
      "links": [
        {
          "label": "Live card studio",
          "url": "https://widgets.gitlytics.dev/profile-cards/"
        }
      ],
      "drawn": "images/profiles/drawn/modern-flat-product-ui.svg"
    },
    {
      "category": "profiles",
      "id": "analytics-dashboard",
      "name": "Analytics Dashboard",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "43",
      "desc": "Comprehensive metrics, charts, activity summaries and data visualization.",
      "links": [
        {
          "label": "Live examples",
          "url": "https://github.com/lowlighter/metrics"
        }
      ],
      "drawn": "images/profiles/drawn/analytics-dashboard.svg",
      "real": {
        "image": "images/profiles/real/analytics-dashboard.webp",
        "kind": "screenshot",
        "sourceTitle": "@lowlighter · GitHub profile README",
        "sourceUrl": "https://github.com/lowlighter"
      }
    },
    {
      "category": "profiles",
      "id": "stats-cards",
      "name": "Stats Cards",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "44",
      "desc": "Individual cards displaying stars, commits, repositories and languages.",
      "links": [
        {
          "label": "Live examples",
          "url": "https://github.com/anuraghazra/github-readme-stats"
        }
      ],
      "drawn": "images/profiles/drawn/stats-cards.svg",
      "real": {
        "image": "images/profiles/real/stats-cards.webp",
        "kind": "source-image",
        "sourceTitle": "GitHub Readme Stats · Theme examples",
        "sourceUrl": "https://github.com/anuraghazra/github-readme-stats#themes",
        "author": "Anurag Hazra",
        "licence": "MIT",
        "licenceUrl": "https://github.com/anuraghazra/github-readme-stats/blob/54a7985aeefda00d5eadb55b80c17c7f976c37d2/LICENSE",
        "notices": [
          "licences/anuraghazra/github-readme-stats/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "achievement-trophy-wall",
      "name": "Achievement / Trophy Wall",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "45",
      "desc": "Personal milestones presented as collectible trophies and awards.",
      "links": [
        {
          "label": "Live examples",
          "url": "https://github.com/ryo-ma/github-profile-trophy"
        }
      ],
      "drawn": "images/profiles/drawn/achievement-trophy-wall.svg",
      "real": {
        "image": "images/profiles/real/achievement-trophy-wall.webp",
        "kind": "source-image",
        "sourceTitle": "GitHub Profile Trophy · Dark theme example",
        "sourceUrl": "https://github.com/ryo-ma/github-profile-trophy",
        "author": "ryo-ma",
        "licence": "MIT",
        "licenceUrl": "https://github.com/ryo-ma/github-profile-trophy/blob/43736b50a82fca73c8df1c81abb40aa03519975c/LICENSE",
        "notices": [
          "licences/ryo-ma/github-profile-trophy/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "contribution-snake",
      "name": "Contribution Snake",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "46",
      "desc": "An animated snake traversing the contribution calendar.",
      "links": [
        {
          "label": "Live examples",
          "url": "https://github.com/Platane/snk"
        }
      ],
      "drawn": "images/profiles/drawn/contribution-snake.svg",
      "real": {
        "image": "images/profiles/real/contribution-snake.webp",
        "kind": "screenshot",
        "sourceTitle": "@Platane · GitHub profile README",
        "sourceUrl": "https://github.com/Platane"
      }
    },
    {
      "category": "profiles",
      "id": "icon-grid",
      "name": "Icon Grid",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "47",
      "desc": "Clean grids of technology logos and programming-language icons.",
      "links": [
        {
          "label": "Live icon collection",
          "url": "https://github.com/tandpfun/skill-icons"
        }
      ],
      "drawn": "images/profiles/drawn/icon-grid.svg",
      "real": {
        "image": "images/profiles/real/icon-grid.webp",
        "kind": "screenshot",
        "sourceTitle": "@anasjameel300 · GitHub profile README",
        "sourceUrl": "https://github.com/anasjameel300"
      }
    },
    {
      "category": "profiles",
      "id": "gradient-wave",
      "name": "Gradient / Wave",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "48",
      "desc": "Colorful flowing shapes, gradient backgrounds and decorative hero banners.",
      "links": [
        {
          "label": "Live banner examples",
          "url": "https://github.com/kyechan99/capsule-render"
        }
      ],
      "drawn": "images/profiles/drawn/gradient-wave.svg",
      "real": {
        "image": "images/profiles/real/gradient-wave.webp",
        "kind": "screenshot",
        "sourceTitle": "@codebysofiav · GitHub profile README",
        "sourceUrl": "https://github.com/codebysofiav"
      }
    },
    {
      "category": "profiles",
      "id": "typewriter",
      "name": "Typewriter",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "49",
      "desc": "Animated introductions that simulate typing and deleting text.",
      "links": [
        {
          "label": "Live examples",
          "url": "https://github.com/DenverCoder1/readme-typing-svg"
        }
      ],
      "drawn": "images/profiles/drawn/typewriter.svg",
      "real": {
        "image": "images/profiles/real/typewriter.webp",
        "kind": "screenshot",
        "sourceTitle": "@DenverCoder1 · GitHub profile README",
        "sourceUrl": "https://github.com/DenverCoder1"
      }
    },
    {
      "category": "profiles",
      "id": "music-media",
      "name": "Music / Media",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "50",
      "desc": "Album covers, listening activity, equalizers and personal music taste.",
      "links": [
        {
          "label": "Dynamic widget collection",
          "url": "https://github.com/yerdaulet-damir/awesome-github-readme"
        }
      ],
      "drawn": "images/profiles/drawn/music-media.svg",
      "real": {
        "image": "images/profiles/real/music-media.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Liner notes",
        "sourceUrl": "examples/profiles/music-media/README.md"
      }
    },
    {
      "category": "profiles",
      "id": "live-status-activity-feed",
      "name": "Live Status / Activity Feed",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "51",
      "desc": "Current activities, coding time, recent commits and automatically updated content.",
      "links": [
        {
          "label": "Real profile examples",
          "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#dynamic-realtime-"
        }
      ],
      "drawn": "images/profiles/drawn/live-status-activity-feed.svg",
      "real": {
        "image": "images/profiles/real/live-status-activity-feed.webp",
        "kind": "screenshot",
        "sourceTitle": "@maximousblk · GitHub profile README",
        "sourceUrl": "https://github.com/maximousblk"
      }
    },
    {
      "category": "profiles",
      "id": "interactive-playground",
      "name": "Interactive Playground",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "52",
      "desc": "Profiles featuring community-driven games, puzzles or guestbooks.",
      "links": [
        {
          "label": "Game profile collection",
          "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#game-mode-"
        }
      ],
      "drawn": "images/profiles/drawn/interactive-playground.svg",
      "real": {
        "image": "images/profiles/real/interactive-playground.webp",
        "kind": "screenshot",
        "sourceTitle": "@timburgan · GitHub profile README",
        "sourceUrl": "https://github.com/timburgan"
      }
    },
    {
      "category": "profiles",
      "id": "animated-illustration",
      "name": "Animated Illustration",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "53",
      "desc": "Animated characters, moving environments and custom visual scenes.",
      "links": [
        {
          "label": "Animated profile collection",
          "url": "https://github.com/nitr0yukkuri/awesome-github-profile-gallery"
        }
      ],
      "drawn": "images/profiles/drawn/animated-illustration.svg"
    },
    {
      "category": "profiles",
      "id": "personal-blog-digital-garden",
      "name": "Personal Blog / Digital Garden",
      "group": "Generation 2 — Dynamic and widget-driven",
      "number": "54",
      "desc": "Profiles organized around articles, writing, ideas and continuously growing knowledge.",
      "links": [
        {
          "label": "Live profile - Simon Willison",
          "url": "https://github.com/simonw"
        }
      ],
      "drawn": "images/profiles/drawn/personal-blog-digital-garden.svg",
      "real": {
        "image": "images/profiles/real/personal-blog-digital-garden.webp",
        "kind": "screenshot",
        "sourceTitle": "@simonw · GitHub profile README",
        "sourceUrl": "https://github.com/simonw"
      }
    },
    {
      "category": "profiles",
      "id": "hacker-terminal-phosphor",
      "name": "Hacker Terminal / Phosphor",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "55",
      "desc": "Black backgrounds, green text, shell commands and hacker imagery.",
      "links": [
        {
          "label": "Terminal templates",
          "url": "https://github.com/beydemirfurkan/awesome-github-profile#01--minimal"
        }
      ],
      "drawn": "images/profiles/drawn/hacker-terminal-phosphor.svg",
      "real": {
        "image": "images/profiles/real/hacker-terminal-phosphor.webp",
        "kind": "screenshot",
        "sourceTitle": "@Jenesyx · GitHub profile README",
        "sourceUrl": "https://github.com/Jenesyx"
      }
    },
    {
      "category": "profiles",
      "id": "ascii-art",
      "name": "ASCII Art",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "56",
      "desc": "Illustrations and decorative lettering constructed from text characters.",
      "links": [
        {
          "label": "Creative profile gallery",
          "url": "https://github.com/nitr0yukkuri/awesome-github-profile-gallery"
        }
      ],
      "drawn": "images/profiles/drawn/ascii-art.svg",
      "real": {
        "image": "images/profiles/real/ascii-art.webp",
        "kind": "screenshot",
        "sourceTitle": "@Jenesyx · GitHub profile README",
        "sourceUrl": "https://github.com/Jenesyx"
      }
    },
    {
      "category": "profiles",
      "id": "code-as-identity",
      "name": "Code-as-Identity",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "57",
      "desc": "A biography written as a JavaScript object, Python class, YAML or other code.",
      "links": [
        {
          "label": "Code profile examples",
          "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#code-mode-%E2%80%8D"
        }
      ],
      "drawn": "images/profiles/drawn/code-as-identity.svg",
      "real": {
        "image": "images/profiles/real/code-as-identity.webp",
        "kind": "screenshot",
        "sourceTitle": "@Zhenye-Na · GitHub profile README",
        "sourceUrl": "https://github.com/Zhenye-Na"
      }
    },
    {
      "category": "profiles",
      "id": "pure-minimalism",
      "name": "Pure Minimalism",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "58",
      "desc": "A handful of lines, carefully chosen links and almost no decoration.",
      "links": [
        {
          "label": "Minimal profile examples",
          "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#minimalistic-"
        }
      ],
      "drawn": "images/profiles/drawn/pure-minimalism.svg",
      "real": {
        "image": "images/profiles/real/pure-minimalism.webp",
        "kind": "screenshot",
        "sourceTitle": "@caneco · GitHub profile README",
        "sourceUrl": "https://github.com/caneco",
        "author": "Caneco",
        "licence": "MIT",
        "licenceUrl": "https://github.com/caneco/caneco/blob/7a04ae9f0ac8f7d1d693471feffbc8dd5e44e937/LICENSE",
        "notices": [
          "licences/caneco/caneco/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "resume-cv",
      "name": "Résumé / CV",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "59",
      "desc": "Structured experience, education, technical skills and contact information.",
      "links": [
        {
          "label": "Profile templates",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/resume-cv.svg"
    },
    {
      "category": "profiles",
      "id": "digital-business-card",
      "name": "Digital Business Card",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "60",
      "desc": "A compact identity, role, contact details and essential links.",
      "links": [
        {
          "label": "Profile card studio",
          "url": "https://widgets.gitlytics.dev/profile-cards/"
        }
      ],
      "drawn": "images/profiles/drawn/digital-business-card.svg",
      "real": {
        "image": "images/profiles/real/digital-business-card.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Map engineer",
        "sourceUrl": "examples/profiles/digital-business-card/README.md"
      }
    },
    {
      "category": "profiles",
      "id": "project-showcase-portfolio",
      "name": "Project Showcase / Portfolio",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "61",
      "desc": "Featured repositories, screenshots, project descriptions and demonstrations.",
      "links": [
        {
          "label": "Portfolio templates",
          "url": "https://www.gitskins.com/templates"
        }
      ],
      "drawn": "images/profiles/drawn/project-showcase-portfolio.svg"
    },
    {
      "category": "profiles",
      "id": "badge-wall",
      "name": "Badge Wall",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "62",
      "desc": "Shields.io badges arranged into categories of technologies and skills.",
      "links": [
        {
          "label": "Badge gallery",
          "url": "https://shields.io/"
        }
      ],
      "drawn": "images/profiles/drawn/badge-wall.svg",
      "real": {
        "image": "images/profiles/real/badge-wall.webp",
        "kind": "screenshot",
        "sourceTitle": "@codebysofiav · GitHub profile README",
        "sourceUrl": "https://github.com/codebysofiav"
      }
    },
    {
      "category": "profiles",
      "id": "anime-manga",
      "name": "Anime / Manga",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "63",
      "desc": "Anime characters, Japanese-inspired artwork and manga illustrations.",
      "links": [
        {
          "label": "Real profile examples",
          "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#anime-"
        }
      ],
      "drawn": "images/profiles/drawn/anime-manga.svg"
    },
    {
      "category": "profiles",
      "id": "retro-pixel-art",
      "name": "Retro Pixel Art",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "64",
      "desc": "Eight-bit graphics, pixel lettering and vintage videogame imagery.",
      "links": [
        {
          "label": "Rendered pixel-art examples",
          "url": "https://github.com/TheMysteriousGhost/pixel-profile"
        }
      ],
      "drawn": "images/profiles/drawn/retro-pixel-art.svg",
      "real": {
        "image": "images/profiles/real/retro-pixel-art.webp",
        "kind": "source-image",
        "sourceTitle": "Pixel Profile · Pixel ghost banner",
        "sourceUrl": "https://github.com/TheMysteriousGhost/pixel-profile",
        "author": "sknoyon324234234234",
        "licence": "MIT",
        "licenceUrl": "https://github.com/TheMysteriousGhost/pixel-profile/blob/ce302ba5b9f6c1c7f6ce21fdfd899bc09c897985/LICENSE",
        "notices": [
          "licences/TheMysteriousGhost/pixel-profile/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "cartoon-illustrated",
      "name": "Cartoon / Illustrated",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "65",
      "desc": "Friendly characters, custom vector artwork and illustrated developer identities.",
      "links": [
        {
          "label": "Illustrated profile gallery",
          "url": "https://github.com/nitr0yukkuri/awesome-github-profile-gallery"
        }
      ],
      "drawn": "images/profiles/drawn/cartoon-illustrated.svg",
      "real": {
        "image": "images/profiles/real/cartoon-illustrated.webp",
        "kind": "screenshot",
        "sourceTitle": "@Thaiane · GitHub profile README",
        "sourceUrl": "https://github.com/Thaiane"
      }
    },
    {
      "category": "profiles",
      "id": "playful-emoji-centric",
      "name": "Playful / Emoji-centric",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "66",
      "desc": "Expressive emojis, informal language and colorful visual decorations.",
      "links": [
        {
          "label": "Classic profile gallery",
          "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme"
        }
      ],
      "drawn": "images/profiles/drawn/playful-emoji-centric.svg",
      "real": {
        "image": "images/profiles/real/playful-emoji-centric.webp",
        "kind": "screenshot",
        "sourceTitle": "@abhisheknaiidu · GitHub profile README",
        "sourceUrl": "https://github.com/abhisheknaiidu"
      }
    },
    {
      "category": "profiles",
      "id": "maximalism",
      "name": "Maximalism",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "67",
      "desc": "A dense combination of statistics, badges, illustrations, widgets and animations.",
      "links": [
        {
          "label": "Real profile gallery",
          "url": "https://github.com/nitr0yukkuri/awesome-github-profile-gallery"
        }
      ],
      "drawn": "images/profiles/drawn/maximalism.svg",
      "real": {
        "image": "images/profiles/real/maximalism.webp",
        "kind": "screenshot",
        "sourceTitle": "@lord-saviord1 · GitHub profile README",
        "sourceUrl": "https://github.com/lord-saviord1"
      }
    },
    {
      "category": "profiles",
      "id": "descriptive-markdown-native",
      "name": "Descriptive / Markdown-native",
      "group": "Generation 1 — The original GitHub profile styles",
      "number": "68",
      "desc": "Standard Markdown headings, paragraphs and lists, without a custom visual system.",
      "links": [
        {
          "label": "Descriptive profile examples",
          "url": "https://github.com/abhisheknaiidu/awesome-github-profile-readme#descriptive-"
        }
      ],
      "drawn": "images/profiles/drawn/descriptive-markdown-native.svg",
      "real": {
        "image": "images/profiles/real/descriptive-markdown-native.webp",
        "kind": "screenshot",
        "sourceTitle": "@rednafi · GitHub profile README",
        "sourceUrl": "https://github.com/rednafi",
        "author": "Redowan Delowar",
        "licence": "MIT",
        "licenceUrl": "https://github.com/rednafi/rednafi/blob/8cd4f439e33d77f7b777dac4966afac0204fefbd/LICENSE",
        "notices": [
          "licences/rednafi/rednafi/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "y2k",
      "name": "Y2K",
      "group": "Further aesthetics to explore",
      "number": "69",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/y2k.svg",
      "real": {
        "image": "images/profiles/real/y2k.webp",
        "kind": "screenshot",
        "sourceTitle": "@VictorGugug · GitHub profile README",
        "sourceUrl": "https://github.com/VictorGugug"
      }
    },
    {
      "category": "profiles",
      "id": "frutiger-aero",
      "name": "Frutiger Aero",
      "group": "Further aesthetics to explore",
      "number": "70",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/frutiger-aero.svg",
      "real": {
        "image": "images/profiles/real/frutiger-aero.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Desktop weather tools",
        "sourceUrl": "examples/profiles/frutiger-aero/README.md"
      }
    },
    {
      "category": "profiles",
      "id": "windows-95",
      "name": "Windows 95",
      "group": "Further aesthetics to explore",
      "number": "71",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/windows-95.svg"
    },
    {
      "category": "profiles",
      "id": "web-1-0",
      "name": "Web 1.0",
      "group": "Further aesthetics to explore",
      "number": "72",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/web-1-0.svg"
    },
    {
      "category": "profiles",
      "id": "neumorphism",
      "name": "Neumorphism",
      "group": "Further aesthetics to explore",
      "number": "73",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/neumorphism.svg",
      "real": {
        "image": "images/profiles/real/neumorphism.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Audio tools",
        "sourceUrl": "examples/profiles/neumorphism/README.md"
      }
    },
    {
      "category": "profiles",
      "id": "skeuomorphism",
      "name": "Skeuomorphism",
      "group": "Further aesthetics to explore",
      "number": "74",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/skeuomorphism.svg"
    },
    {
      "category": "profiles",
      "id": "bauhaus",
      "name": "Bauhaus",
      "group": "Further aesthetics to explore",
      "number": "75",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/bauhaus.svg",
      "real": {
        "image": "images/profiles/real/bauhaus.webp",
        "kind": "screenshot",
        "sourceTitle": "@paul0li · GitHub profile README",
        "sourceUrl": "https://github.com/paul0li"
      }
    },
    {
      "category": "profiles",
      "id": "art-deco",
      "name": "Art Deco",
      "group": "Further aesthetics to explore",
      "number": "76",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/art-deco.svg",
      "real": {
        "image": "images/profiles/real/art-deco.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · The projection room",
        "sourceUrl": "examples/profiles/art-deco/README.md"
      }
    },
    {
      "category": "profiles",
      "id": "memphis",
      "name": "Memphis",
      "group": "Further aesthetics to explore",
      "number": "77",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/memphis.svg",
      "real": {
        "image": "images/profiles/real/memphis.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Play lab",
        "sourceUrl": "examples/profiles/memphis/README.md"
      }
    },
    {
      "category": "profiles",
      "id": "acid-graphics",
      "name": "Acid Graphics",
      "group": "Further aesthetics to explore",
      "number": "78",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/acid-graphics.svg",
      "real": {
        "image": "images/profiles/real/acid-graphics.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Night build",
        "sourceUrl": "examples/profiles/acid-graphics/README.md",
        "author": "badges by Shields.io and a header by Ye-Chan Kang (Capsule Render)",
        "licence": "MIT",
        "licenceUrl": "https://github.com/kyechan99/capsule-render/blob/050f139e07d2c85ddcdcf8897d38fdd1c62897b8/LICENSE",
        "notices": [
          "licences/kyechan99/capsule-render/LICENSE.txt",
          "licences/badges/shields/LICENSE-MIT.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "industrial-scada",
      "name": "Industrial / SCADA",
      "group": "Further aesthetics to explore",
      "number": "79",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/industrial-scada.svg",
      "real": {
        "image": "images/profiles/real/industrial-scada.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Bench telemetry",
        "sourceUrl": "examples/profiles/industrial-scada/README.md",
        "author": "badges by Shields.io",
        "licence": "MIT",
        "licenceUrl": "https://github.com/badges/shields/blob/c806290ae34e6e8f585d88b371f2087e4f5d3978/LICENSE-MIT",
        "notices": [
          "licences/badges/shields/LICENSE-MIT.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "solarpunk",
      "name": "Solarpunk",
      "group": "Further aesthetics to explore",
      "number": "80",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/solarpunk.svg",
      "real": {
        "image": "images/profiles/real/solarpunk.webp",
        "kind": "source-image",
        "sourceTitle": "Garden Graph · Solarpunk garden",
        "sourceUrl": "https://github.com/Shagshag/garden-graph",
        "author": "Georges Cubas",
        "licence": "MIT",
        "licenceUrl": "https://github.com/Shagshag/garden-graph/blob/2e3c0db701f7098aea413aafb27bf11ab51b0dc2/LICENSE",
        "notices": [
          "licences/Shagshag/garden-graph/LICENSE.txt"
        ]
      }
    },
    {
      "category": "profiles",
      "id": "steampunk",
      "name": "Steampunk",
      "group": "Further aesthetics to explore",
      "number": "81",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/steampunk.svg",
      "real": {
        "image": "images/profiles/real/steampunk.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Engine room",
        "sourceUrl": "examples/profiles/steampunk/README.md"
      }
    },
    {
      "category": "profiles",
      "id": "dark-academia",
      "name": "Dark Academia",
      "group": "Further aesthetics to explore",
      "number": "82",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/dark-academia.svg"
    },
    {
      "category": "profiles",
      "id": "wabi-sabi",
      "name": "Wabi-sabi",
      "group": "Further aesthetics to explore",
      "number": "83",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/wabi-sabi.svg",
      "real": {
        "image": "images/profiles/real/wabi-sabi.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Field notes",
        "sourceUrl": "examples/profiles/wabi-sabi/README.md",
        "author": "a photograph from the Cleveland Museum of Art: Sake Pourer with Bellflowers, attributed to Seifū Yohei I (2022.143.2)",
        "licence": "CC0 1.0",
        "licenceUrl": "https://www.clevelandart.org/art/2022.143.2"
      }
    },
    {
      "category": "profiles",
      "id": "scandinavian",
      "name": "Scandinavian",
      "group": "Further aesthetics to explore",
      "number": "84",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/scandinavian.svg",
      "real": {
        "image": "images/profiles/real/scandinavian.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · A small workspace",
        "sourceUrl": "examples/profiles/scandinavian/README.md",
        "author": "a photograph by Ruslan Bardash",
        "licence": "Unsplash License",
        "licenceUrl": "https://unsplash.com/license"
      }
    },
    {
      "category": "profiles",
      "id": "hand-drawn",
      "name": "Hand-drawn",
      "group": "Further aesthetics to explore",
      "number": "85",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/hand-drawn.svg",
      "real": {
        "image": "images/profiles/real/hand-drawn.webp",
        "kind": "screenshot",
        "sourceTitle": "@garvittsingla · GitHub profile README",
        "sourceUrl": "https://github.com/garvittsingla"
      }
    },
    {
      "category": "profiles",
      "id": "scrapbook-collage",
      "name": "Scrapbook / Collage",
      "group": "Further aesthetics to explore",
      "number": "86",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/scrapbook-collage.svg",
      "real": {
        "image": "images/profiles/real/scrapbook-collage.webp",
        "kind": "rendered-example",
        "sourceTitle": "Folia Kanban · Studio scrapbook",
        "sourceUrl": "examples/profiles/scrapbook-collage/README.md",
        "author": "photographs by Aaron Burden, Galina N and Nathan Dumlao",
        "licence": "Unsplash License",
        "licenceUrl": "https://unsplash.com/license"
      }
    },
    {
      "category": "profiles",
      "id": "pastel-kawaii",
      "name": "Pastel / Kawaii",
      "group": "Further aesthetics to explore",
      "number": "87",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/pastel-kawaii.svg",
      "real": {
        "image": "images/profiles/real/pastel-kawaii.webp",
        "kind": "screenshot",
        "sourceTitle": "@Shiona1 · GitHub profile README",
        "sourceUrl": "https://github.com/Shiona1"
      }
    },
    {
      "category": "profiles",
      "id": "gothic",
      "name": "Gothic",
      "group": "Further aesthetics to explore",
      "number": "88",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/gothic.svg"
    },
    {
      "category": "profiles",
      "id": "material-design",
      "name": "Material Design",
      "group": "Further aesthetics to explore",
      "number": "89",
      "links": [
        {
          "label": "Design Style Skill",
          "url": "https://github.com/yanliudesign/design-style-skill"
        },
        {
          "label": "Archetype",
          "url": "https://github.com/butageek/archetype"
        }
      ],
      "drawn": "images/profiles/drawn/material-design.svg",
      "real": {
        "image": "images/profiles/real/material-design.webp",
        "kind": "rendered-example",
        "sourceTitle": "nook · Android developer",
        "sourceUrl": "examples/profiles/material-design/README.md"
      }
    }
  ]
};

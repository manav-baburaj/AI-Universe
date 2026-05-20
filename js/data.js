/**
 * data.js
 * -------
 * All AI tool entries used to populate the directory.
 * Each object represents one AI tool with its metadata.
 *
 * Fields:
 *   id       – unique number
 *   name     – display name
 *   emoji    – icon shown on the card
 *   category – which category section it belongs to
 *   catColor – hex color for the category icon background
 *   pricing  – "free" | "freemium" | "paid"
 *   price    – human-readable price string
 *   plan     – short plan label shown in the modal
 *   desc     – one-sentence description
 *   tags     – array of short keyword tags
 *   rating   – number out of 5
 *   reviews  – review count string (display only)
 *   features – array of key feature strings
 *   url      – link opened when user clicks "Open Tool"
 *   isNew    – boolean; shows a "New" badge if true
 */

const AI_DATA = [

  // ── CONVERSATIONAL AI ──────────────────────────────────────
  {
    id: 1, name: "ChatGPT", emoji: "💬",
    category: "Conversational AI", catColor: "#6366F1",
    pricing: "freemium", price: "Free / $20/mo", plan: "Freemium",
    desc: "OpenAI's flagship conversational AI. Understands complex prompts, writes code, summarises documents, and much more.",
    tags: ["Chat", "Writing", "Code"],
    rating: 4.9, reviews: "2.1M",
    features: ["GPT-4o model access", "Code interpreter", "Image generation", "Custom GPTs", "Plugin ecosystem"],
    url: "https://chat.openai.com", isNew: false
  },
  {
    id: 2, name: "Claude", emoji: "🧠",
    category: "Conversational AI", catColor: "#6366F1",
    pricing: "freemium", price: "Free / $20/mo", plan: "Freemium",
    desc: "Anthropic's AI assistant focused on safety, helpfulness, and honesty. Excellent at long-document analysis.",
    tags: ["Chat", "Analysis", "Writing"],
    rating: 4.8, reviews: "890K",
    features: ["200K context window", "Document analysis", "Code generation", "Artifact creation", "Thoughtful reasoning"],
    url: "https://claude.ai", isNew: false
  },
  {
    id: 3, name: "Gemini", emoji: "✨",
    category: "Conversational AI", catColor: "#6366F1",
    pricing: "freemium", price: "Free / $20/mo", plan: "Freemium",
    desc: "Google's multimodal AI that integrates deeply with Google Workspace, Search, and Gmail.",
    tags: ["Chat", "Multimodal", "Google"],
    rating: 4.6, reviews: "1.4M",
    features: ["Google Workspace integration", "Multimodal input", "Real-time search", "Gemini Advanced", "Code execution"],
    url: "https://gemini.google.com", isNew: false
  },
  {
    id: 4, name: "Microsoft Copilot", emoji: "🪟",
    category: "Conversational AI", catColor: "#6366F1",
    pricing: "freemium", price: "Free / $30/mo", plan: "Freemium",
    desc: "Microsoft's AI powered by GPT-4. Integrated into Windows, Office, and Bing for seamless productivity.",
    tags: ["Chat", "Office", "Search"],
    rating: 4.5, reviews: "670K",
    features: ["Office 365 integration", "Bing search access", "Image creation", "Enterprise security", "Voice input"],
    url: "https://copilot.microsoft.com", isNew: false
  },
  {
    id: 5, name: "Perplexity AI", emoji: "🔎",
    category: "Conversational AI", catColor: "#6366F1",
    pricing: "freemium", price: "Free / $20/mo", plan: "Freemium",
    desc: "AI-powered search engine that answers questions with cited sources in real time.",
    tags: ["Search", "Research", "Citations"],
    rating: 4.7, reviews: "430K",
    features: ["Real-time web search", "Source citations", "Spaces for research", "Pro search mode", "File upload"],
    url: "https://perplexity.ai", isNew: false
  },

  // ── IMAGE GENERATION ───────────────────────────────────────
  {
    id: 6, name: "Midjourney", emoji: "🎨",
    category: "Image Generation", catColor: "#EC4899",
    pricing: "paid", price: "From $10/mo", plan: "Paid",
    desc: "Industry-leading AI image generator known for stunning, photorealistic and artistic visuals.",
    tags: ["Images", "Art", "Design"],
    rating: 4.9, reviews: "1.8M",
    features: ["High-fidelity images", "Style consistency", "Multiple aspect ratios", "Variations & upscaling", "Community gallery"],
    url: "https://midjourney.com", isNew: false
  },
  {
    id: 7, name: "DALL·E 3", emoji: "🖼️",
    category: "Image Generation", catColor: "#EC4899",
    pricing: "freemium", price: "Free with ChatGPT Plus", plan: "Freemium",
    desc: "OpenAI's image model integrated into ChatGPT. Generate images from detailed text prompts.",
    tags: ["Images", "OpenAI", "Creative"],
    rating: 4.7, reviews: "980K",
    features: ["Conversational image editing", "High resolution output", "Safety filters", "Direct ChatGPT integration", "API access"],
    url: "https://openai.com/dall-e-3", isNew: false
  },
  {
    id: 8, name: "Stable Diffusion", emoji: "🌊",
    category: "Image Generation", catColor: "#EC4899",
    pricing: "free", price: "Free (open source)", plan: "Free",
    desc: "Open-source image generation model that can be run locally or via platforms like DreamStudio.",
    tags: ["Open Source", "Local", "Customisable"],
    rating: 4.6, reviews: "560K",
    features: ["Fully open-source", "Run locally", "Thousands of fine-tunes", "ControlNet support", "No content restrictions"],
    url: "https://stability.ai", isNew: false
  },
  {
    id: 9, name: "Adobe Firefly", emoji: "🔥",
    category: "Image Generation", catColor: "#EC4899",
    pricing: "freemium", price: "Free / CC Plans", plan: "Freemium",
    desc: "Adobe's AI image generator trained on licensed content, built into Creative Cloud apps.",
    tags: ["Adobe", "Commercial", "Design"],
    rating: 4.5, reviews: "340K",
    features: ["Commercially safe images", "Photoshop integration", "Text effects", "Generative fill", "Style reference"],
    url: "https://firefly.adobe.com", isNew: false
  },
  {
    id: 10, name: "Ideogram", emoji: "💡",
    category: "Image Generation", catColor: "#EC4899",
    pricing: "freemium", price: "Free / $8/mo", plan: "Freemium",
    desc: "AI image generator with best-in-class text rendering inside images. Great for posters and logos.",
    tags: ["Text-in-image", "Logos", "Posters"],
    rating: 4.6, reviews: "210K",
    features: ["Accurate text in images", "Typography styles", "Poster generation", "Magic prompt", "Remix images"],
    url: "https://ideogram.ai", isNew: true
  },

  // ── CODE & DEVELOPMENT ─────────────────────────────────────
  {
    id: 11, name: "GitHub Copilot", emoji: "👨‍💻",
    category: "Code & Development", catColor: "#10B981",
    pricing: "paid", price: "$10/mo", plan: "Paid",
    desc: "AI pair programmer that suggests code completions and entire functions inside your IDE.",
    tags: ["Code", "IDE", "GitHub"],
    rating: 4.8, reviews: "1.2M",
    features: ["Real-time code completion", "Multi-language support", "Chat with codebase", "Test generation", "PR summaries"],
    url: "https://github.com/features/copilot", isNew: false
  },
  {
    id: 12, name: "Cursor", emoji: "⌨️",
    category: "Code & Development", catColor: "#10B981",
    pricing: "freemium", price: "Free / $20/mo", plan: "Freemium",
    desc: "AI-first code editor built on VS Code. Chat with your entire codebase and get instant edits.",
    tags: ["IDE", "Code", "AI-first"],
    rating: 4.9, reviews: "310K",
    features: ["Codebase-aware chat", "Inline edits", "Agent mode", "Multi-file edits", "Custom rules"],
    url: "https://cursor.sh", isNew: true
  },
  {
    id: 13, name: "Replit AI", emoji: "🔄",
    category: "Code & Development", catColor: "#10B981",
    pricing: "freemium", price: "Free / $25/mo", plan: "Freemium",
    desc: "Cloud IDE with AI that can build, deploy, and host full applications from a single prompt.",
    tags: ["Cloud IDE", "Deploy", "Beginner"],
    rating: 4.5, reviews: "480K",
    features: ["Browser-based IDE", "One-click deploy", "AI code generation", "Multiplayer coding", "Templates"],
    url: "https://replit.com", isNew: false
  },
  {
    id: 14, name: "v0 by Vercel", emoji: "⚡",
    category: "Code & Development", catColor: "#10B981",
    pricing: "freemium", price: "Free / $20/mo", plan: "Freemium",
    desc: "Generate beautiful React UI components from a text description. Instantly deploy to Vercel.",
    tags: ["UI", "React", "Frontend"],
    rating: 4.7, reviews: "180K",
    features: ["React component generation", "shadcn/ui output", "Live preview", "Iterative editing", "Vercel deploy"],
    url: "https://v0.dev", isNew: true
  },
  {
    id: 15, name: "Tabnine", emoji: "🔮",
    category: "Code & Development", catColor: "#10B981",
    pricing: "freemium", price: "Free / $12/mo", plan: "Freemium",
    desc: "AI code completion tool that runs locally or in the cloud, supporting 30+ languages and IDEs.",
    tags: ["Code", "Privacy", "Multi-language"],
    rating: 4.4, reviews: "290K",
    features: ["Local AI mode", "30+ languages", "All major IDEs", "Team learning", "Privacy-first"],
    url: "https://tabnine.com", isNew: false
  },

  // ── WRITING & CONTENT ──────────────────────────────────────
  {
    id: 16, name: "Jasper AI", emoji: "✍️",
    category: "Writing & Content", catColor: "#F59E0B",
    pricing: "paid", price: "From $39/mo", plan: "Paid",
    desc: "AI writing platform for marketing teams. Creates blog posts, ads, emails and brand-consistent content at scale.",
    tags: ["Marketing", "Blog", "SEO"],
    rating: 4.6, reviews: "420K",
    features: ["50+ writing templates", "Brand voice memory", "SEO mode", "Team collaboration", "Multi-language"],
    url: "https://jasper.ai", isNew: false
  },
  {
    id: 17, name: "Copy.ai", emoji: "📝",
    category: "Writing & Content", catColor: "#F59E0B",
    pricing: "freemium", price: "Free / $36/mo", plan: "Freemium",
    desc: "AI copywriting tool for generating marketing copy, product descriptions, social posts, and more.",
    tags: ["Copywriting", "Marketing", "Social"],
    rating: 4.4, reviews: "280K",
    features: ["90+ templates", "Workflow automation", "Brand voice", "Multi-channel output", "API access"],
    url: "https://copy.ai", isNew: false
  },
  {
    id: 18, name: "Grammarly AI", emoji: "📖",
    category: "Writing & Content", catColor: "#F59E0B",
    pricing: "freemium", price: "Free / $12/mo", plan: "Freemium",
    desc: "AI writing assistant that checks grammar, tone, clarity, and now generates full drafts with GrammarlyGO.",
    tags: ["Grammar", "Editing", "Tone"],
    rating: 4.7, reviews: "890K",
    features: ["Grammar & spell check", "Tone detector", "GrammarlyGO generation", "Plagiarism detection", "Browser extension"],
    url: "https://grammarly.com", isNew: false
  },
  {
    id: 19, name: "Notion AI", emoji: "📓",
    category: "Writing & Content", catColor: "#F59E0B",
    pricing: "paid", price: "$10/mo add-on", plan: "Paid",
    desc: "AI built into Notion that helps you write, summarise, translate and brainstorm inside your documents.",
    tags: ["Notes", "Productivity", "Workspace"],
    rating: 4.6, reviews: "560K",
    features: ["Write & edit in Notion", "Summarise pages", "Action item extraction", "Translation", "AI database fills"],
    url: "https://notion.so/product/ai", isNew: false
  },
  {
    id: 20, name: "Quillbot", emoji: "🖊️",
    category: "Writing & Content", catColor: "#F59E0B",
    pricing: "freemium", price: "Free / $10/mo", plan: "Freemium",
    desc: "AI paraphrasing and summarisation tool popular among students for rewording and improving writing.",
    tags: ["Paraphrase", "Students", "Summarise"],
    rating: 4.5, reviews: "730K",
    features: ["7 paraphrase modes", "Summariser", "Grammar checker", "Citation generator", "Word Flipper"],
    url: "https://quillbot.com", isNew: false
  },

  // ── AUDIO & MUSIC ──────────────────────────────────────────
  {
    id: 21, name: "ElevenLabs", emoji: "🎙️",
    category: "Audio & Music", catColor: "#8B5CF6",
    pricing: "freemium", price: "Free / $5/mo", plan: "Freemium",
    desc: "Best-in-class AI voice cloning and text-to-speech. Create realistic voices in 29 languages.",
    tags: ["Voice", "TTS", "Cloning"],
    rating: 4.9, reviews: "380K",
    features: ["Voice cloning", "29 languages", "Emotion control", "Audiobook creation", "API access"],
    url: "https://elevenlabs.io", isNew: false
  },
  {
    id: 22, name: "Suno AI", emoji: "🎵",
    category: "Audio & Music", catColor: "#8B5CF6",
    pricing: "freemium", price: "Free / $8/mo", plan: "Freemium",
    desc: "Generate full songs with vocals, instruments, and lyrics from a simple text prompt.",
    tags: ["Music", "Songs", "Generation"],
    rating: 4.8, reviews: "290K",
    features: ["Full song generation", "Lyrics writing", "Genre control", "Extend songs", "Commercial licence"],
    url: "https://suno.ai", isNew: true
  },
  {
    id: 23, name: "Udio", emoji: "🎶",
    category: "Audio & Music", catColor: "#8B5CF6",
    pricing: "freemium", price: "Free / $10/mo", plan: "Freemium",
    desc: "AI music generation platform for creating original, studio-quality tracks from text descriptions.",
    tags: ["Music", "Studio", "Creative"],
    rating: 4.6, reviews: "150K",
    features: ["Studio quality audio", "Stem mixing", "Cover art generation", "Remixing", "Long-form tracks"],
    url: "https://udio.com", isNew: true
  },
  {
    id: 24, name: "Adobe Podcast AI", emoji: "🎚️",
    category: "Audio & Music", catColor: "#8B5CF6",
    pricing: "free", price: "Free (Beta)", plan: "Free",
    desc: "Adobe's AI-powered audio tools for recording, transcription, and automatic mic-quality enhancement.",
    tags: ["Podcast", "Audio Edit", "Transcription"],
    rating: 4.5, reviews: "210K",
    features: ["Mic-quality enhancement", "Auto transcription", "Studio-quality recording", "Filler word removal", "Speaker identification"],
    url: "https://podcast.adobe.com", isNew: false
  },
  {
    id: 25, name: "Murf AI", emoji: "🔊",
    category: "Audio & Music", catColor: "#8B5CF6",
    pricing: "freemium", price: "Free / $19/mo", plan: "Freemium",
    desc: "Professional AI voiceover studio with 120+ voices for videos, podcasts, and presentations.",
    tags: ["Voiceover", "Video", "120+ Voices"],
    rating: 4.6, reviews: "190K",
    features: ["120+ AI voices", "Pitch & speed control", "Video sync", "Team workspace", "API"],
    url: "https://murf.ai", isNew: false
  },

  // ── VIDEO GENERATION ───────────────────────────────────────
  {
    id: 26, name: "Sora", emoji: "🎬",
    category: "Video Generation", catColor: "#EF4444",
    pricing: "freemium", price: "Free / $20/mo (Plus)", plan: "Freemium",
    desc: "OpenAI's text-to-video model that generates cinematic, realistic videos up to 20 seconds.",
    tags: ["Video", "OpenAI", "Cinematic"],
    rating: 4.8, reviews: "560K",
    features: ["Text-to-video", "Image-to-video", "Up to 1080p", "20-second clips", "Storyboard mode"],
    url: "https://sora.com", isNew: true
  },
  {
    id: 27, name: "Runway Gen-3", emoji: "🎥",
    category: "Video Generation", catColor: "#EF4444",
    pricing: "freemium", price: "Free / $15/mo", plan: "Freemium",
    desc: "Professional AI video generation and editing platform used by filmmakers and content creators.",
    tags: ["Video", "Filmmaking", "Editing"],
    rating: 4.7, reviews: "310K",
    features: ["Gen-3 Alpha model", "Text and image-to-video", "Motion brush", "Lip sync", "Green screen AI"],
    url: "https://runwayml.com", isNew: false
  },
  {
    id: 28, name: "Pika Labs", emoji: "🎞️",
    category: "Video Generation", catColor: "#EF4444",
    pricing: "freemium", price: "Free / $8/mo", plan: "Freemium",
    desc: "Create and edit AI videos from text or images. Known for its ease of use and quick generation.",
    tags: ["Video", "Easy", "Fast"],
    rating: 4.5, reviews: "220K",
    features: ["Text-to-video", "Image animation", "Lip sync", "FX features", "720p / 1080p output"],
    url: "https://pika.art", isNew: false
  },
  {
    id: 29, name: "HeyGen", emoji: "🧑‍💼",
    category: "Video Generation", catColor: "#EF4444",
    pricing: "freemium", price: "Free / $24/mo", plan: "Freemium",
    desc: "Create AI avatar videos with realistic lip-sync for marketing, training, and personalised outreach.",
    tags: ["Avatar", "Marketing", "Lip-sync"],
    rating: 4.6, reviews: "280K",
    features: ["AI avatars", "Video translation", "Instant avatar creation", "CRM integration", "API"],
    url: "https://heygen.com", isNew: false
  },
  {
    id: 30, name: "Invideo AI", emoji: "📹",
    category: "Video Generation", catColor: "#EF4444",
    pricing: "freemium", price: "Free / $20/mo", plan: "Freemium",
    desc: "Turn a text prompt or script into a full video with AI-chosen footage, voiceover and subtitles.",
    tags: ["Video", "Script", "Templates"],
    rating: 4.4, reviews: "390K",
    features: ["Script-to-video", "Stock footage library", "AI voiceover", "Auto subtitles", "Social media export"],
    url: "https://invideo.io", isNew: false
  },

  // ── PRODUCTIVITY & AUTOMATION ──────────────────────────────
  {
    id: 31, name: "Zapier AI", emoji: "⚡",
    category: "Productivity & Automation", catColor: "#06B6D4",
    pricing: "freemium", price: "Free / $20/mo", plan: "Freemium",
    desc: "Automate workflows between 6,000+ apps with natural-language AI that builds automations for you.",
    tags: ["Automation", "Workflows", "No-code"],
    rating: 4.7, reviews: "620K",
    features: ["6000+ app integrations", "Natural language Zaps", "AI Chatbot builder", "Tables & Interfaces", "Multi-step automation"],
    url: "https://zapier.com", isNew: false
  },
  {
    id: 32, name: "Make (Integromat)", emoji: "🔗",
    category: "Productivity & Automation", catColor: "#06B6D4",
    pricing: "freemium", price: "Free / $9/mo", plan: "Freemium",
    desc: "Visual automation platform with AI tools for building complex, multi-step workflows without code.",
    tags: ["Automation", "Visual", "Workflows"],
    rating: 4.6, reviews: "340K",
    features: ["Visual workflow builder", "AI assistant", "1000+ integrations", "Data transformation", "Error handling"],
    url: "https://make.com", isNew: false
  },
  {
    id: 33, name: "Otter.ai", emoji: "🦦",
    category: "Productivity & Automation", catColor: "#06B6D4",
    pricing: "freemium", price: "Free / $10/mo", plan: "Freemium",
    desc: "AI meeting assistant that transcribes, summarises, and extracts action items from meetings automatically.",
    tags: ["Meetings", "Transcription", "Notes"],
    rating: 4.6, reviews: "410K",
    features: ["Real-time transcription", "Speaker identification", "Action item extraction", "Zoom/Teams/Meet sync", "AI summary"],
    url: "https://otter.ai", isNew: false
  },
  {
    id: 34, name: "Reclaim AI", emoji: "📅",
    category: "Productivity & Automation", catColor: "#06B6D4",
    pricing: "freemium", price: "Free / $8/mo", plan: "Freemium",
    desc: "AI calendar assistant that automatically schedules tasks, habits, and meetings to protect focus time.",
    tags: ["Calendar", "Schedule", "Habits"],
    rating: 4.5, reviews: "120K",
    features: ["Smart scheduling", "Habit tracking", "Buffer time", "Team scheduling", "Google Calendar sync"],
    url: "https://reclaim.ai", isNew: false
  },
  {
    id: 35, name: "Taskade AI", emoji: "✅",
    category: "Productivity & Automation", catColor: "#06B6D4",
    pricing: "freemium", price: "Free / $8/mo", plan: "Freemium",
    desc: "All-in-one AI workspace for tasks, notes, mind maps, and team collaboration with AI agents.",
    tags: ["Tasks", "Notes", "AI Agents"],
    rating: 4.4, reviews: "180K",
    features: ["AI project generation", "Mind maps", "AI agents", "Real-time collaboration", "700+ templates"],
    url: "https://taskade.com", isNew: false
  },

  // ── RESEARCH & KNOWLEDGE ───────────────────────────────────
  {
    id: 36, name: "Elicit", emoji: "🔬",
    category: "Research & Knowledge", catColor: "#14B8A6",
    pricing: "freemium", price: "Free / $10/mo", plan: "Freemium",
    desc: "AI research assistant that searches academic papers, summarises findings, and helps synthesise literature.",
    tags: ["Academic", "Papers", "Literature"],
    rating: 4.7, reviews: "190K",
    features: ["Academic paper search", "Auto-summarisation", "Data extraction", "Literature synthesis", "Citation export"],
    url: "https://elicit.com", isNew: false
  },
  {
    id: 37, name: "Consensus", emoji: "📊",
    category: "Research & Knowledge", catColor: "#14B8A6",
    pricing: "freemium", price: "Free / $9/mo", plan: "Freemium",
    desc: "AI search engine that searches 200M scientific papers and gives evidence-based answers.",
    tags: ["Science", "Evidence", "Search"],
    rating: 4.6, reviews: "140K",
    features: ["200M paper index", "Consensus meter", "GPT-4 summaries", "Citation links", "Study snapshot"],
    url: "https://consensus.app", isNew: false
  },
  {
    id: 38, name: "NotebookLM", emoji: "📔",
    category: "Research & Knowledge", catColor: "#14B8A6",
    pricing: "free", price: "Free", plan: "Free",
    desc: "Google's AI research notebook that lets you upload documents and have conversations with them.",
    tags: ["Google", "Documents", "Free"],
    rating: 4.8, reviews: "380K",
    features: ["Upload PDFs & docs", "Audio overview podcast", "Cited answers", "Mind map generation", "Shared notebooks"],
    url: "https://notebooklm.google.com", isNew: true
  },
  {
    id: 39, name: "Semantic Scholar", emoji: "🎓",
    category: "Research & Knowledge", catColor: "#14B8A6",
    pricing: "free", price: "Free", plan: "Free",
    desc: "Free AI-powered academic search from the Allen Institute for AI, covering 200M+ papers.",
    tags: ["Academic", "Free", "Search"],
    rating: 4.5, reviews: "260K",
    features: ["200M+ papers", "TL;DR summaries", "Citation graphs", "Open access links", "API access"],
    url: "https://semanticscholar.org", isNew: false
  },
  {
    id: 40, name: "SciSpace", emoji: "🧬",
    category: "Research & Knowledge", catColor: "#14B8A6",
    pricing: "freemium", price: "Free / $12/mo", plan: "Freemium",
    desc: "AI research tool that explains complex academic papers in simple language with follow-up Q&A.",
    tags: ["Papers", "Simplify", "Q&A"],
    rating: 4.5, reviews: "160K",
    features: ["Paper simplification", "Highlight & ask AI", "Literature review", "Co-pilot mode", "200M paper search"],
    url: "https://scispace.com", isNew: false
  },

  // ── DESIGN & CREATIVITY ────────────────────────────────────
  {
    id: 41, name: "Canva AI", emoji: "🎭",
    category: "Design & Creativity", catColor: "#D946EF",
    pricing: "freemium", price: "Free / $13/mo", plan: "Freemium",
    desc: "Canva's suite of AI tools for generating images, removing backgrounds, writing copy, and creating presentations.",
    tags: ["Design", "Presentations", "Easy"],
    rating: 4.7, reviews: "1.3M",
    features: ["Magic Design", "AI image generation", "Background removal", "Magic Write", "Brand Kit"],
    url: "https://canva.com", isNew: false
  },
  {
    id: 42, name: "Figma AI", emoji: "🖌️",
    category: "Design & Creativity", catColor: "#D946EF",
    pricing: "freemium", price: "Free / $15/mo", plan: "Freemium",
    desc: "AI features inside Figma for auto-generating UI designs, renaming layers, and writing microcopy.",
    tags: ["UI/UX", "Design", "Collaboration"],
    rating: 4.7, reviews: "540K",
    features: ["AI component generation", "Rename layers", "Design suggestions", "Prototype AI", "Dev Mode"],
    url: "https://figma.com", isNew: false
  },
  {
    id: 43, name: "Looka", emoji: "🏷️",
    category: "Design & Creativity", catColor: "#D946EF",
    pricing: "paid", price: "From $20 one-time", plan: "Paid",
    desc: "AI logo maker that generates professional logos and complete brand kits from your preferences.",
    tags: ["Logo", "Branding", "One-time"],
    rating: 4.4, reviews: "310K",
    features: ["Logo generation", "Brand kit", "Business card design", "Social media kit", "Unlimited revisions"],
    url: "https://looka.com", isNew: false
  },
  {
    id: 44, name: "Krea AI", emoji: "🌈",
    category: "Design & Creativity", catColor: "#D946EF",
    pricing: "freemium", price: "Free / $15/mo", plan: "Freemium",
    desc: "Real-time AI image generation canvas. Draw rough sketches and AI renders them live.",
    tags: ["Real-time", "Creative", "Canvas"],
    rating: 4.6, reviews: "95K",
    features: ["Real-time rendering", "Image enhancement", "Style transfer", "AI patterns", "Video generation"],
    url: "https://krea.ai", isNew: true
  },
  {
    id: 45, name: "Leonardo AI", emoji: "🖍️",
    category: "Design & Creativity", catColor: "#D946EF",
    pricing: "freemium", price: "Free / $10/mo", plan: "Freemium",
    desc: "AI image generation platform with fine-tuned models for game assets, characters, and product design.",
    tags: ["Game Art", "Characters", "Fine-tune"],
    rating: 4.7, reviews: "430K",
    features: ["Fine-tuned models", "AI canvas", "Motion generation", "3D texture generation", "API access"],
    url: "https://leonardo.ai", isNew: false
  },

  // ── BUSINESS & ANALYTICS ───────────────────────────────────
  {
    id: 46, name: "Julius AI", emoji: "📈",
    category: "Business & Analytics", catColor: "#F97316",
    pricing: "freemium", price: "Free / $19/mo", plan: "Freemium",
    desc: "AI data analyst that lets you upload CSVs and spreadsheets and ask questions in plain English.",
    tags: ["Data", "CSV", "Analytics"],
    rating: 4.6, reviews: "85K",
    features: ["CSV/Excel upload", "Natural language queries", "Chart generation", "Python execution", "PDF export"],
    url: "https://julius.ai", isNew: true
  },
  {
    id: 47, name: "Tome AI", emoji: "🗂️",
    category: "Business & Analytics", catColor: "#F97316",
    pricing: "freemium", price: "Free / $16/mo", plan: "Freemium",
    desc: "AI-powered presentation and narrative tool that generates entire decks from a simple prompt.",
    tags: ["Presentations", "Decks", "Narrative"],
    rating: 4.4, reviews: "210K",
    features: ["One-prompt deck generation", "Web publishing", "Analytics", "AI-written content", "Custom themes"],
    url: "https://tome.app", isNew: false
  },
  {
    id: 48, name: "Beautiful.ai", emoji: "💎",
    category: "Business & Analytics", catColor: "#F97316",
    pricing: "paid", price: "From $12/mo", plan: "Paid",
    desc: "AI presentation software with smart templates that auto-adjust layouts as you add content.",
    tags: ["Presentations", "Smart", "Templates"],
    rating: 4.5, reviews: "180K",
    features: ["Smart slide templates", "Brand theme AI", "Presenter notes AI", "Real-time collaboration", "Analytics"],
    url: "https://beautiful.ai", isNew: false
  },
  {
    id: 49, name: "Bardeen AI", emoji: "🤖",
    category: "Business & Analytics", catColor: "#F97316",
    pricing: "freemium", price: "Free / $10/mo", plan: "Freemium",
    desc: "AI automation browser extension that scrapes data, automates tasks and connects your web apps.",
    tags: ["Browser", "Scraping", "Automation"],
    rating: 4.5, reviews: "130K",
    features: ["Browser automation", "Data scraping", "App integrations", "No-code builder", "AI Magic Box"],
    url: "https://bardeen.ai", isNew: false
  },
  {
    id: 50, name: "Gamma", emoji: "🌟",
    category: "Business & Analytics", catColor: "#F97316",
    pricing: "freemium", price: "Free / $10/mo", plan: "Freemium",
    desc: "AI-generated presentations, docs, and websites with beautiful formatting and one-click publishing.",
    tags: ["Presentations", "Docs", "Publish"],
    rating: 4.6, reviews: "290K",
    features: ["AI presentation generation", "Web publish", "Analytics", "Custom domain", "Embed anything"],
    url: "https://gamma.app", isNew: true
  },

];

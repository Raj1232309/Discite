export const courses = [
  {
    id: 0,
    title: "Mastering Claude — Projects and Skills",
    series: "AI Mastery Series",
    category: "free",
    price: 199,
    difficulty: "Beginner",
    icon: "psychology",
    hours: "2 - 3",
    description: "Unlock the full potential of Claude's free tier. Learn to use Projects, custom instructions, and advanced skills to build real-world solutions without spending a penny on API costs.",
    longDesc: [
      "This comprehensive course takes you from Claude beginner to free-tier master. You'll learn how to leverage every feature Anthropic offers in their free plan, from creating structured Projects to using Claude's advanced reasoning capabilities.",
      "Through hands-on exercises, you'll build practical projects including a research assistant, a code reviewer, and a content creation pipeline — all using Claude's free tier.",
      "By the end of this course, you'll have a portfolio of Claude-powered projects and the expertise to maximize AI productivity without any subscription costs."
    ],
    syllabus: [
      { module: "Getting Started with Claude", lessons: ["Creating your Claude account", "Understanding Claude's interface", "Free tier limits and optimization", "Your first conversation"] },
      { module: "Claude Projects Deep Dive", lessons: ["Creating and organizing Projects", "Custom instructions that work", "Knowledge base management", "Project templates for productivity"] },
      { module: "Advanced Free Tier Skills", lessons: ["Long-context document analysis", "Code generation and review", "Creative writing and editing", "Data analysis techniques"] }
    ],
    learnings: ["Master Claude's free tier features and limitations", "Build 5+ real-world projects using Claude", "Create effective custom instructions", "Optimize prompts specifically for Claude's architecture", "Integrate Claude with other free AI tools"],
    assignments: ["Build a research assistant that summarizes academic papers", "Create a code review pipeline for a sample codebase", "Design a content creation workflow for social media"],
    hackathons: ["Claude Projects Challenge", "Free Tier Innovation Hackathon"]
  },
  {
    id: 1,
    title: "Mastering Gemini — Free Tools & Use Cases",
    series: "AI Mastery Series",
    category: "free",
    price: 199,
    difficulty: "Beginner",
    icon: "auto_awesome",
    hours: "2 - 3",
    description: "Master Google's Gemini across all its free interfaces — from Gemini chat to Google Workspace integrations, Notebook LM, and AI Studio.",
    longDesc: [
      "Google's Gemini ecosystem is vast and mostly free. This course teaches you to navigate every free tool Google offers, from the Gemini chatbot to AI Studio, NotebookLM, and Workspace integrations.",
      "You'll learn multimodal capabilities — processing text, images, video, and audio — all within free tier limits. Discover how to use Gemini for research, coding, creative work, and professional productivity.",
      "Graduate with practical experience across the entire Google AI ecosystem and the ability to choose the right Gemini tool for any task."
    ],
    syllabus: [
      { module: "Gemini Ecosystem Overview", lessons: ["Gemini vs ChatGPT vs Claude", "Free tier capabilities", "Gemini chat interface mastery", "Mobile app features"] },
      { module: "Google Workspace + AI", lessons: ["Gemini in Gmail", "Gemini in Google Docs", "Gemini in Sheets", "Gemini in Slides"] },
      { module: "NotebookLM Deep Dive", lessons: ["Setting up research notebooks", "Source management", "Audio overviews and podcasts", "Collaborative research"] }
    ],
    learnings: ["Navigate the full Gemini free tool ecosystem", "Use multimodal AI for text, image, and audio tasks", "Master NotebookLM for research", "Integrate Gemini into Google Workspace", "Build custom chatbots with AI Studio"],
    assignments: ["Create a research notebook on a topic of your choice using NotebookLM", "Build a presentation using only AI tools in Google Workspace", "Design a multimodal content workflow"],
    hackathons: ["Google AI Tools Challenge", "Research Automation Sprint"]
  },
  {
    id: 2,
    title: "Mastering ChatGPT — AI Deep Dive",
    series: "AI Mastery Series",
    category: "free",
    price: 0,
    originalPrice: 199,
    difficulty: "Beginner",
    icon: "chat",
    hours: "1.5",
    description: "Maximize ChatGPT's free tier with advanced prompting, GPTs exploration, and real-world use case mastery.",
    longDesc: [
      "ChatGPT's free tier is more powerful than most people realize. This course reveals every hidden feature and optimization technique available without a subscription.",
      "Learn advanced prompting strategies specifically designed for GPT-4o mini, explore the GPT Store for free tools, and build complete workflows using ChatGPT's free capabilities.",
      "By the end, you'll be using ChatGPT more effectively than most paid users, with a toolkit of prompts and workflows for any professional scenario."
    ],
    syllabus: [
      { module: "ChatGPT Free Tier Essentials", lessons: ["Account setup and optimization", "Understanding model differences", "Free vs paid features", "Daily limit strategies"] },
      { module: "Advanced Prompting", lessons: ["System prompt techniques", "Chain-of-thought prompting", "Few-shot learning patterns", "Output formatting mastery"] },
      { module: "GPT Store Exploration", lessons: ["Finding useful free GPTs", "Evaluating GPT quality", "Top GPTs for productivity", "Custom GPT interactions"] }
    ],
    learnings: ["Maximize ChatGPT free tier effectively", "Master advanced prompting for GPT models", "Navigate and use the GPT Store", "Build professional workflows", "Create reusable prompt templates"],
    assignments: ["Build a prompt library for your profession", "Create a multi-step documentation workflow", "Design and test a study plan using ChatGPT"],
    hackathons: ["ChatGPT Power User Challenge", "AI Productivity Sprint"]
  },
  {
    id: 3,
    title: "AI for Research & Data Analysis",
    series: "Productivity & Work Series",
    category: "productivity",
    price: 299,
    difficulty: "Intermediate",
    icon: "analytics",
    hours: "2 - 3",
    description: "Transform your research workflow with AI. Learn to analyze data, summarize papers, generate insights, and create reports using AI tools.",
    longDesc: [
      "Research and data analysis are being revolutionized by AI. This course teaches you to leverage AI tools to 10x your research productivity — from literature review to data visualization.",
      "You'll master tools like Notebook LM, Elicit, and AI-powered spreadsheets to gather, analyze, and synthesize information faster than ever before.",
      "Whether you're an academic researcher, business analyst, or curious learner, you'll build a complete AI-enhanced research pipeline by the end of this course."
    ],
    syllabus: [
      { module: "AI Research Fundamentals", lessons: ["AI tools landscape for research", "Setting up your research stack", "Literature review with AI", "Source verification methods"] },
      { module: "Data Collection & Processing", lessons: ["AI-powered web research", "Document parsing and extraction", "Data cleaning with AI", "Structured data generation"] },
      { module: "Analysis & Insights", lessons: ["Pattern recognition with AI", "Statistical analysis assistance", "Qualitative data analysis", "Trend identification"] }
    ],
    learnings: ["Build complete AI-powered research pipelines", "Analyze both quantitative and qualitative data with AI", "Generate publication-ready reports", "Master AI-assisted literature reviews", "Create compelling data visualizations"],
    assignments: ["Conduct an AI-assisted literature review on a given topic", "Analyze a dataset and generate an insights report", "Create a competitive analysis using AI research tools"],
    hackathons: ["Research Automation Challenge", "Data Insights Sprint"]
  },
  {
    id: 4,
    title: "Creating Professional PPTs Using AI",
    series: "Productivity & Work Series",
    category: "productivity",
    price: 299,
    difficulty: "Beginner",
    icon: "slideshow",
    hours: "2 - 3",
    description: "Create stunning, professional presentations in minutes using AI. From boardroom decks to pitch presentations, master AI-powered slide creation.",
    longDesc: [
      "Stop spending hours on PowerPoint. This course teaches you to create professional-grade presentations using AI tools — from content generation to design and delivery.",
      "Learn to use AI for every stage: brainstorming structure, writing compelling copy, generating visuals, designing layouts, and even preparing speaker notes.",
      "By the end, you'll be producing presentations that look like they were made by a professional design agency, in a fraction of the time."
    ],
    syllabus: [
      { module: "AI Presentation Fundamentals", lessons: ["AI tools for presentations", "Presentation structure with AI", "Audience analysis techniques", "Content strategy"] },
      { module: "Content Generation", lessons: ["Slide content with ChatGPT/Claude", "Data storytelling techniques", "Executive summary slides", "Call-to-action frameworks"] },
      { module: "Visual Design with AI", lessons: ["AI image generation for slides", "Color palette selection", "Typography and layout", "Icon and graphic creation"] }
    ],
    learnings: ["Create professional presentations in under 30 minutes", "Master AI-powered content and design generation", "Build reusable presentation templates", "Present data compellingly with AI visualization", "Adapt presentations for different audiences"],
    assignments: ["Create a startup pitch deck using only AI tools", "Design a quarterly review presentation for a mock company", "Build a training module presentation with interactive elements"],
    hackathons: ["Pitch Deck Challenge", "AI Design Sprint"]
  },
  {
    id: 5,
    title: "AI for Writing, Summarization & Reports",
    series: "Productivity & Work Series",
    category: "productivity",
    price: 299,
    difficulty: "Beginner",
    icon: "edit_note",
    hours: "2 - 3",
    description: "Master AI-assisted writing for professional documents, blog posts, reports, and communication. Write better, faster, with AI as your co-pilot.",
    longDesc: [
      "Writing is the most universal professional skill, and AI is transforming how we do it. This course teaches you to use AI as an intelligent writing partner — not a replacement, but an amplifier.",
      "From crafting compelling emails to writing detailed reports, summarizing long documents to creating engaging content, you'll master every writing use case with AI assistance.",
      "Learn the ethics and best practices of AI-assisted writing, including how to maintain your voice while leveraging AI's speed and consistency."
    ],
    syllabus: [
      { module: "AI Writing Foundations", lessons: ["AI writing tools overview", "Prompt engineering for writing", "Maintaining your voice with AI", "Ethics of AI-assisted writing"] },
      { module: "Professional Communication", lessons: ["Email drafting and responses", "Business proposals", "Meeting summaries and minutes", "Stakeholder updates"] },
      { module: "Document Summarization", lessons: ["Long document summarization", "Key insights extraction", "Multi-document synthesis", "Executive brief generation"] }
    ],
    learnings: ["Write professional documents 5x faster with AI", "Summarize any document effectively", "Create compelling content across formats", "Maintain authentic voice with AI assistance", "Build reusable writing templates"],
    assignments: ["Write a 2000-word blog post using AI-assisted workflow", "Summarize a 50-page report into an executive brief", "Create a week's worth of social media content using AI"],
    hackathons: ["AI Writing Challenge", "Content Creation Marathon"]
  },
  {
    id: 6,
    title: "Build Websites Using AI — No Code",
    series: "Builder Series",
    category: "builder",
    price: 499,
    difficulty: "Intermediate",
    icon: "code",
    hours: "2 - 3",
    description: "Design and deploy professional websites without writing a single line of code. Use AI to generate, customize, and publish stunning web experiences.",
    longDesc: [
      "The no-code revolution meets AI. This course teaches you to build professional, responsive websites from scratch using AI-powered tools — no coding experience required.",
      "You'll learn to use AI for every stage of web development: from wireframing and design to content creation, SEO optimization, and deployment.",
      "By the end, you'll have deployed multiple live websites and built the skills to take on freelance web design projects or build sites for your own business."
    ],
    syllabus: [
      { module: "No-Code Web Foundations", lessons: ["Modern web design principles", "AI website builder overview", "Choosing the right platform", "Setting up your workspace"] },
      { module: "Design with AI", lessons: ["AI-generated wireframes", "Color scheme and typography selection", "Responsive design principles", "Component library building"] },
      { module: "Content & SEO", lessons: ["AI-generated web copy", "Image creation and optimization", "SEO fundamentals with AI", "Meta tags and structured data"] }
    ],
    learnings: ["Build professional websites without code", "Use AI for web design and content creation", "Deploy websites to custom domains", "Optimize for SEO and performance", "Start freelancing in web design"],
    assignments: ["Build and deploy a personal portfolio website", "Create a landing page for a mock SaaS product", "Design a multi-page business website with blog"],
    hackathons: ["No-Code Web Builder Challenge", "Landing Page Sprint"]
  },
  {
    id: 9,
    title: "How AI Actually Works — A Beginner's Guide",
    series: "Advanced Series",
    category: "advanced",
    price: 0,
    originalPrice: 399,
    difficulty: "Beginner",
    icon: "memory",
    hours: "2.5",
    description: "Understand the fundamentals of how AI, machine learning, and large language models actually work — explained simply for non-technical learners.",
    longDesc: [
      "You use AI every day, but do you understand how it works? This course demystifies artificial intelligence — from neural networks to transformers — using simple analogies and visual explanations.",
      "No math or coding required. You'll understand concepts like training data, model weights, tokens, attention mechanisms, and hallucinations at an intuitive level.",
      "By the end, you'll be able to make informed decisions about AI tools, understand their limitations, and explain AI concepts to anyone — a crucial skill in today's world."
    ],
    syllabus: [
      { module: "What is AI, Really?", lessons: ["AI vs machine learning vs deep learning", "Brief history of AI", "Types of AI systems", "AI in everyday life"] },
      { module: "How Machines Learn", lessons: ["Training data and datasets", "Pattern recognition explained", "Supervised vs unsupervised learning", "The concept of model training"] },
      { module: "Neural Networks Simplified", lessons: ["Neurons and layers analogy", "How information flows", "Weights and biases explained", "Why 'deep' learning matters"] }
    ],
    learnings: ["Understand how neural networks and LLMs work", "Explain AI concepts in simple terms", "Evaluate AI tools critically", "Identify AI limitations and biases", "Make informed decisions about AI adoption"],
    assignments: ["Write an explanation of how LLMs work for a non-technical audience", "Evaluate 3 AI tools and document their strengths and limitations", "Create a presentation on AI ethics for your workplace"],
    hackathons: ["AI Literacy Challenge", "Explain AI Simply Competition"]
  },
  {
    id: 10,
    title: "Running & Building AI Agents",
    series: "Advanced Series",
    category: "advanced",
    price: 599,
    difficulty: "Advanced",
    icon: "smart_toy",
    hours: "4 - 5",
    description: "Build autonomous AI agents that can browse the web, execute code, manage files, and complete complex multi-step tasks independently.",
    longDesc: [
      "AI agents are the next frontier — autonomous systems that can plan, execute, and iterate on complex tasks. This course teaches you to build and deploy your own agents.",
      "From simple single-purpose agents to complex multi-agent systems, you'll learn frameworks like LangChain, CrewAI, and AutoGPT to build agents that actually work.",
      "By the end, you'll have built agents that can conduct research, write code, manage workflows, and collaborate with other agents to solve real business problems."
    ],
    syllabus: [
      { module: "AI Agent Fundamentals", lessons: ["What are AI agents?", "Agent architectures overview", "Tools and function calling", "Planning and reasoning"] },
      { module: "Building Your First Agent", lessons: ["Setting up the environment", "Simple task agent", "Adding tool capabilities", "Error handling and retries"] },
      { module: "Advanced Agent Patterns", lessons: ["Multi-step planning agents", "Web browsing agents", "Code execution agents", "File management agents"] }
    ],
    learnings: ["Build autonomous AI agents from scratch", "Master agent frameworks (LangChain, CrewAI)", "Implement multi-agent collaboration", "Deploy production-ready agent systems", "Design safe and reliable agent architectures"],
    assignments: ["Build a web research agent that compiles reports", "Create a multi-agent content creation pipeline", "Design a customer support agent with escalation logic"],
    hackathons: ["Agent Builder Hackathon", "Multi-Agent Systems Challenge"]
  },
  {
    id: 11,
    title: "AI for Stock Market Analysis",
    series: "Advanced Series",
    category: "advanced",
    price: 599,
    difficulty: "Advanced",
    icon: "trending_up",
    hours: "2 - 3",
    description: "Use AI to analyze stock markets, build trading signals, sentiment analysis, and create data-driven investment research workflows.",
    longDesc: [
      "The stock market generates massive amounts of data — perfect for AI analysis. This course teaches you to use AI tools for market research, sentiment analysis, and investment decision support.",
      "Learn to analyze financial statements with AI, track market sentiment from news and social media, build basic trading signal models, and create comprehensive research reports.",
      "Disclaimer: This course is for educational purposes. You'll learn analytical frameworks, not financial advice. Always consult qualified financial advisors for investment decisions."
    ],
    syllabus: [
      { module: "AI in Financial Markets", lessons: ["Overview of AI in finance", "Data sources for market analysis", "Setting up your analysis toolkit", "Understanding market data types"] },
      { module: "Financial Statement Analysis", lessons: ["Reading balance sheets with AI", "Income statement analysis", "Cash flow interpretation", "Ratio analysis automation"] },
      { module: "Sentiment Analysis", lessons: ["News sentiment tracking", "Social media sentiment", "Earnings call analysis", "Market mood indicators"] }
    ],
    learnings: ["Analyze financial data using AI tools", "Build sentiment analysis pipelines for markets", "Create automated research reports", "Understand AI-powered technical analysis", "Build data-driven investment research workflows"],
    assignments: ["Analyze a company's financials and generate an AI-powered report", "Build a news sentiment tracker for a market sector", "Create a weekly market analysis report using AI"],
    hackathons: ["FinTech AI Challenge", "Market Analysis Sprint"]
  },
  {
    id: 12,
    title: "AI for Social Media & Content Creation",
    series: "Advanced Series",
    category: "advanced",
    price: 599,
    difficulty: "Intermediate",
    icon: "share",
    hours: "2 - 3",
    description: "Master AI-powered content creation for social media. Generate viral content, automate scheduling, analyze performance, and grow your audience.",
    longDesc: [
      "Social media success requires consistent, high-quality content — and AI makes it achievable at scale. This course teaches you to build a complete AI-powered content engine.",
      "From generating content ideas to creating posts, designing visuals, writing engaging captions, and analyzing performance, you'll automate your entire social media workflow.",
      "Whether you're a creator, marketer, or business owner, you'll learn to produce a month's worth of content in a single day using AI tools."
    ],
    syllabus: [
      { module: "AI Content Strategy", lessons: ["Content pillars with AI", "Audience analysis tools", "Platform-specific strategies", "Content calendar automation"] },
      { module: "Content Generation", lessons: ["AI copywriting for social media", "Video script generation", "Thread and carousel creation", "Hook and CTA frameworks"] },
      { module: "Visual Content Creation", lessons: ["AI image generation for social", "Thumbnail design", "Brand consistency with AI", "Video editing with AI tools"] }
    ],
    learnings: ["Build a complete AI-powered content engine", "Generate a month's content in a day", "Create platform-specific content strategies", "Analyze and optimize content performance", "Grow social media audiences systematically"],
    assignments: ["Create a 30-day content calendar with AI-generated posts", "Build a visual content library using AI image generation", "Analyze a brand's social media and create an improvement plan"],
    hackathons: ["Content Creator Challenge", "Social Media AI Sprint"]
  },
  {
    id: 13,
    title: "Prompt Engineering Masterclass",
    series: "Advanced Series",
    category: "advanced",
    price: 599,
    difficulty: "Advanced",
    icon: "neurology",
    hours: "2 - 3",
    description: "The definitive course on prompt engineering. Master zero-shot, few-shot, chain-of-thought, and advanced prompting techniques for all major LLMs.",
    longDesc: [
      "Prompt engineering is the most critical skill in the AI era. This masterclass takes you from basic prompting to advanced techniques used by AI researchers and top practitioners.",
      "You'll master frameworks that work across all major LLMs — ChatGPT, Claude, Gemini, and open-source models. Learn zero-shot reasoning, few-shot learning, chain-of-thought prompting, tree-of-thought, and recursive prompting.",
      "By the end, you'll be able to extract maximum performance from any language model and solve complex problems that most AI users don't even know are possible."
    ],
    syllabus: [
      { module: "Prompt Engineering Foundations", lessons: ["How LLMs process prompts", "Tokenization and context windows", "Basic prompt anatomy", "Role and system prompts"] },
      { module: "Core Techniques", lessons: ["Zero-shot prompting mastery", "Few-shot learning patterns", "Output format control", "Temperature and parameter tuning"] },
      { module: "Chain-of-Thought Reasoning", lessons: ["Step-by-step decomposition", "Zero-shot CoT triggers", "Multi-step logical reasoning", "Self-consistency methods"] }
    ],
    learnings: ["Master every major prompting technique", "Optimize prompts for any LLM", "Build production-grade prompt systems", "Handle complex reasoning tasks", "Create reusable prompt frameworks"],
    assignments: ["Build a comprehensive prompt library for a business use case", "Design a multi-step prompt chain that solves a complex analysis task", "Create and benchmark prompts across 3 different LLMs"],
    hackathons: ["Prompt Engineering Olympics", "LLM Challenge Sprint"]
  }
];

export function getCourseById(id) {
  return courses.find(c => c.id === parseInt(id));
}

export function getCoursesByCategory(category) {
  if (category === 'all') return courses;
  return courses.filter(c => c.category === category);
}

export function getCourseGradient(category) {
  const gradients = {
    free: 'from-blue-500/30 to-blue-700/20',
    productivity: 'from-indigo-500/40 to-blue-600/20',
    builder: 'from-amber-500/20 to-yellow-600/20',
    advanced: 'from-blue-600/30 to-amber-500/15'
  };
  return gradients[category] || gradients.free;
}

export function getDifficultyColor(diff) {
  if (diff === 'Beginner') return 'bg-green-500/10 text-green-400';
  if (diff === 'Intermediate') return 'bg-yellow-500/10 text-yellow-400';
  return 'bg-red-500/10 text-red-400';
}

export function getCourseImage(course) {
  const customImages = {
    "Mastering Claude — Projects and Skills": "Mastering Claude — Projects and Skills.png",
    "Mastering Gemini — Free Tools & Use Cases": "Mastering Gemini — Free Tools & Use Cases.jpg",
    "Mastering ChatGPT — AI Deep Dive": "Mastering ChatGPT — AI Deep Dive.png",
    "AI for Research & Data Analysis": "AI for Research & Data Analysis.png",
    "Creating Professional PPTs Using AI": "Creating Professional PPTs Using AI.png",
    "AI for Writing, Summarization & Reports": "AI for Writing, Summarization & Reports.jpg",
    "Build Websites Using AI — No Code": "Build Websites Using AI — No Code.png",
    "How AI Actually Works — A Beginner's Guide": "How AI Actually Works — A Beginner's Guide.jpg",
    "Running & Building AI Agents": "Running & Building AI Agents.png",
    "AI for Stock Market Analysis": "AI for Stock Market Analysis.png",
    "AI for Social Media & Content Creation": "AI for Social Media & Content Creation.png",
    "Prompt Engineering Masterclass": "Prompt Engineering.jpg"
  };

  if (customImages[course.title]) {
    // Next.js handles spaces fine but it's safe to strictly path it
    return `/images/courses/${customImages[course.title]}`;
  }

  const images = {
    free: '/images/courses/series_free.png',
    productivity: '/images/courses/series_productivity.png',
    builder: '/images/courses/series_builder.png',
    advanced: '/images/courses/series_advanced.png'
  };
  return images[course.category] || images.free;
}

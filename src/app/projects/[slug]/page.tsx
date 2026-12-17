import { ArrowLeft, Github, ExternalLink, ShieldCheck, Building2, TrendingUp, CheckCircle2, MessageSquare } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

// Mock database for case studies
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const projectData: Record<string, any> = {
    "apg-asr": {
        title: "APG-ASR — Gated CNN–Transformer Detector with Agentic Inference",
        description: "Selective Object Localization Refinement through CNN–Transformer Gating. Accepted for presentation at ICIPCN 2027 (Paper ID ICIPCN-589).",
        tech: ["Python", "PyTorch", "YOLOv8", "Transformers", "COCO 2017"],
        github: "https://github.com/Harishlal-me/APG-ASR",
        demo: "",
        color: "text-neon-cyan",
        bg: "bg-neon-cyan/10",
        icon: ShieldCheck,
        problem: "Naive CNN–Transformer fusion can destabilize detection training and refinement of every region increases computational cost.",
        solution: "Bounded feature fusion preserves the CNN signal, while a selective propose–filter–recheck inference layer revisits only uncertain regions.",
        architecture: "A YOLOv8 CNN detector with gated transformer feature fusion, implemented in PyTorch. The gate caps transformer influence at about 3.5% of feature magnitude, and selective inference reprocesses about 5% of spatial regions.",
        features: ["Bounded CNN–Transformer fusion", "Selective agentic localization refinement", "COCO 2017 validation (5,000 images)", "Paper accepted for presentation at ICIPCN 2027"],
        challenges: "Addressing gradient collapse in a naive hybrid detector and refining localization while limiting reprocessing cost.",
        results: "Restored stable training from 0.31 to 0.33 mAP@50 on the 5,000-image COCO 2017 validation set. Selective refinement improved precision from 0.45 to 0.60, with latency under 100 ms per image in the reported experiment."
    },
    "speakscense": {
        title: "SpeakSense AI — Language Coach",
        description: "An advanced AI-powered language coaching application designed to provide dynamic and contextual language learning experiences through real-time grammar, fluency, and pronunciation feedback.",
        tech: ["React", "FastAPI", "Python", "SQLite", "Groq API"],
        github: "https://github.com/Harishlal-me/speaskscenseAI",
        demo: "",
        color: "text-neon-pink",
        bg: "bg-neon-pink/10",
        icon: MessageSquare,
        problem: "Traditional language learning apps often lack organic, context-aware conversations and fail to provide granular, sentence-level feedback on nuances like pronunciation and native phrasing.",
        solution: "A dynamic coaching platform that engages users in realistic scenarios (like job interviews or casual chats) and scores them in real time. It uses advanced LLMs to generate 'Good', 'Better', and 'Best' iterations of their input.",
        architecture: "React frontend handles interactive audio/text coaching UI, connecting to a Python FastAPI backend. The API layer structures strict prompt templates sent to the Groq API, while a local SQLite database tracks user performance history.",
        features: ["Dynamic Scenario Coaching", "Intelligent Level Detection", "Granular Phrasing Feedback (Good/Better/Best)", "Targeted Pronunciation Tips", "Session Scoring Analysis"],
        challenges: "Enforcing strict JSON grammar on the Groq LLM API to ensure highly structured pedagogical feedback without sacrificing the natural flow of the conversational coaching persona.",
        results: "Built and shipped a working prototype in under 24 hours, winning first place at the SRMIST Symposium on Responsible AI hackathon (March 2026)."
    },
    "chatshield-ai": {
        title: "ChatShield AI — Content Moderation",
        description: "An intelligent, dual-mode AI assistant for cyberbullying detection and content moderation training. Built with a fine-tuned BERT classifier and a local LLaMA 3.2 LLM via Ollama.",
        tech: ["React", "FastAPI", "BERT", "LLaMA 3.2", "PyTorch"],
        github: "https://github.com/Harishlal-me/contentmoderationchatbot",
        demo: "",
        color: "text-neon-purple",
        bg: "bg-neon-purple/10",
        icon: ShieldCheck,
        problem: "Public-facing chatbots often refuse to process offensive content entirely. Content moderators and researchers need a specialized, clinical-grade tool that can analyze cyberbullying and toxicity without refusal, providing detailed explanations for training purposes.",
        solution: "A dual-mode intelligent chatbot that seamlessly switches between a friendly conversational mode and a strict, structured per-sentence analysis mode depending on user intent, powered by a fine-tuned BERT classifier and a local LLaMA 3.2 instance.",
        architecture: "React/Vite frontend communicates via FastAPI streaming endpoints with a Python backend. A chat controller routes inputs through intent detection, a PyTorch-based BERT classifier for threat scoring, and an Ollama HTTP client for LLM generation.",
        features: ["Dual-Mode AI (Chat vs. Strict Analysis)", "Per-sentence toxicity classification with explanations", "AI-generated Quizzes & Assessment Modules", "Real-time streaming & BERT diagnostic panels"],
        challenges: "Designing a robust two-layer intent detection system to prevent simple queries from triggering the strict analysis mode, and orchestrating smooth word-by-word streaming from a local Ollama instance through FastAPI to the frontend.",
        results: "Successfully built a robust, production-grade AI platform capable of real-time clinical content moderation analysis and interactive user training, all while keeping model inference localized and secure."
    },
    "the-last-ceo": {
        title: "The Last CEO – AI Strategy Simulator",
        description: "An AI-powered business strategy simulator where you lead a company through the AI revolution to 2035 — every quarterly decision is scored by a live XGBoost prediction engine.",
        tech: ["FastAPI", "React", "XGBoost", "TypeScript", "Python"],
        github: "https://github.com/Harishlal-me/the_last_ceo_ml",
        demo: "https://the-last-ceo-eight.vercel.app",
        color: "text-neon-cyan",
        bg: "bg-neon-cyan/10",
        icon: Building2,
        problem: "As organizations adopt Artificial Intelligence, business leaders face high-stakes decisions about investment, workforce transformation, and risk. Most business simulations lack realistic ML-backed scenarios or fail to show long-term AI strategy impacts.",
        solution: "A simulator where players make quarterly boardroom decisions, which are evaluated by a live XGBoost machine-learning model forecasting revenue impact and productivity gains.",
        architecture: "React frontend with Zustand state and a 3D playable office (React Three Fiber), communicating via a FastAPI backend. XGBoost prediction engine runs inference, and SHAP powers explainability.",
        features: ["Live ML Predictions (XGBoost)", "Explainable AI via SHAP", "AI Advisor (Groq Llama 3.1)", "Dynamic Crisis & Event Engine"],
        challenges: "Integrating a live XGBoost model within a fast-paced game loop, normalizing complex inputs, and parsing SHAP attributions dynamically into plain English using an LLM.",
        results: "Awarded Best Project at SRM Insider in June 2026. Led backend and ML architecture, integrating XGBoost, SHAP and a Groq Llama 3.1 advisor; deployed the FastAPI backend on Render."
    },
    "cyberbullying-detection": {
        title: "Cyberbullying Detection System with BERT",
        description: "Fine-tuned a BERT model achieving 94.5% recall and 94.19% F1-score for cyberbullying detection with a safety-critical focus on minimizing false negatives. Deployed as a Streamlit web application and extended into a manuscript under review at Computers in Human Behavior (Elsevier).",
        tech: ["PyTorch", "BERT", "Python", "Streamlit", "Transformers"],
        github: "https://github.com/Harishlal-me/cyberbullydectetion",
        demo: "https://github.com/Harishlal-me/cyberbullydectetion",
        color: "text-neon-purple",
        bg: "bg-neon-purple/10",
        icon: ShieldCheck,
        problem: "Cyberbullying is rampant on social media, but identifying it accurately without false negatives is critical for user safety. Standard models often fail to capture nuanced toxicity, leaving victims exposed.",
        solution: "A custom fine-tuned BERT architecture optimized specifically for recall to ensure severe cases are flagged. The system aggressively minimizes false negatives while maintaining high overall F1 scores.",
        architecture: "Data pipeline built in Python, tokenization via HuggingFace Transformers, PyTorch classification head, and a lightweight Streamlit front-end for real-time text evaluation.",
        features: ["High recall contextual classification", "Real-time inference API", "Safety-critical evaluation pipeline", "Interactive Streamlit UI"],
        challenges: "Balancing precision and recall was extremely difficult due to the subjective nature of toxicity in edge cases. Fine-tuning required extensive hyperparameter optimization.",
        results: "The cross-entropy BERT model achieved 94.50% recall and 94.19% F1 on the 9,475-item test set. Compared cross-entropy and focal loss, calibrated thresholds, and analyzed false negatives. Manuscript currently under review at Computers in Human Behavior (Elsevier)."
    },
    "campussafe": {
        title: "CampusSafe – Lost & Found Management",
        description: "Full-stack campus lost-and-found management platform with intelligent item matching and automated admin workflows.",
        tech: ["React", "Express.js", "MySQL", "Tailwind CSS", "JWT", "PDFKit"],
        github: "https://github.com/Harishlal-me/CampusSafe",
        demo: "https://github.com/Harishlal-me/CampusSafe",
        color: "text-neon-cyan",
        bg: "bg-neon-cyan/10",
        icon: Building2,
        problem: "University campuses suffer from heavily fragmented lost-and-found processes, leading to low recovery rates and frustrated students.",
        solution: "A centralized, intelligent digital hub that connects people who find items with their owners via a smart matching algorithm and robust administrative tools.",
        architecture: "React frontend, Express.js REST API secured by JWT, relying on a deeply normalized 11-table MySQL database structure.",
        features: ["Jaccard similarity intelligent matching (40-95% confidence)", "Role-based access control (Admin/Student)", "Automated PDF institutional reporting", "Real-time claim updates"],
        challenges: "Designing an efficient string-matching algorithm that could confidently pair vaguely described lost items with found items without massive database overhead.",
        results: "Implemented item matching, role-based claim workflows and institutional PDF reports on an 11-table normalized MySQL schema."
    },
    "stock-analysis": {
        title: "AI-Driven Stock Analysis System",
        description: "End-to-end machine learning pipeline deployed as a Streamlit dashboard with interactive visualizations for six major equities.",
        tech: ["Python", "Streamlit", "Plotly", "Scikit-learn", "Pandas"],
        github: "https://github.com/Harishlal-me/hstockpredictorl",
        demo: "https://github.com/Harishlal-me/hstockpredictorl",
        color: "text-neon-pink",
        bg: "bg-neon-pink/10",
        icon: TrendingUp,
        problem: "Financial data is complex, volatile, and difficult for amateur investors to analyze without expensive enterprise software.",
        solution: "An accessible, streamlined open-source web application that performs automated exploratory data analysis and predictive modeling on live stock data.",
        architecture: "Python data ingestion engine, Scikit-learn predictive modeling on aggregated time-series data, visualized cleanly via Plotly inside a Streamlit app.",
        features: ["Predictive trend modeling", "Interactive Plotly candlestick charts", "Support for 6 major tech equities (AAPL, MSFT, GOOGL, AMZN, TSLA, NVDA)", "Exploratory technical indicators"],
        challenges: "Handling time-series data clean-up and preventing data leakage during the train/test splits for predictive models.",
        results: "Deployed a fully functional analytical dashboard serving as a robust educational tool for bridging AI techniques with quantitative finance."
    }
};

export default async function ProjectCaseStudy(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const project = projectData[params.slug];

    if (!project) return notFound();

    return (
        <main className="min-h-screen pt-32 pb-20 px-4 md:px-6 container mx-auto max-w-4xl relative">
            <Link
                href="/#projects"
                className="inline-flex items-center gap-2 text-neutral-400 hover:text-white mb-8 transition-colors bg-neutral-900 px-4 py-2 rounded-full text-sm font-medium border border-neutral-800"
            >
                <ArrowLeft className="w-4 h-4" /> Back to Portfolio
            </Link>

            <header className="mb-12">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${project.bg} ${project.color} mb-6`}>
                    <project.icon className="w-8 h-8" />
                </div>
                <h1 className={`text-4xl md:text-5xl lg:text-6xl font-bold mb-6 ${project.color} leading-tight`}>
                    {project.title}
                </h1>
                <p className="text-xl md:text-2xl text-neutral-300 mb-8 leading-relaxed">
                    {project.description}
                </p>

                <div className="flex flex-wrap gap-4 mb-8">
                    {project.tech.map((t: string) => (
                        <span key={t} className="px-3 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-sm font-mono text-neutral-300">
                            {t}
                        </span>
                    ))}
                </div>

                <div className="flex items-center gap-4 border-t border-neutral-800 pt-8">
                    <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-medium transition-colors"
                    >
                        <Github className="w-5 h-5" /> View Source
                    </a>
                    {project.demo && (
                        <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl ${project.bg} hover:brightness-125 border border-transparent ${project.color} font-medium transition-all`}
                        >
                            <ExternalLink className="w-5 h-5" /> Live Demo
                        </a>
                    )}
                </div>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16 border-t border-neutral-800 pt-16">
                <div className="md:col-span-2 space-y-16">
                    <section>
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <span className="w-8 h-px bg-neutral-700"></span> Problem Statement
                        </h2>
                        <p className="text-lg text-neutral-400 leading-relaxed">
                            {project.problem}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <span className="w-8 h-px bg-neutral-700"></span> Solution & Architecture
                        </h2>
                        <p className="text-lg text-neutral-400 leading-relaxed mb-6">
                            {project.solution}
                        </p>
                        <div className="p-6 rounded-2xl bg-neutral-900/50 border border-neutral-800">
                            <p className="text-neutral-300 leading-relaxed text-sm font-mono">
                                {project.architecture}
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <span className="w-8 h-px bg-neutral-700"></span> Technical Challenges
                        </h2>
                        <p className="text-lg text-neutral-400 leading-relaxed">
                            {project.challenges}
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                            <span className="w-8 h-px bg-neutral-700"></span> Outcomes & Results
                        </h2>
                        <p className="text-lg text-neutral-400 leading-relaxed border-l-2 border-neon-cyan pl-6 italic">
                            {project.results}
                        </p>
                    </section>
                </div>

                <div className="md:col-span-1">
                    <div className="sticky top-32 p-6 rounded-2xl border border-neutral-800 bg-neutral-900/30 backdrop-blur-sm">
                        <h3 className="text-lg font-bold text-white mb-6">Key Features</h3>
                        <ul className="space-y-4">
                            {project.features.map((feature: string, i: number) => (
                                <li key={i} className="flex flex-col gap-1">
                                    <div className="flex items-start gap-3 text-neutral-300">
                                        <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${project.color}`} />
                                        <span className="leading-tight">{feature}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </main>
    );
}

export function generateStaticParams() {
    return Object.keys(projectData).map((slug) => ({ slug }));
}

"use client";

import { motion } from "framer-motion";
import { Award, BookOpen, Trophy, Star } from "lucide-react";
import { TypewriterText } from "@/components/ui/TypewriterText";

const achievements = [
    {
        title: "Selective Object Localization Refinement through CNN–Transformer Gating",
        category: "Research · Accepted for Presentation",
        icon: BookOpen,
        date: "ICIPCN 2027",
        description: "Co-authored paper accepted for presentation at the International Conference on Image Processing and Capsule Networks (Paper ID ICIPCN-589). Evaluated bounded feature fusion and selective localization refinement on COCO 2017.",
        color: "text-neon-cyan",
        bg: "bg-neon-cyan/10"
    },
    {
        title: "Recall-Focused Cyberbullying Detection using Transformer Models",
        category: "Research · Under Review",
        icon: BookOpen,
        date: "2026",
        description: "Manuscript under review at Computers in Human Behavior (Elsevier). UROP research on recall-oriented BERT evaluation; achieved 94.5% recall and 94.19% F1.",
        color: "text-neon-purple",
        bg: "bg-neon-purple/10"
    },
    {
        title: "1st Place — Symposium on Responsible AI Hackathon",
        category: "Achievement",
        icon: Trophy,
        date: "Mar 2026",
        description: "Built SpeakSense AI in under 24 hours and won first place at the SRMIST hackathon organized with the SRM ACM Student Chapter.",
        color: "text-neon-pink",
        bg: "bg-neon-pink/10"
    },
    {
        title: "Best Project & Rank 3 — SRM Insider",
        category: "Achievement",
        icon: Trophy,
        date: "Jun 2026",
        description: "The Last CEO was selected as Best Project, with an overall individual ranking in the top three of 30+ members.",
        color: "text-neon-cyan",
        bg: "bg-neon-cyan/10"
    },
    {
        title: "Fundamentals of Object Oriented Programming",
        category: "Certification · Elite + Topper (Top 1%)",
        icon: Award,
        date: "Apr 2025",
        description: "NPTEL, IIT Roorkee — scored 94% and placed in the top 1% among 5,246 certified candidates nationally.",
        color: "text-neon-purple",
        bg: "bg-neon-purple/10"
    },
    {
        title: "1st Prize — Reuse and Remodel Product",
        category: "Achievement",
        icon: Trophy,
        date: "Nov 2024",
        description: "Won first prize at the event organized by the Department of Mechanical Engineering, SRMIST.",
        color: "text-neon-pink",
        bg: "bg-neon-pink/10"
    },
    {
        title: "Machine Learning Specialization",
        category: "Certification",
        icon: Award,
        date: "Dec 2025",
        description: "DeepLearning.AI & Stanford Online, Coursera.",
        color: "text-neon-cyan",
        bg: "bg-neon-cyan/10"
    },
    {
        title: "Building RAG Agents with LLMs",
        category: "Certificate of Competency",
        icon: Award,
        date: "Mar 2026",
        description: "NVIDIA.",
        color: "text-neon-purple",
        bg: "bg-neon-purple/10"
    },
    {
        title: "Oracle Certified Foundations Associate — Agentic AI",
        category: "Certification",
        icon: Award,
        date: "Aug 2026",
        description: "Oracle University.",
        color: "text-neon-pink",
        bg: "bg-neon-pink/10"
    },
    {
        title: "Artificial Intelligence & Machine Learning",
        category: "Certification",
        icon: Award,
        date: "400 hours",
        description: "C-DAC MEPZ, MeitY, Government of India — project-based certification programme.",
        color: "text-neon-cyan",
        bg: "bg-neon-cyan/10"
    },
    {
        title: "AI-ML Virtual Internship",
        category: "Certification",
        icon: Award,
        date: "Mar 2025",
        description: "Google for Developers & AICTE — 10-week programme.",
        color: "text-neon-purple",
        bg: "bg-neon-purple/10"
    },
    {
        title: "Languages & Interests",
        category: "Personal",
        icon: Star,
        date: "Skills",
        description: "English, Tamil and Sourashtra (fluent); Hindi (conversational); French (basic, subject topper at higher secondary level). Interests include applied and responsible AI, data privacy, retinal imaging, explainable AI, open-source development and creative writing.",
        color: "text-neon-pink",
        bg: "bg-neon-pink/10"
    },
];

export const Achievements = () => {
    return (
        <section id="achievements" className="py-20 relative bg-neutral-950/50">
            <div className="container px-4 md:px-6 mx-auto max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-12 flex items-center gap-4">
                        <span className="text-neon-cyan">05.</span> <TypewriterText text="Achievements" />
                        <div className="h-px bg-neutral-800 flex-1 ml-4 hidden sm:block"></div>
                    </h2>

                    <div className="grid grid-cols-1 max-w-md mx-auto gap-6">
                        {achievements.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.15 }}
                                className="group p-6 rounded-2xl bg-neutral-900 border border-neutral-800 hover:border-neutral-600 transition-all duration-300 relative overflow-hidden"
                            >
                                <div className={`absolute top-0 right-0 w-32 h-32 ${item.bg} blur-3xl -mr-16 -mt-16 transition-opacity opacity-50 group-hover:opacity-100 rounded-full`} />

                                <div className="flex justify-between items-start mb-6 relative z-10">
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${item.bg} ${item.color}`}>
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                    <span className="text-xs font-mono text-neutral-500 bg-neutral-950 px-3 py-1 rounded-full border border-neutral-800">
                                        {item.date}
                                    </span>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-400 transition-all relative z-10">
                                    {item.title}
                                </h3>

                                <span className={`text-sm font-medium ${item.color} mb-4 block relative z-10`}>
                                    {item.category}
                                </span>

                                <p className="text-neutral-400 text-sm leading-relaxed relative z-10">
                                    {item.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

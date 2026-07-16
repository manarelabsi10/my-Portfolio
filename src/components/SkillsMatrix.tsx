import { useState } from "react";
import { motion } from "motion/react";
import { Cpu, Sparkles, Terminal, CheckCircle2, Award } from "lucide-react";
import { SkillCategory } from "../types";

const SKILLS_DATA: SkillCategory[] = [
  {
    title: "AI & Intelligent Systems",
    color: "gold",
    skills: [
      { name: "PyTorch", level: 90, description: "Fine-tuning of 7B-70B parameters on specialized custom datasets using LoRA." },
      { name: "Retrieval-Augmented Generation (RAG)", level: 95, description: "Building multi-agent systems with hybrid keyword-vector pipelines." },
      { name: "Vector Databases", level: 92, description: "Highly index-optimized configurations on pgvector, Pinecone, and Milvus." },
      { name: "LlamaIndex & LangChain", level: 94, description: "Drafting scalable data ingestion workers and semantic routing logic." }
    ]
  },
  {
    title: "Creative Front-End Engineering",
    color: "caramel",
    skills: [
      { name: "React (v18 & v19)", level: 96, description: "Advanced patterns, deep context managers, and custom memoization hooks." },
      { name: "TypeScript Core", level: 95, description: "Deep type safety, functional types, discriminated unions, and strict structures." },
      { name: "Tailwind CSS & Design Systems", level: 94, description: "Engineering bespoke token matrices, glassmorphic filters, and brand layouts." },
      { name: "Framer Motion & Rendering Canvas", level: 92, description: "Complex rendering pipelines, parallax layouts, and hardware-accelerated loops." }
    ]
  },
  {
    title: "Zero-Downtime Infrastructure (DevOps)",
    color: "mocha",
    skills: [
      { name: "Kubernetes (GKE / EKS)", level: 92, description: "Autoscaling architectures, daemonsets, and network traffic isolations." },
      { name: "Docker Container Ecosystem", level: 94, description: "Multi-stage builds, light layers, cache pinning, and secure sandbox pools." },
      { name: "Infrastructure as Code (Terraform)", level: 91, description: "Modular environment provisioning, remote state locking, and standard peering." },
      { name: "GitOps (GitHub Actions / ArgoCD)", level: 93, description: "Standardizing automated canary, blue-green delivery, and automated rollbacks." }
    ]
  }
];

export default function SkillsMatrix() {
  const [selectedCategoryIdx, setSelectedCategoryIdx] = useState<number>(0);

  return (
    <section id="skills" className="py-20 px-6 max-w-[1200px] mx-auto">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-xs font-mono text-mocha tracking-[0.25em] uppercase mb-3 font-semibold">Core Competencies</h2>
        <h3 className="text-4xl md:text-5xl font-serif font-light tracking-tight text-dark-brown">
          The Technical <span className="italic font-normal text-caramel">Matrix</span>.
        </h3>
        <p className="text-sm text-secondary-text font-light mt-4 leading-relaxed max-w-lg mx-auto">
          A granular look into Manar's cross-functional engineering execution across major technical tracks.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-[1100px] mx-auto items-start">
        {/* Left Side: Category Navigator */}
        <div className="lg:col-span-4 space-y-3">
          <span className="text-[10px] font-mono text-secondary-text uppercase tracking-widest block mb-4 font-semibold">Select Core Domain</span>
          {SKILLS_DATA.map((cat, idx) => {
            const isSelected = idx === selectedCategoryIdx;
            return (
              <button
                key={cat.title}
                onClick={() => setSelectedCategoryIdx(idx)}
                className={`w-full text-left p-5 rounded-[24px] border transition-all duration-300 flex items-center justify-between ${
                  isSelected
                    ? "bg-white border-caramel shadow-md translate-x-2"
                    : "bg-white/45 backdrop-blur-md border-warm-border/50 text-secondary-text hover:bg-white hover:border-caramel/40"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                      idx === 0
                        ? "bg-gold/10 text-mocha"
                        : idx === 1
                        ? "bg-caramel/10 text-mocha"
                        : "bg-mocha/10 text-mocha"
                    }`}
                  >
                    {idx === 0 && <Cpu className="w-4 h-4" />}
                    {idx === 1 && <Sparkles className="w-4 h-4" />}
                    {idx === 2 && <Terminal className="w-4 h-4" />}
                  </div>
                  <span className={`text-sm font-semibold font-sans ${isSelected ? "text-dark-brown" : "text-secondary-text"}`}>
                    {cat.title}
                  </span>
                </div>
                <Award className={`w-4 h-4 transition-all ${isSelected ? "text-caramel scale-110" : "text-secondary-text/30"}`} />
              </button>
            );
          })}

          {/* Core Philosophy Card */}
          <div className="bg-ivory border border-warm-border/60 rounded-[24px] p-6 mt-6">
            <span className="text-[10px] font-mono text-caramel font-bold uppercase tracking-widest block">Engineering Ethos</span>
            <blockquote className="text-xs text-secondary-text font-light leading-relaxed mt-3 italic">
              "We must treat software systems as living structures. Clean, expressive components are useless without bulletproof, secure deployment boundaries, and vice versa."
            </blockquote>
          </div>
        </div>

        {/* Right Side: Skill Breakdown Card List */}
        <div className="lg:col-span-8 bg-white/45 backdrop-blur-md border border-warm-border/60 rounded-[32px] p-8 shadow-md">
          <div className="flex items-center justify-between border-b border-warm-border pb-4 mb-6">
            <h4 className="text-[11px] font-mono font-bold text-mocha uppercase tracking-wider">
              {SKILLS_DATA[selectedCategoryIdx].title} Breakdown
            </h4>
            <span className="text-[10px] font-mono text-caramel/80 bg-white/60 border border-warm-border/40 px-2.5 py-0.5 rounded-full">
              Verified Competencies
            </span>
          </div>

          <div className="space-y-6">
            {SKILLS_DATA[selectedCategoryIdx].skills.map((skill, idx) => (
              <div key={skill.name} className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-sm font-semibold text-dark-brown font-sans flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-caramel shrink-0" />
                    {skill.name}
                  </span>
                  <span className="text-caramel font-bold">{skill.level}% Proficiency</span>
                </div>

                {/* Progress bar container */}
                <div className="h-1.5 w-full bg-ivory rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    animate={{ width: `${skill.level}%` }}
                    transition={{ duration: 0.8, delay: idx * 0.05, ease: "easeOut" }}
                    className="h-full bg-caramel rounded-full"
                  />
                </div>

                <p className="text-xs text-secondary-text font-light leading-relaxed pt-1 pl-6">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

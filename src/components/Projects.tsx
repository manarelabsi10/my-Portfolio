import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Cpu, Sparkles, Terminal, Layers, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Project } from "../types";

const PROJECTS_DATA: Project[] = [
  {
    id: "omnigraph",
    title: "OmniGraph AI",
    tagline: "Zero-Latency Visual Knowledge Graph Synthesizer",
    category: "AI",
    description: "An intelligent graph orchestrator that ingests complex raw textual corpuses and renders them into real-time, interactive relational nodes powered by local vectors and d3.js.",
    details: "OmniGraph AI represents the pinnacle of semantic graph architectures. It digests raw documents (PDF, Markdown, HTML), executes chunk-level embeddings, stores the vector clusters in pgvector, and derives high-dimensional relationships using Gemini-3.5-flash. The client-side renders a frictionless force-directed visualization in real-time, allowing recruiters to navigate structured knowledge dynamically.",
    technologies: ["React", "Vite", "TypeScript", "@google/genai", "d3.js", "Express", "pgvector", "Docker"],
    metrics: ["450ms Inference Latency", "92% Extraction Accuracy", "Perfect 100/100 Lighthouse"],
    architectureNodes: ["Raw Docs", "Gemini Extraction Node", "pgvector Store", "D3 Relational Render", "Browser Workspace"],
    aiHighlight: "Leverages structured JSON schemas via responseSchema to enforce strict entity-attribute mappings, avoiding semantic fragmentation.",
    devopsHighlight: "Packaged in structured multi-stage Docker containers, optimizing layers to achieve an incredibly light 82MB runtime footprint."
  },
  {
    id: "kubeflow",
    title: "KubeFlow-One",
    tagline: "Lightweight Self-Healing GitOps Platform Orchestrator",
    category: "DevOps",
    description: "A secure GitOps development orchestrator that manages microservices on multi-zone Kubernetes clusters with anomaly forecasting logs and real-time rollbacks.",
    details: "KubeFlow-One is an enterprise platform builder that bridges the gap between raw cluster telemetry and developer experience. It hooks into GKE/EKS clusters, provisions namespaces via IaC, and registers a custom webhook receiver. An lightweight AI daemon continuously scans Prometheus metrics to forecast CPU/Memory leaks, executing automatic rollback to green deployments if anomalies are spotted.",
    technologies: ["Go", "React", "Tailwind CSS", "Kubernetes", "Prometheus", "Terraform", "Docker", "gRPC"],
    metrics: ["0% Unplanned Downtime", "60% Accelerated CI Cycles", "Multi-Region Live Telemetry"],
    architectureNodes: ["Local Git Commit", "KubeFlow Webhook Controller", "Multi-Zone Kubernetes Nodes", "Prometheus Agent", "AI Forecasting Engine"],
    aiHighlight: "Trained on synthetic logs to detect cluster resource leakage anomalies 15 minutes before thresholds are breached.",
    devopsHighlight: "Fully configured using declarative Terraform modules, securing network isolation with standard VPC-peering and IAM boundaries."
  },
  {
    id: "canvasstudio",
    title: "CanvasStudio",
    tagline: "High-Performance Luxury Vector Canvas Editor",
    category: "Frontend",
    description: "A minimal luxury graphics suite built with high-fidelity snapping mechanics, multi-user real-time sync, and fluid rendering layouts.",
    details: "CanvasStudio challenges standard cluttered layout tools by providing a pristine, minimal luxury digital workspace. Engineered entirely using HTML5 Canvas API and customized requestAnimationFrame render loops, it ensures constant 60fps operation even with thousands of complex paths. Includes a centralized state dispatcher to support collaborative room sessions.",
    technologies: ["HTML5 Canvas", "React", "TypeScript", "Vite", "Framer Motion", "WebSockets", "CSS Variables"],
    metrics: ["60fps Solid Rendering", "Sub-5ms Sync Latency", "Luxury Brand Palette System"],
    architectureNodes: ["User Input Snaps", "Local Canvas Engine", "WebSocket Sync Hub", "Shared Canvas Replica", "Figma-like Snapper"],
    aiHighlight: "Features a clean heuristic layout generator that suggests optimal layout balances based on golden ratio proportions.",
    devopsHighlight: "Implements WebSocket connection proxies via Nginx with robust horizontal auto-scaling based on simultaneous workspace connections."
  }
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<"All" | "AI" | "Frontend" | "DevOps">("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = PROJECTS_DATA.filter((p) => {
    if (activeCategory === "All") return true;
    return p.category === activeCategory;
  });

  return (
    <section id="projects" className="py-20 px-6 max-w-[1200px] mx-auto">
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-xs font-mono text-mocha tracking-[0.25em] uppercase mb-3 font-semibold">Portfolio Engineering</h2>
        <h3 className="text-4xl md:text-5xl font-serif font-light tracking-tight text-dark-brown">
          Interactive <span className="italic font-normal text-caramel">Showcases</span>.
        </h3>
        <p className="text-sm text-secondary-text font-light mt-4 leading-relaxed max-w-lg mx-auto">
          Explore architectural highlights bridging deep machine intelligence, responsive interactive graphics, and reliable multi-zone container environments.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2.5 mb-14">
        {(["All", "AI", "Frontend", "DevOps"] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 text-[11px] font-mono font-medium rounded-full border tracking-widest uppercase transition-all ${
              activeCategory === cat
                ? "bg-dark-brown text-white border-dark-brown shadow-md"
                : "bg-white/60 text-secondary-text border-warm-border/60 hover:bg-soft-beige/30 hover:border-caramel/40"
            }`}
          >
            {cat === "All" && "✦ View All"}
            {cat === "AI" && "🤖 Intelligent AI"}
            {cat === "Frontend" && "✨ Creative UX"}
            {cat === "DevOps" && "⚙️ DevOps Core"}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-[1100px] mx-auto">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((proj) => (
            <motion.div
              key={proj.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              onClick={() => setSelectedProject(proj)}
              className="group bg-white/45 backdrop-blur-md border border-warm-border/60 rounded-[32px] p-8 shadow-xs hover:shadow-2xl transition-all hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between h-[410px]"
            >
              <div>
                <div className="flex justify-between items-start mb-5">
                  <span className="text-[10px] font-mono tracking-widest text-caramel uppercase bg-white/60 border border-warm-border/50 px-3 py-1 rounded-full">
                    {proj.category === "AI" && "🤖 AI System"}
                    {proj.category === "Frontend" && "✨ Creative UX"}
                    {proj.category === "DevOps" && "⚙️ DevOps Core"}
                  </span>
                  <ArrowUpRight className="w-4.5 h-4.5 text-secondary-text/50 group-hover:text-caramel group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>

                <h4 className="text-2xl font-serif font-light text-dark-brown group-hover:text-mocha transition-colors">
                  {proj.title}
                </h4>
                <p className="text-xs text-caramel/80 font-mono mt-1 font-light tracking-wide">{proj.tagline}</p>
                <p className="text-xs text-secondary-text font-light mt-4 leading-relaxed line-clamp-4">
                  {proj.description}
                </p>
              </div>

              {/* Technologies footer badge */}
              <div className="border-t border-warm-border/50 pt-4 mt-6">
                <div className="flex flex-wrap gap-1.5">
                  {proj.technologies.slice(0, 3).map((tech) => (
                    <span key={tech} className="text-[10px] font-mono text-secondary-text/80 bg-white/40 border border-warm-border/30 px-2.5 py-0.5 rounded-full">
                      {tech}
                    </span>
                  ))}
                  {proj.technologies.length > 3 && (
                    <span className="text-[10px] font-mono text-caramel/70 bg-white/40 border border-warm-border/30 px-2.5 py-0.5 rounded-full">
                      +{proj.technologies.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Project Modal Deep Dive */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 bg-dark-brown/30 backdrop-blur-md flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4 }}
              className="bg-white/95 backdrop-blur-lg border border-warm-border rounded-[40px] w-full max-w-[850px] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="bg-white/80 border-b border-warm-border/40 px-8 py-5 flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-caramel animate-pulse" />
                  <span className="text-[10px] font-mono text-secondary-text uppercase tracking-[0.2em] font-bold">
                    System Architecture Breakdown
                  </span>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-full text-secondary-text hover:bg-soft-beige/40 hover:text-dark-brown transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-8 md:p-10 space-y-8">
                <div>
                  <h3 className="text-3xl md:text-4xl font-serif font-light text-dark-brown">{selectedProject.title}</h3>
                  <p className="text-xs text-caramel font-mono mt-1 font-light tracking-wide">{selectedProject.tagline}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 border-t border-warm-border pt-6">
                  {/* Left panel: Info */}
                  <div className="md:col-span-7 space-y-6">
                    <div>
                      <h4 className="text-[10px] font-mono font-bold text-mocha tracking-widest uppercase mb-3">Technical Overview</h4>
                      <p className="text-sm text-secondary-text font-light leading-relaxed whitespace-pre-line">
                        {selectedProject.details}
                      </p>
                    </div>

                    {/* Highlights */}
                    <div className="grid grid-cols-1 gap-4">
                      {selectedProject.aiHighlight && (
                        <div className="p-5 rounded-[24px] bg-gold/10 border border-gold/20 flex items-start gap-3.5">
                          <Cpu className="w-4.5 h-4.5 text-mocha shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs font-mono font-bold text-dark-brown block uppercase tracking-wider">AI System Optimization</span>
                            <span className="text-xs text-secondary-text font-light leading-relaxed block mt-1.5">
                              {selectedProject.aiHighlight}
                            </span>
                          </div>
                        </div>
                      )}

                      {selectedProject.devopsHighlight && (
                        <div className="p-5 rounded-[24px] bg-caramel/10 border border-caramel/20 flex items-start gap-3.5">
                          <Terminal className="w-4.5 h-4.5 text-mocha shrink-0 mt-0.5" />
                          <div>
                            <span className="text-xs font-mono font-bold text-dark-brown block uppercase tracking-wider">Infrastructure Optimization</span>
                            <span className="text-xs text-secondary-text font-light leading-relaxed block mt-1.5">
                              {selectedProject.devopsHighlight}
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right panel: Metrics & Tech stack */}
                  <div className="md:col-span-5 space-y-6">
                    {/* Metrics */}
                    <div className="p-6 rounded-[24px] bg-ivory border border-warm-border/50">
                      <h4 className="text-[10px] font-mono font-bold text-mocha tracking-widest uppercase mb-4">Core Metrics</h4>
                      <div className="space-y-3.5">
                        {selectedProject.metrics.map((metric, idx) => (
                          <div key={idx} className="flex items-center gap-2.5">
                            <CheckCircle2 className="w-4 h-4 text-caramel" />
                            <span className="text-xs text-dark-brown font-medium font-mono">{metric}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-[10px] font-mono font-bold text-mocha tracking-widest uppercase mb-3">Tech Registry</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-[11px] font-mono text-dark-brown bg-soft-beige/35 border border-warm-border/45 px-3 py-1 rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Architecture Pipeline Visualizer */}
                {selectedProject.architectureNodes && (
                  <div className="border-t border-warm-border pt-6">
                    <h4 className="text-[10px] font-mono font-bold text-mocha tracking-widest uppercase mb-4">
                      Data Pipeline & Architecture flow
                    </h4>
                    <div className="w-full bg-ivory rounded-[24px] border border-warm-border/50 p-6 flex flex-col md:flex-row items-center justify-between gap-4">
                      {selectedProject.architectureNodes.map((node, index, arr) => (
                        <div key={node} className="flex flex-col md:flex-row items-center w-full md:w-auto">
                          <div className="bg-white border border-warm-border px-5 py-3 rounded-full shadow-2xs text-center">
                            <span className="text-[10px] font-mono text-caramel block font-bold">Node 0{index + 1}</span>
                            <span className="text-xs text-dark-brown font-medium block mt-0.5">{node}</span>
                          </div>
                          {index < arr.length - 1 && (
                            <div className="text-secondary-text/40 font-mono text-xs my-2 md:my-0 md:mx-4 font-bold rotate-90 md:rotate-0">
                              ➔
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

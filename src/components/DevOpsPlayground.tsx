import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, RotateCcw, Cpu, Layers, Terminal, Server, CheckCircle2, Loader2, ArrowRight } from "lucide-react";

interface PipelineStage {
  id: string;
  name: string;
  icon: any;
  status: "idle" | "running" | "success" | "failed";
  description: string;
  duration: number; // in ms
  logs: string[];
}

export default function DevOpsPlayground() {
  const [pipelineState, setPipelineState] = useState<"idle" | "running" | "success">("idle");
  const [activeStageIdx, setActiveStageIdx] = useState<number>(-1);
  const [stages, setStages] = useState<PipelineStage[]>([
    {
      id: "lint",
      name: "Layer Optimization & Multi-Stage Lint",
      icon: Layers,
      status: "idle",
      description: "Analyzing Dockerfile instructions, compiling layers, and pruning unused devDependencies.",
      duration: 3000,
      logs: [
        "✦ [INFO] Launching Docker build node context on GCP...",
        "✦ [INFO] Scanning /src for redundant artifacts...",
        "✦ [WARN] Found node_modules in context, applying .dockerignore...",
        "✦ [INFO] Executing multi-stage optimization: FROM node:20-alpine AS builder...",
        "✦ [INFO] Pruning devDependencies using npm prune --production...",
        "✔ [SUCCESS] Compact layer generated. Footprint reduced by 74% (82MB total)."
      ]
    },
    {
      id: "scan",
      name: "AI-Powered Pre-Deployment Assessment",
      icon: Cpu,
      status: "idle",
      description: "Evaluating test suite coverage, executing schema validations, and scanning logs.",
      duration: 3200,
      logs: [
        "✦ [INFO] Initiating 18 core microservices unit tests...",
        "✦ [INFO] Asserting mock API bindings using ts-jest...",
        "✦ [INFO] Connecting to Gemini anomaly detection agent...",
        "✦ [INFO] Scanning database schemas for migration conflicts...",
        "✦ [INFO] Verifying process.env bindings in sandboxed container...",
        "✔ [SUCCESS] 18/18 test suites passed cleanly. No security vulnerabilities detected."
      ]
    },
    {
      id: "deploy",
      name: "Blue-Green GKE Traffic Shifting",
      icon: Server,
      status: "idle",
      description: "Spinning up new Green replicas, testing internal readiness probes, and swapping Nginx weights.",
      duration: 3800,
      logs: [
        "✦ [INFO] Targeted Cluster: aria-prod-cluster.gke.us-west1",
        "✦ [INFO] Active Deployment: v1.2.4-blue (3 healthy replicas)",
        "✦ [INFO] Creating deployment: v1.2.5-green with 3 healthy replicas...",
        "✦ [INFO] Executing readiness probe check (HTTP GET /api/health)...",
        "✦ [INFO] Pods resolved: 100% responsive. Swapping ingress load-balancer weights...",
        "✦ [INFO] weight_blue: 50%, weight_green: 50%...",
        "✦ [INFO] weight_blue: 0%, weight_green: 100%...",
        "✦ [INFO] Decommissioning v1.2.4-blue pods to preserve cluster CPU...",
        "✔ [SUCCESS] Swapped successfully. Live route updated to v1.2.5-green."
      ]
    }
  ]);

  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll terminal logs
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [visibleLogs]);

  const triggerPipeline = async () => {
    if (pipelineState === "running") return;

    // Reset stages
    setStages(prev => prev.map(s => ({ ...s, status: "idle" })));
    setVisibleLogs(["✦ [BOOT] Initializing CI/CD Lifecycle...", "✦ [BOOT] Authentication verified. Cluster ingress token active."]);
    setPipelineState("running");
    
    // Process each stage sequentially
    for (let i = 0; i < stages.length; i++) {
      setActiveStageIdx(i);
      setStages(prev => {
        const copy = [...prev];
        copy[i].status = "running";
        return copy;
      });

      // Stream logs of active stage
      const currentStage = stages[i];
      const logPromises = currentStage.logs.map((log, logIdx) => {
        return new Promise<void>((resolve) => {
          setTimeout(() => {
            setVisibleLogs(prev => [...prev, log]);
            resolve();
          }, (currentStage.duration / currentStage.logs.length) * logIdx);
        });
      });

      await Promise.all(logPromises);

      setStages(prev => {
        const copy = [...prev];
        copy[i].status = "success";
        return copy;
      });
    }

    setPipelineState("success");
    setVisibleLogs(prev => [...prev, "✔ [SUCCESS] Deployment Pipeline Complete. Global cluster online and functioning."]);
  };

  const handleReset = () => {
    setPipelineState("idle");
    setActiveStageIdx(-1);
    setStages(prev => prev.map(s => ({ ...s, status: "idle" })));
    setVisibleLogs([]);
  };

  return (
    <section id="devops" className="py-20 px-6 bg-soft-beige/10 border-y border-warm-border/40">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono text-mocha tracking-[0.25em] uppercase mb-3 font-semibold">CI/CD Lifecycle</h2>
          <h3 className="text-4xl md:text-5xl font-serif font-light tracking-tight text-dark-brown">
            Orchestration <span className="italic font-normal text-caramel">Sandbox</span>.
          </h3>
          <p className="text-sm text-secondary-text font-light mt-4 leading-relaxed max-w-lg mx-auto">
            Trigger a simulated, multi-stage automated deployment pipeline to see how Manar builds, scans, and deploys scalable cloud microservices.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-[1100px] mx-auto items-stretch">
          {/* Left panel: Pipeline Stages list */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {stages.map((stage, idx) => {
                const Icon = stage.icon;
                const isActive = idx === activeStageIdx;
                const isSuccess = stage.status === "success";
                const isRunning = stage.status === "running";

                return (
                  <div
                    key={stage.id}
                    className={`relative bg-white/45 backdrop-blur-md border rounded-[24px] p-6 transition-all duration-300 ${
                      isActive
                        ? "border-caramel ring-1 ring-caramel/40 shadow-md"
                        : isSuccess
                        ? "border-emerald-500/30 bg-emerald-500/[0.01]"
                        : "border-warm-border/50"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-11 h-11 rounded-full border shrink-0 flex items-center justify-center transition-all ${
                          isRunning
                            ? "bg-caramel/10 border-caramel text-caramel animate-pulse"
                            : isSuccess
                            ? "bg-emerald-50 border-emerald-500/20 text-emerald-600"
                            : "bg-white border-warm-border/50 text-secondary-text/80"
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-semibold text-dark-brown truncate font-sans">
                            {stage.name}
                          </h4>
                          {isSuccess && (
                            <span className="text-[10px] font-mono text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                              <CheckCircle2 className="w-3 h-3" /> PASS
                            </span>
                          )}
                          {isRunning && (
                            <span className="text-[10px] font-mono text-caramel font-bold bg-caramel/10 px-2.5 py-0.5 rounded-full flex items-center gap-1 shrink-0">
                              <Loader2 className="w-3 h-3 animate-spin" /> BUILD
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-secondary-text font-light mt-1.5 leading-relaxed">
                          {stage.description}
                        </p>
                      </div>
                    </div>

                    {/* Progress Bar under stage */}
                    {isRunning && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-soft-beige rounded-b-[24px] overflow-hidden">
                        <motion.div
                          initial={{ width: "0%" }}
                          animate={{ width: "100%" }}
                          transition={{ duration: stage.duration / 1000, ease: "linear" }}
                          className="h-full bg-caramel"
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Ingress Router Swapping visual controller */}
            <div className="bg-white/45 backdrop-blur-md border border-warm-border/50 rounded-[24px] p-6 flex flex-col sm:flex-row gap-4 items-center justify-between shadow-xs">
              <div className="text-center sm:text-left">
                <span className="text-[10px] font-mono text-secondary-text uppercase block tracking-wider">Cluster Routing Topology</span>
                <span className="text-sm font-semibold text-dark-brown mt-1 block">Active Ingress Status</span>
              </div>
              
              <div className="flex items-center gap-3 text-xs font-mono">
                <div className="flex items-center gap-1.5 bg-white border border-warm-border/40 px-3 py-1.5 rounded-full">
                  <div className={`w-2 h-2 rounded-full ${pipelineState === "success" ? "bg-secondary-text/30" : "bg-sky-500 animate-pulse"}`} />
                  <span className={pipelineState === "success" ? "text-secondary-text" : "text-sky-700"}>Blue (v1.2.4)</span>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-secondary-text/40" />
                <div className="flex items-center gap-1.5 bg-white border border-warm-border/40 px-3 py-1.5 rounded-full">
                  <div className={`w-2 h-2 rounded-full ${pipelineState === "success" ? "bg-emerald-500 animate-pulse" : "bg-secondary-text/30"}`} />
                  <span className={pipelineState === "success" ? "text-emerald-700 font-bold" : "text-secondary-text"}>Green (v1.2.5)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right panel: Live Shell Console Terminal */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-dark-brown text-ivory rounded-[32px] border border-dark-brown shadow-xl p-6 h-[500px]">
            {/* Terminal Header */}
            <div className="flex items-center justify-between border-b border-ivory/10 pb-4 mb-4 shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                <span className="text-[11px] font-mono text-ivory/50 ml-2.5">aria_cluster_agent@gke-prod</span>
              </div>
              <Terminal className="w-4 h-4 text-ivory/40" />
            </div>

            {/* Terminal Logs Area */}
            <div
              ref={logContainerRef}
              className="flex-1 overflow-y-auto space-y-2.5 font-mono text-xs text-ivory/90 scrollbar-thin select-text pr-2 leading-relaxed"
            >
              {visibleLogs.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center text-ivory/30 space-y-2">
                  <Terminal className="w-10 h-10 stroke-1" />
                  <span className="text-[11px]">Deploy orchestration console is idle. Click trigger to begin.</span>
                </div>
              ) : (
                visibleLogs.map((log, index) => {
                  const isSuccess = log.startsWith("✔") || log.includes("[SUCCESS]");
                  const isWarn = log.includes("[WARN]");
                  return (
                    <div
                      key={index}
                      className={isSuccess ? "text-emerald-400" : isWarn ? "text-amber-400" : "text-ivory/80"}
                    >
                      {log}
                    </div>
                  );
                })
              )}
            </div>

            {/* Pipeline Trigger Buttons */}
            <div className="mt-4 pt-4 border-t border-ivory/10 flex flex-col sm:flex-row items-center gap-4 justify-between shrink-0">
              <span className="text-[10px] font-mono text-ivory/45">Orchestration Token: GKE_SECURE</span>
              
              <div className="flex flex-wrap gap-2">
                {pipelineState !== "idle" && (
                  <button
                    onClick={handleReset}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-all text-xs font-mono flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                )}
                
                <button
                  onClick={triggerPipeline}
                  disabled={pipelineState === "running"}
                  className="px-6 py-3 rounded-full bg-gold text-dark-brown hover:bg-caramel hover:text-white disabled:bg-white/10 disabled:text-ivory/30 disabled:cursor-not-allowed transition-all text-xs font-mono flex items-center gap-2 font-bold uppercase tracking-wider"
                >
                  <Play className="w-3.5 h-3.5" /> Trigger CI/CD
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

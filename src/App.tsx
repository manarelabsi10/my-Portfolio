import { useState } from "react";
import { motion } from "motion/react";
import { Sparkles, Cpu, Layers, Terminal, Server, MessageSquare, ArrowUp, Menu, X } from "lucide-react";
import Hero from "./components/Hero";
import DigitalTwin from "./components/DigitalTwin";
import Projects from "./components/Projects";
import DevOpsPlayground from "./components/DevOpsPlayground";
import SkillsMatrix from "./components/SkillsMatrix";
import Credentials from "./components/Credentials";
import Contact from "./components/Contact";

export default function App() {
  const [digitalTwinActive, setDigitalTwinActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleExploreProjects = () => {
    const el = document.getElementById("projects");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleOpenAssistant = () => {
    setDigitalTwinActive(true);
    const el = document.getElementById("digital-twin");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    // Reset trigger after activation to allow subsequent activations
    setTimeout(() => setDigitalTwinActive(false), 2000);
  };

  const handleScrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDownloadCV = () => {
    const cvText = `# MANAR ELABSI
AI Software Engineer | AI • Front-End • DevOps

Email: manarelabsi395@gmail.com
Portfolio: ${window.location.origin}

## PROFESSIONAL SUMMARY
Software Engineer specializing in Artificial Intelligence, Front-End Development, and DevOps. I build scalable applications, intelligent AI solutions, and modern user experiences by combining clean code with emerging technologies.

## CORE SPECIALIZATIONS
- **AI & Intelligent Systems**: PyTorch, Retrieval-Augmented Generation (RAG), Vector Databases (pgvector, Pinecone), LangChain, LlamaIndex.
- **Front-End UX/UI**: React (v18/v19), TypeScript Core, Tailwind CSS, Framer Motion, Responsive Design.
- **Infrastructure & DevOps**: Kubernetes (GKE), Docker Containers, Infrastructure as Code (Terraform), GitOps (GitHub Actions).

## EDUCATION & CREDENTIALS
- **B.S. in Computer Science** (Specialization in AI & Software Engineering)
- **Specialized AI & DevOps Advanced Training**

## KEY VERIFIED CERTIFICATES
- Google Cloud Certified Professional Machine Learning Engineer (ID: GCP-MLE-99281)
- AWS Certified Solutions Architect – Professional (ID: AWS-SAP-88390)
- DeepLearning.AI Generative AI with Large Language Models (ID: DL-GENAI-4482)

---
Generated from Manar Elabsi's Premium Interactive Portfolio.
`;
    const blob = new Blob([cvText], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Manar_Elabsi_CV.md";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-ivory text-dark-brown font-sans selection:bg-caramel/10 relative">
      {/* Premium Header / Navigation */}
      <header className="sticky top-0 z-40 bg-ivory/80 backdrop-blur-md border-b border-warm-border/30 px-6 py-4">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between">
          <button
            onClick={handleScrollToTop}
            className="text-left flex flex-col gap-1 group cursor-pointer"
          >
            <div className="flex items-center gap-1.5">
              <span className="font-serif text-xl tracking-tight text-dark-brown font-semibold group-hover:text-caramel transition-colors leading-none">
                Manar Elabsi
              </span>
              <span className="text-gold text-xs group-hover:scale-110 transition-transform">✦</span>
            </div>
            <span className="text-[10px] font-mono text-secondary-text font-medium uppercase tracking-wider leading-none">
              AI Software Engineer
            </span>
          </button>

          {/* Desktop Links */}
          <nav className="hidden md:flex items-center gap-6 text-[10px] font-mono font-bold text-secondary-text uppercase tracking-widest">
            <button onClick={handleScrollToTop} className="hover:text-caramel transition-colors relative group py-1.5 cursor-pointer">
              Home
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-caramel transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => handleScrollToSection("digital-twin")} className="hover:text-caramel transition-colors relative group py-1.5 cursor-pointer">
              About Me
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-caramel transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => handleScrollToSection("skills")} className="hover:text-caramel transition-colors relative group py-1.5 cursor-pointer">
              Skills
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-caramel transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => handleScrollToSection("projects")} className="hover:text-caramel transition-colors relative group py-1.5 cursor-pointer">
              Projects
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-caramel transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => handleScrollToSection("education")} className="hover:text-caramel transition-colors relative group py-1.5 cursor-pointer">
              Education
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-caramel transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => handleScrollToSection("certificates")} className="hover:text-caramel transition-colors relative group py-1.5 cursor-pointer">
              Certificates
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-caramel transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => handleScrollToSection("contact")} className="hover:text-caramel transition-colors relative group py-1.5 cursor-pointer">
              Contact
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-caramel transition-all duration-300 group-hover:w-full" />
            </button>
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden md:block w-[120px]">
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full border border-warm-border/60 text-secondary-text hover:text-dark-brown transition-all"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-white/95 backdrop-blur-md border border-warm-border/60 rounded-[24px] mt-3 p-5 space-y-3 shadow-xl absolute left-4 right-4 z-50 font-mono text-xs"
          >
            <button onClick={() => { setMobileMenuOpen(false); handleScrollToTop(); }} className="block w-full text-left p-3 text-secondary-text hover:text-caramel hover:bg-ivory/50 rounded-xl">
              Home
            </button>
            <button onClick={() => handleScrollToSection("digital-twin")} className="block w-full text-left p-3 text-secondary-text hover:text-caramel hover:bg-ivory/50 rounded-xl">
              About Me
            </button>
            <button onClick={() => handleScrollToSection("skills")} className="block w-full text-left p-3 text-secondary-text hover:text-caramel hover:bg-ivory/50 rounded-xl">
              Skills
            </button>
            <button onClick={() => handleScrollToSection("projects")} className="block w-full text-left p-3 text-secondary-text hover:text-caramel hover:bg-ivory/50 rounded-xl">
              Projects
            </button>
            <button onClick={() => handleScrollToSection("education")} className="block w-full text-left p-3 text-secondary-text hover:text-caramel hover:bg-ivory/50 rounded-xl">
              Education
            </button>
            <button onClick={() => handleScrollToSection("certificates")} className="block w-full text-left p-3 text-secondary-text hover:text-caramel hover:bg-ivory/50 rounded-xl">
              Certificates
            </button>
            <button onClick={() => handleScrollToSection("contact")} className="block w-full text-left p-3 text-secondary-text hover:text-caramel hover:bg-ivory/50 rounded-xl">
              Contact
            </button>
          </motion.div>
        )}
      </header>

      {/* Hero Section */}
      <Hero onDownloadCV={handleDownloadCV} />

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="h-px bg-warm-border/30 w-full" />
      </div>

      {/* Projects Grid Section */}
      <Projects />

      {/* Digital Twin AI Section */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="h-px bg-warm-border/30 w-full" />
      </div>
      <DigitalTwin isActive={digitalTwinActive} />

      {/* DevOps Interactive Section */}
      <DevOpsPlayground />

      {/* Skills Matrix Section */}
      <SkillsMatrix />

      {/* Credentials (Education & Certificates) Section */}
      <Credentials />

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="h-px bg-warm-border/30 w-full" />
      </div>

      {/* Contact Section */}
      <Contact />

      {/* Footer */}
      <footer className="bg-dark-brown text-ivory/80 py-16 px-6 border-t border-dark-brown/40 relative z-10">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 space-y-3">
            <h5 className="font-serif text-lg tracking-wider uppercase font-semibold text-white">
              Manar Elabsi ✦ Portfolio
            </h5>
            <p className="text-xs text-ivory/50 font-light leading-relaxed max-w-sm">
              Software Engineer specializing in Artificial Intelligence, Front-End Development, and DevOps.
            </p>
          </div>

          <div className="md:col-span-4 font-mono text-[11px] text-ivory/60 space-y-1.5 md:border-l md:border-ivory/10 md:pl-8">
            <span className="block font-bold text-white uppercase tracking-wider mb-2">Build Tech Registry</span>
            <span>✦ Core Platform: React (Vite) + TS</span>
            <span>✦ Styling: Tailwind CSS v4</span>
            <span>✦ Intelligence: Gemini-3.5-flash</span>
            <span>✦ CI/CD Sandbox: Express + GKE Mock API</span>
          </div>

          <div className="md:col-span-3 flex flex-col md:items-end justify-center space-y-4">
            <button
              onClick={handleScrollToTop}
              className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-all self-start md:self-end flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider"
            >
              <ArrowUp className="w-3.5 h-3.5" /> Top
            </button>
            <span className="text-[10px] font-mono text-ivory/35">
              © {new Date().getFullYear()} Manar Elabsi. All rights reserved.
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}

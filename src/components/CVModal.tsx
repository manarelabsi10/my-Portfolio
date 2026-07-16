import { motion, AnimatePresence } from "motion/react";
import { X, Download, Mail, Phone, Github, Linkedin, MapPin, GraduationCap, Briefcase, Code2, Cpu, FileText } from "lucide-react";

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDownload: () => void;
}

export default function CVModal({ isOpen, onClose, onDownload }: CVModalProps) {
  // Prevent scroll when modal is open
  if (typeof window !== "undefined") {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }

  const cvDetails = {
    name: "Manar Samir Mohamed Elabsi",
    title: "Software Engineer",
    contacts: {
      email: "manarelabsi395@gmail.com",
      phone: "+20 106 345 4006",
      github: "github.com/manarelabsi10",
      linkedin: "linkedin.com/in/manarelabsi",
      location: "Egypt",
    },
    summary:
      "Motivated Software Engineer with hands on experience specializing in Angular and modern front-end development. Skilled in building responsive, dynamic web applications using HTML5, CSS3, JavaScript, and TypeScript, with experience in RESTful API integration and version control using Git. Currently pursuing a master’s degree in AI-Driven Software Engineering at Queen's University, combining front-end development expertise with advanced AI techniques. Possess practical understanding and experience in DevOps, Linux System Administration, and Cloud Computing, including experience with AWS, Docker, Kubernetes, Terraform, Ansible, and CI/CD pipelines. Passionate about developing clean, maintainable, and scalable software solutions while bridging modern AI technologies with production-ready software systems.",
    education: [
      {
        degree: "M.Sc. in AI Driven Software Engineering",
        institution: "Queen's University, Canada",
        period: "2025 - present",
      },
      {
        degree: "B.Sc. in Computer and Artificial Intelligence",
        institution: "Benha University",
        period: "2020-2024",
        details: "Major: Computer Science",
      }
    ],
    experience: [
      {
        role: "NVIDIA - Digilians | Fundamentals of Deep Learning",
        period: "2026",
        bullets: [
          "Completed a hands-on training program covering Deep Learning fundamentals, Neural Networks, and modern AI techniques.",
          "Gained practical understanding of how deep learning models are built and applied to real-world problems."
        ]
      },
      {
        role: "Route IT Training Centre",
        period: "Sep 2024 – Feb 2025",
        bullets: [
          "Built responsive and well-structured static websites using HTML5, CSS3, and Bootstrap through hands-on training.",
          "Created interactive and dynamic user interfaces using JavaScript (ES6+).",
          "Developed scalable and modular front-end applications with Angular and TypeScript.",
          "Designed responsive user interfaces using Tailwind CSS and SASS while applying modern styling practices.",
          "Utilized Git and GitHub for version control, including branching, merging, and collaborative development workflows.",
          "Delivered multiple front-end projects following responsive design, clean code principles, and modern web development best practices."
        ]
      },
      {
        role: "Information Technology Institute (ITI)",
        period: "July 2023 – Sep 2023",
        bullets: [
          "Front-end React.js"
        ]
      }
    ],
    projects: [
      {
        title: "CI CD pipelines & Gitops Deployment",
        links: {
          cicd: "https://github.com/manarelabsi10",
          gitops: "https://github.com/manarelabsi10"
        },
        bullets: [
          "Collaborated with a team of 4 engineers to build a full CI/CD pipeline using Gitea Actions with 6 automated jobs: linting (Ruff), type-checking (MyPy), testing (Pytest), Docker multi-stage build & push, and SBOM generation (Syft/SPDX), achieving 92% test coverage.",
          "Led Argo CD application setup and implemented canary deployment via Argo Rollouts with a 5step progressive rollout strategy (20%→40%→60%→80%→100%) with 30-second pause intervals, ensuring zero-downtime releases.",
          "Configured Kustomize production overlays with resource limits (1000m CPU, 1Gi memory) and implemented self-healing automated sync via Argo CD.",
          "Integrated Prometheus Service Monitor scraping metrics every 15 seconds and built a Grafana dashboard with 4 real-time panels: Request Rate, Error Rate (5xx), Prediction Latency (p50/p95/p99), and Resource Usage per pod."
        ]
      },
      {
        title: "AI Student Assistant",
        links: {
          github: "https://github.com/manarelabsi10",
          demo: "https://github.com/manarelabsi10"
        },
        bullets: [
          "Designed and built a RAG-based AI Study Assistant using Meta-Llama-3-8B-Instruct as the base LLM, Chroma DB as vector database, and Stream lit for the web interface.",
          "Implemented a 3-layer RAG architecture supporting PDF/TXT lecture note ingestion with semantic search and context aware Q&A to reduce student study time.",
          "Evaluated system accuracy using Squad 2.0 benchmark dataset to minimize hallucinations and improve answer reliability.",
          "Containerized with Docker and deployed on Hugging Face Spaces for cloud accessibility."
        ]
      },
      {
        title: "Learning Platform Demo",
        links: {
          github: "https://github.com/manarelabsi10"
        },
        bullets: [
          "Designed and deployed a 3-tier containerized learning platform (React.js, FastAPI, PostgreSQL) orchestrated with Kubernetes.",
          "Configured Kubernetes services: Node Port for frontend & backend exposure, ClusterIP for internal only database access.",
          "Implemented full CRUD operations across the full stack with a RESTful API and managed all Kubernetes manifests."
        ]
      },
      {
        title: "CRUD System",
        links: {
          github: "https://github.com/manarelabsi10"
        },
        bullets: [
          "Built a fully operational CRUD system with responsive design for optimized user experience.",
          "Integrated local Storage to store data across sessions and used Regex Expressions for input validation."
        ]
      },
      {
        title: "Daniel's",
        links: {
          github: "https://github.com/manarelabsi10"
        },
        bullets: [
          "Developed a dynamic personal portfolio using HTML, CSS, Bootstrap, and JavaScript for interactive features.",
          "Designed the layout and organized content into intuitive sections for better user experience."
        ]
      },
      {
        title: "Mealify",
        links: {
          github: "https://github.com/manarelabsi10"
        },
        bullets: [
          "Developed an interactive layout to help users explore meal planning and recipes efficiently.",
          "Implemented responsive design techniques to ensure compatibility across devices."
        ]
      },
      {
        title: "Fokir",
        links: {
          github: "https://github.com/manarelabsi10"
        },
        bullets: [
          "Designed and developed the website layout and structure using HTML and CSS.",
          "Focused on creating a clean, user-friendly design to represent the website's purpose effectively."
        ]
      }
    ],
    skills: [
      { category: "DevOps & Infrastructure", items: ["Docker", "Kubernetes", "Terraform", "Ansible", "CI/CD Pipelines", "Argo CD", "Argo Rollouts", "Prometheus", "Grafana"] },
      { category: "AI & Machine Learning", items: ["Python", "Deep Learning", "Neural Networks", "Generative AI", "Streamlit"] },
      { category: "AI Technologies", items: ["Large Language Models (LLMs)", "Generative AI", "Retrieval Augmented Generation (RAG)", "AI Agents", "Prompt Engineering", "ChromaDB", "Hugging Face"] },
      { category: "Cloud Computing", items: ["Amazon Web Services", "Cloud Infrastructure", "Services (AWS Cloud Practitioner)"] },
      { category: "Front-End Development", items: ["HTML5", "JavaScript (ES6+)", "TypeScript", "Angular", "React.js"] },
      { category: "UI Frameworks & Styling", items: ["CSS3", "Tailwind CSS", "Bootstrap", "SASS", "Angular Material"] },
      { category: "System Administration", items: ["Linux System Administrator"] },
      { category: "Tools", items: ["Git", "GitHub", "Hugging face"] }
    ]
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-10">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark-brown/40 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="relative bg-white border border-warm-border/60 rounded-[24px] sm:rounded-[32px] shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden z-10"
          >
            {/* Header: Clean, only close button, no download button */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-warm-border/30 bg-soft-beige/25">
              <div className="flex items-center gap-2">
                <span className="text-[10px] sm:text-xs font-mono font-bold text-mocha uppercase tracking-widest">Document Viewer</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-secondary-text hover:text-dark-brown bg-white border border-warm-border/40 hover:border-warm-border rounded-full transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Document Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 bg-ivory/10 selection:bg-caramel/10">
              {/* Paper Layout */}
              <div className="border border-warm-border/40 rounded-xl sm:rounded-2xl bg-white p-5 sm:p-10 shadow-xs space-y-6 sm:space-y-8 font-sans">
                
                {/* CV Personal Info Header */}
                <div className="text-center pb-6 border-b border-warm-border/30 space-y-4">
                  <div className="space-y-1">
                    <h1 className="text-3xl sm:text-4xl font-serif text-dark-brown font-semibold tracking-tight">{cvDetails.name}</h1>
                    <p className="text-sm sm:text-base font-serif italic text-caramel tracking-wide">{cvDetails.title}</p>
                  </div>
                  
                  {/* Contacts Grid */}
                  <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-xs text-secondary-text font-mono">
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-mocha" />
                      <a href={`mailto:${cvDetails.contacts.email}`} className="hover:text-caramel transition-colors">{cvDetails.contacts.email}</a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-mocha" />
                      <span>{cvDetails.contacts.phone}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Github className="w-3.5 h-3.5 text-mocha" />
                      <a href={`https://${cvDetails.contacts.github}`} target="_blank" rel="noreferrer" className="hover:text-caramel transition-colors">{cvDetails.contacts.github}</a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Linkedin className="w-3.5 h-3.5 text-mocha" />
                      <a href={`https://${cvDetails.contacts.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-caramel transition-colors">{cvDetails.contacts.linkedin}</a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-mocha" />
                      <span>{cvDetails.contacts.location}</span>
                    </div>
                  </div>
                </div>

                {/* Summary Section */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono font-bold text-mocha tracking-widest uppercase border-b border-warm-border/20 pb-1">
                    Summary
                  </h3>
                  <p className="text-xs sm:text-sm text-secondary-text font-light leading-relaxed text-justify">
                    {cvDetails.summary}
                  </p>
                </div>

                {/* Education Section */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold text-mocha tracking-widest uppercase border-b border-warm-border/20 pb-1 flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-caramel" /> Education
                  </h3>
                  <div className="space-y-4">
                    {cvDetails.education.map((edu, idx) => (
                      <div key={idx} className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-1">
                        <div>
                          <h4 className="text-sm font-bold text-dark-brown">
                            • {edu.degree}
                          </h4>
                          <p className="text-xs text-secondary-text pl-3 italic">
                            {edu.institution}{edu.details ? ` | ${edu.details}` : ""}
                          </p>
                        </div>
                        <span className="text-xs text-caramel font-mono font-medium whitespace-nowrap pl-3 sm:pl-0">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Internship & Work Experience Section */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold text-mocha tracking-widest uppercase border-b border-warm-border/20 pb-1 flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-caramel" /> Internship & Work Experience
                  </h3>
                  <div className="space-y-5">
                    {cvDetails.experience.map((exp, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-1">
                          <h4 className="text-sm font-bold text-dark-brown">
                            ▪ {exp.role}
                          </h4>
                          <span className="text-xs text-caramel font-mono font-medium whitespace-nowrap pl-4 sm:pl-0">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="list-disc list-outside pl-5 space-y-1">
                          {exp.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="text-xs text-secondary-text font-light leading-relaxed">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Projects Section */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold text-mocha tracking-widest uppercase border-b border-warm-border/20 pb-1 flex items-center gap-1.5">
                    <Code2 className="w-4 h-4 text-caramel" /> Projects
                  </h3>
                  <div className="space-y-5">
                    {cvDetails.projects.map((proj, idx) => (
                      <div key={idx} className="space-y-1.5">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-baseline gap-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                            <h4 className="text-sm font-bold text-dark-brown">
                              ▪ {proj.title}
                            </h4>
                            <div className="flex gap-2 text-[10px] font-mono text-caramel">
                              {proj.links.cicd && <a href={proj.links.cicd} target="_blank" rel="noreferrer" className="hover:underline">View cicd repo</a>}
                              {proj.links.gitops && <span className="text-warm-border">|</span>}
                              {proj.links.gitops && <a href={proj.links.gitops} target="_blank" rel="noreferrer" className="hover:underline">View gitops repo</a>}
                              {proj.links.github && <a href={proj.links.github} target="_blank" rel="noreferrer" className="hover:underline">View GitHub</a>}
                              {proj.links.demo && <span className="text-warm-border">|</span>}
                              {proj.links.demo && <a href={proj.links.demo} target="_blank" rel="noreferrer" className="hover:underline">View demo</a>}
                            </div>
                          </div>
                        </div>
                        <ul className="list-disc list-outside pl-5 space-y-1">
                          {proj.bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="text-xs text-secondary-text font-light leading-relaxed">
                              {bullet}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Skills Section */}
                <div className="space-y-3">
                  <h3 className="text-xs font-mono font-bold text-mocha tracking-widest uppercase border-b border-warm-border/20 pb-1 flex items-center gap-1.5">
                    <Cpu className="w-4 h-4 text-caramel" /> Skills
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3">
                    {cvDetails.skills.map((skillGroup, idx) => (
                      <div key={idx} className="text-xs leading-relaxed">
                        <span className="font-bold text-dark-brown">▪ {skillGroup.category}: </span>
                        <span className="text-secondary-text font-light">{skillGroup.items.join(", ")}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* References Section */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono font-bold text-mocha tracking-widest uppercase border-b border-warm-border/20 pb-1">
                    References
                  </h3>
                  <p className="text-xs text-secondary-text font-light italic">
                    References available upon request.
                  </p>
                </div>

              </div>
            </div>

            {/* Footer: Contains exactly one centered or clean download button, no unneeded text */}
            <div className="px-6 py-4 border-t border-warm-border/30 bg-soft-beige/25 flex justify-center items-center">
              <button
                onClick={onDownload}
                className="w-full sm:w-auto px-6 py-3 bg-mocha hover:bg-caramel text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-md active:translate-y-px"
              >
                <Download className="w-4 h-4" /> Download CV (PDF)
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

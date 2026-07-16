import { motion } from "motion/react";
import { GraduationCap, Award, BookOpen, Calendar, CheckCircle2 } from "lucide-react";

export default function Credentials() {
  const educationItems = [
    {
      degree: "B.S. in Computer Science",
      institution: "State University",
      period: "2019 — 2023",
      description: "Specialized in Artificial Intelligence and Software Engineering. Graduated with Honors. Core curriculum focused on Neural Networks, Distributed Systems, Advanced Data Structures, and Software Architecture.",
      highlights: ["Specialization in AI Systems", "Outstanding Capstone Project: RAG Pipeline System"]
    },
    {
      degree: "Specialized AI & DevOps Advanced Training",
      institution: "Tech Institute & Cloud Academy",
      period: "2023 — 2024",
      description: "Rigorous professional curriculum covering high-frequency machine learning pipelines, cloud-native deployments, Kubernetes clustering, and modern front-end layout engines.",
      highlights: ["GKE Cluster Management", "Large Language Model Fine-tuning"]
    }
  ];

  const certificateItems = [
    {
      title: "Google Cloud Professional Machine Learning Engineer",
      issuer: "Google Cloud",
      date: "Verified 2025",
      description: "Validates ability to design, build, and productionize scalable ML models on GCP with robust CI/CD, data engineering, and system monitoring.",
      credentialId: "GCP-MLE-99281"
    },
    {
      title: "AWS Certified Solutions Architect – Professional",
      issuer: "Amazon Web Services",
      date: "Verified 2024",
      description: "Validates advanced technical skills and experience in designing distributed applications and systems on the highly resilient AWS platform.",
      credentialId: "AWS-SAP-88390"
    },
    {
      title: "Generative AI with Large Language Models",
      issuer: "DeepLearning.AI",
      date: "Verified 2024",
      description: "Deep dive into RAG systems, model fine-tuning methodologies (LoRA, QLoRA), tokenization strategies, and multi-agent systems orchestration.",
      credentialId: "DL-GENAI-4482"
    }
  ];

  return (
    <section className="py-20 px-6 max-w-[1200px] mx-auto relative z-10">
      {/* Divider */}
      <div className="absolute top-0 left-6 right-6 h-px bg-warm-border/30" />

      {/* Grid Layout for Education and Certificates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-[1100px] mx-auto pt-16">
        
        {/* Left Column: Education */}
        <div id="education" className="scroll-mt-28 space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <GraduationCap className="w-5 h-5 text-mocha" />
              <span className="text-[10px] font-mono font-bold text-mocha uppercase tracking-widest">Academic Foundations</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-serif font-light text-dark-brown">
              My <span className="italic font-normal text-caramel">Education</span>
            </h3>
            <p className="text-xs text-secondary-text font-light max-w-md leading-relaxed">
              Structured academic roots combining foundational computer science paradigms with specialized modern artificial intelligence pathways.
            </p>
          </div>

          <div className="space-y-6">
            {educationItems.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white/45 backdrop-blur-md border border-warm-border/50 rounded-[28px] p-6 md:p-8 shadow-xs hover:shadow-md hover:border-caramel/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-3 flex-wrap border-b border-warm-border/30 pb-4 mb-4">
                  <div>
                    <h4 className="text-base font-semibold text-dark-brown font-sans">{edu.degree}</h4>
                    <p className="text-xs text-caramel font-mono font-bold mt-1">{edu.institution}</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-white/60 border border-warm-border/45 px-3 py-1.5 rounded-full text-secondary-text flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" /> {edu.period}
                  </span>
                </div>
                
                <p className="text-xs text-secondary-text font-light leading-relaxed mb-4">
                  {edu.description}
                </p>

                <div className="space-y-2 pt-1 border-t border-warm-border/20">
                  {edu.highlights.map((highlight, hIdx) => (
                    <div key={hIdx} className="flex items-center gap-2 text-xs text-dark-brown/90 font-light">
                      <CheckCircle2 className="w-3.5 h-3.5 text-caramel shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Certificates */}
        <div id="certificates" className="scroll-mt-28 space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <Award className="w-5 h-5 text-mocha" />
              <span className="text-[10px] font-mono font-bold text-mocha uppercase tracking-widest">Global Standards</span>
            </div>
            <h3 className="text-3xl md:text-4xl font-serif font-light text-dark-brown">
              Professional <span className="italic font-normal text-caramel">Certificates</span>
            </h3>
            <p className="text-xs text-secondary-text font-light max-w-md leading-relaxed">
              Verified certifications from global technology authorities confirming specialized competence in AI, ML development, and Cloud Architecture.
            </p>
          </div>

          <div className="space-y-6">
            {certificateItems.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white/45 backdrop-blur-md border border-warm-border/50 rounded-[28px] p-6 md:p-8 shadow-xs hover:shadow-md hover:border-caramel/40 transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-3 flex-wrap border-b border-warm-border/30 pb-4 mb-4">
                  <div>
                    <h4 className="text-base font-semibold text-dark-brown font-sans">{cert.title}</h4>
                    <p className="text-xs text-caramel font-mono font-bold mt-1">{cert.issuer}</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-white/60 border border-warm-border/45 px-3 py-1.5 rounded-full text-secondary-text flex items-center gap-1.5">
                    <BookOpen className="w-3 h-3" /> {cert.date}
                  </span>
                </div>
                
                <p className="text-xs text-secondary-text font-light leading-relaxed mb-4">
                  {cert.description}
                </p>

                <div className="flex items-center justify-between text-[9px] font-mono text-secondary-text/60 pt-2 border-t border-warm-border/20">
                  <span>ID: {cert.credentialId}</span>
                  <span className="text-caramel font-bold">Verified Status ●</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

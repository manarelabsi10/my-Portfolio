import { useState } from "react";
import { motion } from "motion/react";
import CVModal from "./CVModal";

const avatarImg = "/src/assets/images/7d1305f1-63ed-473b-8c15-0bd5139e36d2.png";

interface HeroProps {
  onDownloadCV: () => void;
}

export default function Hero({ onDownloadCV }: HeroProps) {
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden px-6 pt-24 pb-16">
      {/* Background Animated Luxury Blobs */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[450px] h-[450px] bg-caramel/15 rounded-full filter blur-[100px] animate-blob" />
        <div className="absolute bottom-[5%] right-[5%] w-[550px] h-[550px] bg-gold/15 rounded-full filter blur-[120px] animate-blob [animation-delay:2.5s]" />
      </div>

      <div className="max-w-[1100px] w-full mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Premium Headline & Introduction */}
        <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left order-1 lg:order-1">
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-5xl md:text-6xl font-serif font-light tracking-tight text-dark-brown leading-none"
            >
              Manar Samir Elabsi
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-xs uppercase tracking-[0.4em] font-bold text-caramel"
            >
              AI • Front-End • DevOps
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              className="text-2xl md:text-3xl lg:text-[40px] font-serif font-light tracking-tight text-secondary-text leading-tight pt-1"
            >
              Building <span className="italic font-normal text-caramel">Intelligent Software</span> with Modern Engineering.
            </motion.h2>
          </div>

          <div className="space-y-4">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
              className="text-sm md:text-base text-secondary-text font-light max-w-xl leading-relaxed"
            >
              I build scalable software solutions by combining Artificial Intelligence, modern Front-End development, and DevOps practices.
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
              className="text-sm md:text-base text-secondary-text font-light max-w-xl leading-relaxed"
            >
              With a background in Angular, Generative AI, Cloud technologies, and software engineering, I create intelligent applications that deliver practical solutions and seamless user experiences.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
            className="pt-3 w-full sm:w-auto"
          >
            <button
              onClick={() => setIsCVModalOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-mocha text-white text-xs uppercase tracking-widest font-bold shadow-md hover:bg-dark-brown hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 text-center cursor-pointer transition-all duration-300"
            >
              View My CV
            </button>
          </motion.div>
        </div>

        {/* Right Column: Premium Illustrated Avatar inside a soft circular shape with gentle float */}
        <div className="lg:col-span-5 relative w-full flex items-center justify-center order-2 lg:order-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="relative w-full max-w-[320px] sm:max-w-[400px] md:max-w-[420px] aspect-square flex items-center justify-center"
          >
            {/* Floating Container */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full border-[5px] border-white/90 bg-soft-beige/75 p-0.5 shadow-xl overflow-hidden flex items-center justify-center ring-8 ring-caramel/10 group hover:border-caramel/30 transition-colors duration-500"
            >
              {/* Subtle tech background gradient */}
              <div className="absolute inset-0 bg-gradient-to-tr from-caramel/15 to-gold/10 mix-blend-multiply opacity-50 z-0" />
              
              {/* Neural network decorative lines */}
              <svg className="absolute inset-0 w-full h-full text-mocha/10 pointer-events-none stroke-current stroke-1 z-10" viewBox="0 0 100 100">
                <circle cx="25" cy="30" r="1.2" />
                <circle cx="75" cy="35" r="1.2" />
                <circle cx="45" cy="75" r="1.2" />
                <line x1="25" y1="30" x2="45" y2="75" strokeDasharray="3,3" />
                <line x1="75" y1="35" x2="45" y2="75" strokeDasharray="3,3" />
                <line x1="25" y1="30" x2="75" y2="35" strokeDasharray="3,3" />
              </svg>

              {/* The Actual AI Generated Illustration */}
              <img
                src={avatarImg}
                alt="Manar Samir Elabsi - Illustrated Avatar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover rounded-full relative z-20 scale-100 group-hover:scale-105 transition-transform duration-700 select-none"
              />
            </motion.div>

            {/* Glowing halo scale in background */}
            <div className="absolute inset-0 bg-gradient-to-tr from-caramel/15 to-gold/10 rounded-full filter blur-2xl scale-105 -z-10 animate-pulse [animation-duration:6s]" />
          </motion.div>
        </div>
      </div>

      {/* CV Modal Viewer */}
      <CVModal
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
        onDownload={onDownloadCV}
      />
    </section>
  );
}

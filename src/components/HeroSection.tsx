import profileImg from "@/assets/profile-photo.jpeg";
import { Mail, Linkedin, ArrowDown, Github } from "lucide-react";
import { motion } from "framer-motion";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 right-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.05, 0.1, 0.05] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-20 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]"
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(hsl(220_13%_91%/0.5)_1px,transparent_1px),linear-gradient(90deg,hsl(220_13%_91%/0.5)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="h-px w-12 bg-gradient-to-r from-primary to-transparent" />
              <p className="text-xs font-semibold text-primary tracking-[0.3em] uppercase">
                Researcher · Founder · Bioengineer
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="text-6xl md:text-7xl lg:text-8xl font-bold text-foreground leading-[0.95] mb-8"
            >
              Eunchan
              <br />
              <span className="text-gradient">Hwang</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-md mb-10"
            >
              Building 3D-printed prosthetics for underserved communities.
              Researching at the intersection of biomedical engineering and AI/ML
              at Stanford, AHRI, and YCRG.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href="mailto:eunchanh325@gmail.com"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:shadow-[0_0_30px_-5px_hsl(215_50%_45%/0.3)] transition-all duration-300"
              >
                <Mail size={16} /> Get in Touch
                <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </a>
              <a
                href="/Eunchan_Hwang_Resume_CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-border text-foreground rounded-full text-sm font-medium hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                📄 View CV
              </a>
              <a
                href="https://www.linkedin.com/in/eunchan-hwang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-border text-foreground rounded-full text-sm font-medium hover:border-primary/50 hover:text-primary transition-all duration-300"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="flex gap-10 mt-14 pt-8 border-t border-border/50"
            >
              {[
                { num: "150+", label: "Prosthetics Made" },
                { num: "5", label: "Hospital Partners" },
                { num: "3", label: "Research Labs" },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-display teboldient">{stat.num}</p>
                  <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:flex justify-center"
          >
            <div className="relative">
              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-6 rounded-full border border-dashed border-primary/20"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-12 rounded-full border border-dashed border-border/30"
              />
              <div className="w-72 h-72 md:w-80 md:h-80 rounded-full overflow-hidden ring-2 ring-primary/30 glow">
                <img
                  src={profileImg}
                  alt="Eunchan Hwang"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              {/* Floating badge */}
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-4 -right-4 glass border border-border/50 rounded-2xl px-4 py-2.5"
              >
                <p className="text-xs font-medium text-primary">🧪 Stanford SCi3</p>
              </motion.div>
              <motion.div
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-2 -left-6 glass border border-border/50 rounded-2xl px-4 py-2.5"
              >
                <p className="text-xs font-medium text-primary">🦾 3D CURE</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-muted-foreground/40 hover:text-muted-foreground transition-colors"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ArrowDown size={14} />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default HeroSection;

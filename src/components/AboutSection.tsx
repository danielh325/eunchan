import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  "Python (NumPy, TensorFlow, PyTorch)",
  "Java", "JavaScript/React", "PHP", "SQL", "HTML/CSS",
  "3D CAD (Fusion 360, Meshmixer, Tinkercad)",
  "Additive Manufacturing (UltiMaker Cura, MakerBot, Bambu Lab)",
  "Bibliometrics", "Data Analysis", "AI/ML", "Computer Vision",
  "Wolfram Language", "DICOM Imaging"
];
const languages = ["Korean (Native)", "English (Native)", "Amharic (Elementary)", "Spanish (Elementary)"];

const FadeInWhenVisible = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <FadeInWhenVisible>
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-semibold text-primary tracking-[0.3em] uppercase">01</span>
            <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16">
            About <span className="text-gradient">Me</span>
          </h2>
        </FadeInWhenVisible>

        <div className="grid md:grid-cols-5 gap-16">
          <div className="md:col-span-3">
            <FadeInWhenVisible delay={0.1}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I'm a student at the International Community School of Addis Ababa pursuing an IB Diploma (Class of 2026).
                SAT: 1540 | IB HL: Math AA, Physics, Computer Science, Economics | AP Calculus AB/BC (5).
              </p>
            </FadeInWhenVisible>
            <FadeInWhenVisible delay={0.2}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                As the founder of <span className="text-primary font-medium">3D CURE</span>, I've designed and manufactured 70+
                3D-printed prosthetics, braces, casts, and surgical devices for patients and refugees in Ethiopia — executing MOUs with
                5 hospitals & 2 med-tech firms, and partnering with NGO Dumari to raise $2,000+.
              </p>
            </FadeInWhenVisible>
            <FadeInWhenVisible delay={0.3}>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                I've completed research fellowships at Stanford's SCi3 center (Best Presentation awardee), the Armauer Hansen Research Institute,
                and the Wolfram Summer Research Program (&lt;8% acceptance). I'm currently publishing 3 research papers on AI-based malaria forecasting,
                TB diagnosis domain generalization, and 3D-printing in healthcare.
              </p>
            </FadeInWhenVisible>
            <FadeInWhenVisible delay={0.35}>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Beyond research, I co-founded <span className="text-primary font-medium">Developers Ethiopia Inc.</span>, collaborating with
                Camara Education to develop AI-integrated smart textbooks impacting 200+ schools and 6,000+ students.
              </p>
            </FadeInWhenVisible>
          </div>

          <div className="md:col-span-2 space-y-10">
            <FadeInWhenVisible delay={0.2}>
              <div>
                <h3 className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-5">Technical Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s, i) => (
                    <motion.span
                      key={s}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.4 + i * 0.03, duration: 0.4 }}
                      className="px-3 py-1.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-full border border-border/50 hover:border-primary/30 hover:text-primary transition-all duration-300"
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.3}>
              <div>
                <h3 className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-5">Languages</h3>
                <div className="flex flex-wrap gap-2">
                  {languages.map((l) => (
                    <span key={l} className="px-3 py-1.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-full border border-border/50">
                      {l}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInWhenVisible>

            <FadeInWhenVisible delay={0.4}>
              <div>
                <h3 className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-5">Education</h3>
                <div className="space-y-3">
                  {[
                    "ICS Addis Ababa — IB Diploma (2023–2026)",
                    "ASU Dual Enrollment — CHM114",
                    "Oxford Saïd — AI & Digital Transformation",
                    "Stanford Code in Place",
                    "Harvard CS50",
                    "MIT BWSI Online",
                  ].map((ed) => (
                    <p key={ed} className="text-sm text-muted-foreground pl-4 border-l-2 border-border hover:border-primary/50 transition-colors">
                      {ed}
                    </p>
                  ))}
                </div>
              </div>
            </FadeInWhenVisible>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Star, Trophy } from "lucide-react";

const awards = [
  { title: "Stanford SCi3 Fellowship — Best Presentation", year: "2025", icon: Trophy },
  { title: "IRIS NextGen Scholar — Top 10 globally (only CS awardee, 500+ applicants)", year: "2025", icon: Star },
  { title: "BeChangeMaker — Top 30 globally (health-tech & education)", year: "2025", icon: Award },
  { title: "LaunchX Global Social Impact Award — Finalist (Top 10/700+)", year: "2025", icon: Trophy },
  { title: "AwardX East Africa — 3rd Place (500+ applications)", year: "2024", icon: Award },
  { title: "Rice 360° Institute — Research Accepted & Presented", year: "2025", icon: Star },
  { title: "Wolfram Tech Conference — Research Accepted & Presented", year: "2025", icon: Star },
  { title: "ISSEA STEAM — Gold (Math), Silver (Robotics/Engineering), MVP", year: "2023–2024", icon: Trophy },
  { title: "Harvard Model United Nations — Outstanding Delegate (Top 1%)", year: "2023", icon: Award },
  { title: "Teens in AI IWD SDG UK Techathon — 1st Place", year: "2024", icon: Trophy },
  { title: "Waterloo Cayley Contest — Distinction (Top 25%)", year: "2024", icon: Award },
];

const fellowships = [
  "IB Global Fund Youth Ambassador (2024–2025)",
  "Awareness 360 Fellow (2025)",
  "VentureEd Fellow (2025)",
  "LaunchX Fellow (2025)",
  "Yale Entrepreneurial Society High School Fellow (2026)",
];

const publications = [
  "AI-based malaria forecasting using satellite data (Oxford)",
  "Domain Generalization of TB diagnosis on Chest X-rays using MixStyle & Augmentation (Cornell, presented at Stanford)",
  "3D-printing technology for medical equipment manufacturing (IJHSR/IYRC/SSRN)",
];

const AwardsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="awards" className="py-32 relative noise" ref={ref}>
      <div className="absolute inset-0 bg-secondary/30" />
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="text-xs font-semibold text-primary tracking-[0.3em] uppercase">04</span>
            <div className="h-px flex-1 max-w-[60px] bg-primary/30" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-16">
            Awards & <span className="text-gradient">Publications</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Awards */}
          <div>
            <h3 className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-6">Awards & Honors</h3>
            <div className="space-y-4">
              {awards.map((award, i) => {
                const Icon = award.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    className="group flex items-start gap-3 p-3 rounded-xl hover:bg-card border border-transparent hover:border-border/50 transition-all"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                      <Icon size={14} className="text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground leading-snug">{award.title}</p>
                      <p className="text-xs text-muted-foreground mt-0.5 font-mono">{award.year}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="space-y-12">
            {/* Publications */}
            <div>
              <h3 className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-6">Publications (In Progress)</h3>
              <div className="space-y-3">
                {publications.map((pub, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                    className="text-sm text-muted-foreground pl-4 border-l-2 border-primary/30 hover:border-primary transition-colors leading-relaxed"
                  >
                    {pub}
                  </motion.p>
                ))}
              </div>
            </div>

            {/* Fellowships */}
            <div>
              <h3 className="text-xs font-semibold text-primary uppercase tracking-[0.2em] mb-6">Fellowships</h3>
              <div className="flex flex-wrap gap-2">
                {fellowships.map((f, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
                    className="px-3 py-1.5 bg-card text-secondary-foreground text-xs font-medium rounded-full border border-border/50 hover:border-primary/30 hover:text-primary transition-all duration-300"
                  >
                    {f}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;

import { Mail, Linkedin, Phone, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="text-xs font-semibold text-primary tracking-[0.3em] uppercase">04</span>
            <div className="h-px w-[60px] bg-primary/30" />
          </div>
          <h2 className="text-5xl md:text-7xl font-display text-foreground mb-6">
            Let's <span className="text-gradient italic">Connect</span>
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-14 text-lg">
            I'm always open to research collaborations, social impact initiatives,
            and conversations about biomedical engineering & AI.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="mailto:eunchanh325@gmail.com"
            className="group inline-flex items-center gap-3 px-8 py-4 bg-primary text-primary-foreground rounded-full text-sm font-semibold hover:shadow-[0_0_40px_-5px_hsl(45_100%_60%/0.4)] transition-all duration-300"
          >
            <Mail size={18} />
            eunchanh325@gmail.com
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href="https://www.linkedin.com/in/eunchan-hwang"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-8 py-4 border border-border/50 text-foreground rounded-full text-sm font-medium hover:border-primary/50 transition-all duration-300"
          >
            <Linkedin size={18} />
            LinkedIn
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            href="tel:+251905956758"
            className="group inline-flex items-center gap-3 px-8 py-4 border border-border/50 text-foreground rounded-full text-sm font-medium hover:border-primary/50 transition-all duration-300"
          >
            <Phone size={18} />
            +251 90 595 6758
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

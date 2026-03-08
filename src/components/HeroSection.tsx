import profileImg from "@/assets/profile-photo.jpeg";
import { Mail, Linkedin, ArrowDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center pt-16 relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl -translate-y-1/3 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3" />

      <div className="max-w-5xl mx-auto px-6 w-full grid md:grid-cols-5 gap-16 items-center relative z-10">
        <div className="md:col-span-3 order-2 md:order-1">
          <div className="flex items-center gap-2 mb-6">
            <div className="h-px w-8 bg-accent" />
            <p className="text-xs font-semibold text-accent tracking-[0.25em] uppercase">
              Researcher · Founder · Bioengineer
            </p>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-foreground leading-[1.05] mb-6">
            Eunchan
            <br />
            <span className="text-accent">Hwang</span>
          </h1>
          <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-lg mb-10">
            Building 3D-printed prosthetics for underserved communities.
            Researching at the intersection of biomedical engineering and AI/ML
            at Stanford, AHRI, and YCRG.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="mailto:eunchanh325@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-full text-sm font-medium hover:opacity-90 transition-opacity shadow-sm"
            >
              <Mail size={16} /> Get in Touch
            </a>
            <a
              href="https://www.linkedin.com/in/eunchan-hwang"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground rounded-full text-sm font-medium hover:bg-secondary transition-colors"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>

        <div className="md:col-span-2 order-1 md:order-2 flex justify-center">
          <div className="relative">
            {/* Decorative ring */}
            <div className="absolute -inset-3 rounded-full border-2 border-accent/20" />
            <div className="w-56 h-56 md:w-72 md:h-72 rounded-full overflow-hidden bg-secondary ring-4 ring-background shadow-xl">
              <img
                src={profileImg}
                alt="Eunchan Hwang"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/50 hover:text-muted-foreground transition-colors animate-bounce"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
};

export default HeroSection;

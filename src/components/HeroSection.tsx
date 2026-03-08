import profileImg from "@/assets/profile-placeholder.png";
import { Mail, Linkedin } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">
        <div className="order-2 md:order-1">
          <p className="text-sm font-medium text-accent tracking-widest uppercase mb-3">
            Researcher · Founder · Bioengineer
          </p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-foreground leading-tight mb-6">
            Eunchan Hwang
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-8">
            ICS '26 — Building 3D-printed prosthetics for underserved communities. 
            Researching at the intersection of biomedical engineering and AI/ML at Stanford, AHRI, and YCRG.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="mailto:eunchanh325@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-primary-foreground rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Mail size={16} /> Get in Touch
            </a>
            <a
              href="https://www.linkedin.com/in/eunchan-hwang"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-border text-foreground rounded-md text-sm font-medium hover:bg-secondary transition-colors"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          </div>
        </div>
        <div className="order-1 md:order-2 flex justify-center">
          <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden bg-secondary">
            <img
              src={profileImg}
              alt="Eunchan Hwang"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

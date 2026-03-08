import { Mail, Linkedin, Phone } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-primary text-primary-foreground">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-display mb-4">Let's Connect</h2>
        <p className="text-primary-foreground/70 max-w-md mx-auto mb-10">
          I'm always open to research collaborations, social impact initiatives, 
          and conversations about biomedical engineering & AI.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="mailto:eunchanh325@gmail.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-foreground text-primary rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Mail size={16} /> eunchanh325@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/eunchan-hwang"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/30 text-primary-foreground rounded-md text-sm font-medium hover:bg-primary-foreground/10 transition-colors"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          <a
            href="tel:+251905956758"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary-foreground/30 text-primary-foreground rounded-md text-sm font-medium hover:bg-primary-foreground/10 transition-colors"
          >
            <Phone size={16} /> +251 90 595 6758
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

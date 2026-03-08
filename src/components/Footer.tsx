import { motion } from "framer-motion";

const Footer = () => (
  <footer className="py-10 border-t border-border/30">
    <div className="max-w-6xl mx-auto px-6">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
         <p className="text-lg font-bold text-foreground">
           Eunchan<span className="text-gradient"> H</span>
         </p>
        <p className="text-xs text-muted-foreground/50">
          © {new Date().getFullYear()} Eunchan Hwang — Built with passion.
        </p>
        <div className="flex gap-6">
          {["About", "Experience", "Projects", "Contact"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              className="text-xs text-muted-foreground/50 hover:text-primary transition-colors"
            >
              {l}
            </a>
          ))}
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;

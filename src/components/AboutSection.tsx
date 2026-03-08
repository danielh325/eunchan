const skills = ["Bibliometrics", "Data Analysis", "CAD", "3D Printing", "AI/ML", "Computer Vision", "Wolfram Language"];
const languages = ["Korean (Native)", "English (Native)", "Amharic", "Spanish"];

const AboutSection = () => {
  return (
    <section id="about" className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-display text-foreground mb-12">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I'm a student at the International Community School of Addis Ababa pursuing an IB Diploma (Class of 2026). 
              My work spans biomedical engineering, AI/ML research, and social entrepreneurship.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              As the founder of <span className="text-accent font-medium">3D CURE</span>, I've designed and manufactured 150+ 
              3D-printed prosthetics and medical devices for patients and refugees in Ethiopia — partnering with 
              5 hospitals and 2 medical companies.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I've completed research fellowships at Stanford's SCi3 center, the Armauer Hansen Research Institute, 
              and the Wolfram Summer Research Program. I'm passionate about using technology to create tangible impact 
              in underserved communities.
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-medium text-foreground uppercase tracking-widest mb-4">Skills</h3>
              <div className="flex flex-wrap gap-2">
                {skills.map((s) => (
                  <span key={s} className="px-3 py-1.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground uppercase tracking-widest mb-4">Languages</h3>
              <div className="flex flex-wrap gap-2">
                {languages.map((l) => (
                  <span key={l} className="px-3 py-1.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-full">
                    {l}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-foreground uppercase tracking-widest mb-4">Education</h3>
              <p className="text-sm text-muted-foreground">ICS Addis Ababa — IB Diploma (2023–2026)</p>
              <p className="text-sm text-muted-foreground">ASU Dual Enrollment — CHM114</p>
              <p className="text-sm text-muted-foreground">Oxford Saïd — AI & Digital Transformation</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/50 bg-background/50 backdrop-blur-sm pt-16 pb-8 relative z-10 overflow-hidden">
    {/* Decorative top glow */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-24 bg-primary/10 blur-[100px] pointer-events-none" />

    <div className="layout-container relative">
      <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-10 mb-12">
        <div className="flex flex-col items-center md:items-start gap-4 text-center md:text-left max-w-sm">
          <a href="#" className="font-black text-3xl tracking-tighter hover:opacity-80 transition-opacity">
            Vahid PP<span className="text-primary">.</span>
          </a>
          <p className="text-base text-muted-foreground leading-relaxed">
            A passionate Full-Stack Developer from Kerala, building clean and responsive web applications.
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
          <h4 className="font-semibold text-foreground tracking-wide uppercase text-sm">Connect</h4>
          <div className="flex gap-4">
            {[
              { icon: Github, href: "https://github.com/vaahd", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/vahidpp", label: "LinkedIn" },
              { icon: Mail, href: "mailto:vaahd890@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-surface/50 border border-border/50 flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 hover:border-primary/30 transition-all shadow-sm"
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-border/50 pt-8 flex justify-center">
        <p className="text-sm text-muted-foreground font-medium text-center">
          © {new Date().getFullYear()} Vahid PP. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;

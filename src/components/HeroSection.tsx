import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/vahid-portrait.jpg";

const HeroSection = () => (
  <section className="min-h-[100dvh] flex items-center section-padding pt-28 relative overflow-hidden">
    {/* Background ambient glow */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

    <div className="layout-container relative z-10">
      <div className="flex flex-col-reverse md:grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center md:text-left"
        >
          <motion.p
            className="font-mono text-sm md:text-base text-primary mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hi, my name is
          </motion.p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] mb-6">
            Vahid PP<span className="text-primary">.</span>
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-6 tracking-tight text-gradient-subtle">
            <span className="text-gradient">React & Python</span> Developer
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground/90 max-w-xl mx-auto md:mx-0 mb-10 leading-relaxed">
            BSc Computer Science graduate passionate about building modern web applications.
            I specialize in crafting intuitive frontends with React and robust backends with Python,
            always striving to write clean, maintainable code.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mb-10">
            <Button asChild size="lg" className="w-full sm:w-auto text-base h-12 px-8 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all rounded-full">
              <a href="#projects">View Projects</a>
            </Button>
            <Button variant="outline" size="lg" asChild className="w-full sm:w-auto text-base h-12 px-8 rounded-full border-primary/20 hover:bg-primary/5 hover:border-primary/50 transition-all">
              <a href="#contact">Contact Me</a>
            </Button>
          </div>

          <div className="flex justify-center md:justify-start gap-6">
            {[
              { icon: Github, href: "https://github.com/vaahd", label: "GitHub" },
              { icon: Linkedin, href: "https://www.linkedin.com/in/vahidpp", label: "LinkedIn" },
              { icon: Mail, href: "mailto:vaahd890@gmail.com", label: "Email" },
            ].map(({ icon: Icon, href, label }, i) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-2 hover:bg-surface rounded-full"
                aria-label={label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 + (i * 0.1) }}
                whileHover={{ y: -2 }}
              >
                <Icon size={22} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Portrait */}
        <motion.div
          className="flex justify-center md:justify-end"
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.2, type: "spring", stiffness: 100 }}
        >
          <div className="relative group">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-primary/30 to-accent/30 blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
            <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-96 lg:h-96 rounded-full p-2 bg-gradient-to-tr from-primary/50 to-accent/50">
              <div className="w-full h-full rounded-full overflow-hidden bg-background border-4 border-background">
                <img
                  src={portrait}
                  alt="Vahid - Full Stack Developer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex justify-center hidden md:flex"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
      >
        <a
          href="#about"
          className="p-3 text-muted-foreground hover:text-primary bg-surface/50 backdrop-blur-sm rounded-full border border-border/50 hover:border-primary/50 transition-all"
          aria-label="Scroll to About section"
        >
          <ArrowDown size={20} />
        </a>
      </motion.div>
    </div>
  </section>
);

export default HeroSection;

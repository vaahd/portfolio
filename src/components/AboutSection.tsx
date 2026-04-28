import { motion } from "framer-motion";
import { Code2, Database, Globe, GitBranch, FileCode, Server, Layout, Palette, Blocks, Cpu, Frame } from "lucide-react";

const skills = [
  { name: "React", icon: Code2 },
  { name: "Python", icon: Code2 },
  { name: "Django", icon: Server },
  { name: "Next.js", icon: Blocks },
  { name: "JavaScript", icon: FileCode },
  { name: "Tailwind CSS", icon: Palette },
  { name: "HTML/CSS", icon: Globe },
  { name: "Bootstrap", icon: Frame },
  { name: "REST APIs", icon: Cpu },
  { name: "Git", icon: GitBranch },
];

const timeline = [
  { year: "2025", title: "BSc Computer Science", desc: "Built a robust foundation in software engineering, algorithms, and system architecture through university studies." },
  { year: "2025", title: "Academic Project: SecureZone", desc: "Co-architected a real-time computer vision security protocol integrating YOLOv3 deep learning with a custom Django web dashboard alongside a peer." },
  { year: "2025", title: "Python Full-Stack Certification", desc: "Mastered end-to-end development in an intensive program, specializing in React, Next.js, Django, and RESTful APIs." },
  { year: "2025", title: "Tripzy AI Hackathon", desc: "Successfully developed and shipped an AI-powered travel planner under severe time constraints, highlighting strong product-thinking." },
  { year: "Present", title: "Live Enterprise Engineering", desc: "Currently developing production-ready systems, notably a comprehensive CRM integrating a decoupled React frontend and Python backend." },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } };

const AboutSection = () => (
  <section id="about" className="section-padding relative overflow-hidden">
    {/* Decorative background element */}
    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

    <div className="layout-container relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}>
        <h2 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">About Me</h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        {/* Bio */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}>
          <div className="prose prose-invert max-w-none">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-6">
              I am an adaptable and product-focused Full-Stack Developer with a foundational background in Computer Science.
              My technical journey is defined by a relentless drive to solve real-world problems—evidenced early on when I collaborated with a peer to build <span className="text-primary font-semibold">"SecureZone Sentinel"</span>, an AI-driven smart surveillance system integrating YOLOv3 computer vision with a Python web backend.
            </p>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-10">
              Thriving in fast-paced environments, I rapidly expanded my expertise through an intensive full-stack specialization, mastering <span className="text-foreground font-medium">React, Django, and scalable REST APIs</span>. Whether I am architecting a live Enterprise CRM from scratch or leading the frontend integration of AI APIs during a hackathon to build the <span className="text-primary font-semibold">"Tripzy"</span> travel planner, my core focus remains constant: delivering intuitive user experiences backed by resilient, robust backend systems.
            </p>
          </div>

          {/* Skills grid */}
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Code2 className="text-primary w-5 h-5" /> Tech Stack
          </h3>
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
          >
            {skills.map((s) => (
              <motion.div
                key={s.name}
                variants={item}
                className="flex items-center gap-3 bg-surface/50 backdrop-blur-sm rounded-xl px-4 py-3 border border-border/50 hover:border-primary/50 hover:bg-surface hover:-translate-y-1 transition-all shadow-sm group"
              >
                <s.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="text-sm font-medium">{s.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/10 rounded-full blur-[50px] pointer-events-none" />

          <h3 className="text-2xl font-bold mb-8">Journey</h3>
          <div className="relative border-l-2 border-primary/30 pl-8 space-y-10">
            {timeline.map((t, i) => (
              <motion.div
                key={t.year}
                className="relative group"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i }}
              >
                <div className="absolute -left-[41px] w-5 h-5 rounded-full bg-background border-4 border-primary group-hover:scale-125 group-hover:bg-primary transition-all duration-300 shadow-[0_0_10px_rgba(var(--primary),0.5)]" />
                <p className="font-mono text-sm font-semibold text-primary mb-2">{t.year}</p>
                <h4 className="text-lg font-bold mb-2 text-foreground group-hover:text-primary transition-colors">{t.title}</h4>
                <p className="text-base text-muted-foreground leading-relaxed">{t.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default AboutSection;

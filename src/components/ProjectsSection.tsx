import { motion } from "framer-motion";
import { Github, ExternalLink, Layout, ShieldCheck, ShoppingCart, Server, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "SecureZone Sentinel",
    desc: "An intelligent AI-based surveillance system utilizing YOLOv3 and OpenCV for real-time object detection. Features a scalable Python/Django backend connected to a responsive web dashboard for monitoring and activity control.",
    tech: ["Python", "YOLOv3", "OpenCV", "Django"],
    icon: ShieldCheck,
    github: "https://github.com/vaahd",
  },
  {
    title: "Live Enterprise CRM",
    desc: "A comprehensive customer relationship management system. Features robust lead, deal, and ticket management seamlessly connecting a responsive React dashboard with a scalable Python Backend via REST APIs.",
    tech: ["React", "Python", "Django", "Tailwind CSS"],
    icon: Layout,
    github: "https://github.com/vaahd",
    demo: "#",
  },
  {
    title: "Tripzy – AI Travel Planner",
    desc: "An AI-powered travel platform developed under strict hackathon time constraints. Tripzy simplifies complex itineraries through dynamic, personalized destination suggestions, significantly reducing trip research time by leveraging advanced AI APIs.",
    tech: ["React.js", "Tailwind CSS", "AI APIs"],
    icon: Bot,
    github: "https://github.com/vaahd",
  },
];

const ProjectsSection = () => (
  <section id="projects" className="section-padding bg-surface/30 relative">
    <div className="absolute left-0 top-1/4 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
    <div className="layout-container relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}>
        <h2 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">Featured Projects</h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group flex flex-col glass-card p-8 relative overflow-hidden card-hover"
          >
            {/* Subtle hover gradient background on card */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 group-hover:bg-primary/20 transition-all duration-300">
                  <p.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-bold text-xl group-hover:text-primary transition-colors">{p.title}</h3>
              </div>

              <p className="text-muted-foreground text-base leading-relaxed mb-8 flex-1">{p.desc}</p>

              <div className="flex flex-wrap gap-2 mb-8">
                {p.tech.map((t) => (
                  <span key={t} className="text-xs font-semibold tracking-wider uppercase bg-surface px-3 py-1.5 rounded-md text-foreground/80 border border-border/50 group-hover:border-primary/20 transition-colors">
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 pt-4 border-t border-border/50 mt-auto">
                <Button variant="outline" size="sm" className="gap-2 flex-1 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all" asChild>
                  <a href={p.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4" /> Code
                  </a>
                </Button>
                {p.demo && (
                  <Button size="sm" className="gap-2 flex-1 shadow-md shadow-primary/20" asChild>
                    <a href={p.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" /> Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;

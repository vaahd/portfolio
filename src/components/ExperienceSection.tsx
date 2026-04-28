import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    role: "Full-Stack Developer",
    company: "Independent Projects",
    period: "2024 – Present",
    points: [
      "Architect and develop production-ready, full-stack applications including a comprehensive CRM system.",
      "Integrate complex backend logic using Python and Django with dynamic, highly responsive React user interfaces.",
      "Continuously rapidly learn and apply modern development practices, optimizing for both performance and user experience.",
    ],
  },
  {
    role: "Hackathon Participant",
    company: "Tripzy Development Team",
    period: "2025",
    points: [
      "Collaborated under strict time constraints to architect and deliver Tripzy, an AI-powered travel planning application.",
      "Gained hands-on experience integrating third-party AI APIs to generate dynamic, user-specific travel itineraries.",
      "Enhanced rapid problem-solving capabilities and honed product-focused frontend design skills.",
    ],
  },
  {
    role: "Python Full-Stack Trainee",
    company: "Intensive Professional Course",
    period: "2025",
    points: [
      "Mastered end-to-end web development spanning HTML, CSS, JavaScript, React, Next.js, Django, and REST APIs.",
      "Engineered numerous responsive and interactive frontend projects utilizing Bootstrap and sophisticated Tailwind CSS utilities.",
      "Bridged the gap between scalable backend architecture and intuitive frontend UI through rigorous hands-on development.",
    ],
  },
];

const ExperienceSection = () => (
  <section id="experience" className="section-padding relative">
    <div className="layout-container relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}>
        <h2 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">Development Journey</h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />
      </motion.div>

      <div className="space-y-8 max-w-4xl mx-auto md:mx-0">
        {experiences.map((e, i) => (
          <motion.div
            key={e.role}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group bg-surface/50 backdrop-blur-sm border border-border/50 rounded-2xl p-6 sm:p-8 card-hover relative overflow-hidden flex flex-col sm:flex-row gap-6"
          >
            {/* Ambient hover effect */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
              <Briefcase className="w-7 h-7 text-primary" />
            </div>

            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-2 md:gap-4">
                <h3 className="font-bold text-xl md:text-2xl group-hover:text-primary transition-colors">{e.role}</h3>
                <span className="font-mono text-sm md:text-right text-muted-foreground bg-background/50 px-3 py-1 rounded-full w-fit">
                  {e.period}
                </span>
              </div>
              <p className="text-base font-semibold text-primary mb-4">{e.company}</p>
              <ul className="space-y-3">
                {e.points.map((p, j) => (
                  <li key={j} className="text-base text-muted-foreground flex gap-3 leading-relaxed">
                    <span className="text-primary mt-1 shrink-0 select-none">▹</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;

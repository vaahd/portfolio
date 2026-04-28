import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
  { title: "Meta Front-End Developer", issuer: "Coursera / Meta", year: "2024" },
  { title: "Python for Everybody", issuer: "Coursera / University of Michigan", year: "2023" },
  { title: "JavaScript Algorithms & Data Structures", issuer: "freeCodeCamp", year: "2023" },
  { title: "BSc Computer Science", issuer: "University — Honours", year: "2023" },
];

const CertificationsSection = () => (
  <section className="section-padding bg-surface/30 relative">
    <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
    <div className="layout-container relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}>
        <h2 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">Certifications & Awards</h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {certs.map((c, i) => (
          <motion.div
            key={c.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group bg-card border border-border/50 rounded-2xl p-6 card-hover flex flex-col items-center text-center relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">{c.title}</h3>
            <p className="text-sm text-muted-foreground mb-4">{c.issuer}</p>
            <p className="font-mono text-sm font-semibold text-primary/80 bg-primary/10 px-3 py-1 rounded-full mt-auto">{c.year}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CertificationsSection;

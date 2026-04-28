import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen } from "lucide-react";

const posts = [
  { title: "Getting Started with React Hooks", tag: "React", href: "#" },
  { title: "Building REST APIs with FastAPI", tag: "Python", href: "#" },
  { title: "TypeScript Tips for React Developers", tag: "TypeScript", href: "#" },
];

const BlogSection = () => (
  <section className="section-padding relative overflow-hidden">
    <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
    <div className="layout-container relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}>
        <h2 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">Latest Articles</h2>
        <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto md:mx-0">
        {posts.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.href}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group glass-card p-6 card-hover flex flex-col relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300">
              <ArrowUpRight className="w-5 h-5 text-primary" />
            </div>

            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
              <BookOpen className="w-6 h-6 text-primary" />
            </div>

            <span className="font-mono text-xs font-semibold text-primary/80 bg-primary/10 px-3 py-1 rounded-full w-fit mb-4">{p.tag}</span>
            <h3 className="font-bold text-xl leading-tight mb-4 group-hover:text-primary transition-colors flex-1">{p.title}</h3>

            <div className="flex items-center gap-2 text-sm font-medium text-primary mt-auto">
              Read article <span className="w-4 h-[1px] bg-primary group-hover:w-6 transition-all duration-300"></span>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;

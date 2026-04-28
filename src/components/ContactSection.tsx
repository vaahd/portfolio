import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Send, Mail, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const ContactSection = () => {
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mojkplea", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        toast({ title: "Message sent!", description: "Thanks for reaching out. I'll get back to you soon." });
        form.reset();
      } else {
        toast({ title: "Error", description: "Something went wrong. Please try again or email me directly.", variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Network error. Please try again later.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="layout-container relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }}>
          <h2 className="text-3xl md:text-5xl font-black mb-3 tracking-tight">Get In Touch</h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-primary to-accent rounded-full mb-12" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="flex flex-col justify-center"
          >
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
              I'm currently looking for new opportunities. Whether you have a question, want to collaborate,
              or just want to say hi — my inbox is always open!
            </p>

            <div className="space-y-6">
              {[
                { icon: Mail, label: "vaahd890@gmail.com", href: "mailto:vaahd890@gmail.com" },
                { icon: Github, label: "github.com/vaahd", href: "https://github.com/vaahd" },
                { icon: Linkedin, label: "linkedin.com/in/vahidpp", href: "https://www.linkedin.com/in/vahidpp" },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 text-base font-medium text-muted-foreground hover:text-primary transition-colors w-fit"
                >
                  <div className="w-12 h-12 rounded-full bg-surface/50 border border-border/50 flex items-center justify-center group-hover:bg-primary/10 group-hover:border-primary/30 transition-all shadow-sm">
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  {label}
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="glass-card p-6 sm:p-8 space-y-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="space-y-1">
              <label htmlFor="name" className="text-sm font-medium text-foreground ml-1">Name</label>
              <Input id="name" name="name" placeholder="John Doe" required className="bg-background/50 border-border/50 focus-visible:ring-primary/50 h-12" />
            </div>
            <div className="space-y-1">
              <label htmlFor="email" className="text-sm font-medium text-foreground ml-1">Email</label>
              <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-background/50 border-border/50 focus-visible:ring-primary/50 h-12" />
            </div>
            <div className="space-y-1">
              <label htmlFor="message" className="text-sm font-medium text-foreground ml-1">Message</label>
              <Textarea id="message" name="message" placeholder="How can I help you?" rows={5} required className="bg-background/50 border-border/50 focus-visible:ring-primary/50 resize-none" />
            </div>
            <Button type="submit" size="lg" className="w-full gap-2 text-base h-12 shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all" disabled={loading}>
              <Send className="w-5 h-5" />
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

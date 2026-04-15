import { motion } from "framer-motion";
import { BookOpen, ExternalLink } from "lucide-react";

const resources = [
  {
    title: "What is SDG 6?",
    description: "The United Nations Sustainable Development Goal 6 aims to ensure availability and sustainable management of water and sanitation for all by 2030.",
    link: "https://sdgs.un.org/goals/goal6",
  },
  {
    title: "Water Quality Basics",
    description: "Learn how to identify signs of water contamination, understand pH levels, turbidity, and what makes water safe for drinking.",
    link: "#",
  },
  {
    title: "Community Action Guide",
    description: "A step-by-step guide for communities to organize around water issues — from documentation to contacting local authorities.",
    link: "#",
  },
];

export const EducationSection = () => {
  return (
    <section className="py-24 bg-gradient-surface">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="w-5 h-5 text-primary" />
            <span className="font-display text-sm tracking-widest uppercase text-primary font-semibold">Learn</span>
          </div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            Knowledge is Power
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto font-body">
            Understanding the water crisis is the first step toward solving it.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {resources.map((resource, i) => (
            <motion.a
              key={resource.title}
              href={resource.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 shadow-soft border border-border hover:border-primary/40 transition-all group block"
            >
              <h3 className="font-display text-lg font-semibold text-foreground mb-2 flex items-center gap-2">
                {resource.title}
                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </h3>
              <p className="text-muted-foreground text-sm font-body leading-relaxed">
                {resource.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};


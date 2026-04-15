import { motion } from "framer-motion";
import { MapPin, Camera, BarChart3, Bell } from "lucide-react";

const features = [
  {
    icon: MapPin,
    title: "Pin Water Issues",
    description: "Mark locations on the map where water quality problems exist — contaminated sources, broken pipes, or dry wells.",
  },
  {
    icon: Camera,
    title: "Visual Evidence",
    description: "Upload photos and descriptions to document sanitation issues, building an evidence-based community database.",
  },
  {
    icon: BarChart3,
    title: "Track Progress",
    description: "Monitor resolution timelines and see real-time data on reported vs. resolved water issues in your area.",
  },
  {
    icon: Bell,
    title: "Alert Communities",
    description: "Notify nearby residents about water safety warnings, boil advisories, or newly discovered contamination.",
  },
];

export const FeaturesSection = () => {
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
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            How AquaMap Works
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto font-body">
            A simple, powerful toolkit for communities to take control of their water safety.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-8 shadow-soft border border-border flex gap-5"
            >
              <div className="shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


import { motion } from "framer-motion";
import { Droplets, Users, MapPin, AlertTriangle } from "lucide-react";

const stats = [
  { icon: Droplets, value: "2.2B", label: "People lack safe drinking water", color: "text-primary" },
  { icon: Users, value: "3.6B", label: "Lack safely managed sanitation", color: "text-accent" },
  { icon: MapPin, value: "80%", label: "Wastewater goes untreated globally", color: "text-ocean-mid" },
  { icon: AlertTriangle, value: "1M+", label: "Deaths yearly from unsafe water", color: "text-destructive" },
];

export const StatsSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
            The Global Water Crisis
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto font-body">
            Billions of people worldwide still face daily challenges accessing clean water and sanitation.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-soft text-center border border-border"
            >
              <stat.icon className={`w-8 h-8 mx-auto mb-4 ${stat.color}`} />
              <div className="font-display text-3xl md:text-4xl font-bold text-foreground mb-2">
                {stat.value}
              </div>
              <p className="text-muted-foreground text-sm font-body">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


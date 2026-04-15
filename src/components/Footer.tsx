import { Droplets } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 bg-ocean-deep">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Droplets className="w-6 h-6 text-teal-glow" />
            <span className="font-display text-xl font-bold text-primary-foreground">AquaMap</span>
          </div>
          <p className="text-primary-foreground/60 text-sm font-body text-center">
            Built for Hyperbloom V2 Hackathon · UN SDG 6: Clean Water & Sanitation
          </p>
          <p className="text-primary-foreground/40 text-xs font-body">
            © 2026 AquaMap
          </p>
        </div>
      </div>
    </footer>
  );
};


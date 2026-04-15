"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Send, CheckCircle } from "lucide-react";
import { toast } from "sonner";
// import { useToast } from "@/hooks/use-toast";

const issueTypes = ["Contaminated Water", "Broken Infrastructure", "No Access", "Flooding/Overflow", "Other"];

export const ReportSection = () => {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  // const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast({ title: "Report Submitted!", description: "Thank you for helping your community." });
  };

  return (
    <section className="py-24 bg-background" id="report">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center max-w-5xl mx-auto">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-accent" />
              <span className="font-display text-sm tracking-widest uppercase text-accent font-semibold">
                Report an Issue
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              See Something?{" "}
              <span className="text-primary">Say Something.</span>
            </h2>
            <p className="text-muted-foreground text-lg font-body leading-relaxed mb-8">
              Help build a comprehensive map of water and sanitation challenges. Every report brings us closer to clean water for all.
            </p>

            {/* Mock map area */}
            <div className="rounded-2xl border border-border overflow-hidden bg-muted aspect-video flex items-center justify-center">
              <div className="text-center p-6">
                <MapPin className="w-10 h-10 text-primary mx-auto mb-3" />
                <p className="text-muted-foreground font-body text-sm">Interactive map coming soon</p>
                <p className="text-muted-foreground/60 text-xs mt-1">Pin your location to report an issue</p>
              </div>
            </div>
          </motion.div>

          {/* Right side — Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {submitted ? (
              <div className="bg-card rounded-2xl p-12 shadow-soft border border-border text-center">
                <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
                <h3 className="font-display text-2xl font-bold text-foreground mb-2">Thank You!</h3>
                <p className="text-muted-foreground font-body">Your report has been recorded and will help drive change in your community.</p>
                <Button onClick={() => setSubmitted(false)} className="mt-6 bg-primary text-primary-foreground hover:bg-primary/90 font-display rounded-xl">
                  Submit Another
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 shadow-soft border border-border space-y-5">
                <div>
                  <label className="font-display text-sm font-semibold text-foreground mb-2 block">Issue Type</label>
                  <div className="flex flex-wrap gap-2">
                    {issueTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setSelectedType(type)}
                        className={`px-4 py-2 rounded-lg text-sm font-body transition-all border ${
                          selectedType === type
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-muted text-muted-foreground border-border hover:border-primary/40"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="font-display text-sm font-semibold text-foreground mb-2 block">Location</label>
                  <Input placeholder="e.g. Village name, district, coordinates" className="rounded-xl font-body" />
                </div>

                <div>
                  <label className="font-display text-sm font-semibold text-foreground mb-2 block">Description</label>
                  <Textarea
                    placeholder="Describe the water or sanitation issue..."
                    rows={4}
                    className="rounded-xl font-body resize-none"
                  />
                </div>

                <div>
                  <label className="font-display text-sm font-semibold text-foreground mb-2 block">Your Name (optional)</label>
                  <Input placeholder="Anonymous reports welcome" className="rounded-xl font-body" />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-semibold text-base rounded-xl shadow-ocean"
                >
                  <Send className="w-4 h-4 mr-2" />
                  Submit Report
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};


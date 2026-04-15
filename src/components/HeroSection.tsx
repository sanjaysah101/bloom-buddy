"use client";

import { motion } from "framer-motion";
import { Droplets } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={"/hero-water.jpg"}
          alt="Aerial view of clean river flowing through green landscape"
          className="w-full h-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-linear-to-r from-ocean-deep/90 via-ocean-deep/70 to-ocean-deep/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-2 mb-6">
            <Droplets className="w-5 h-5 text-teal-glow" />
            <span className="font-display text-sm tracking-widest uppercase text-teal-glow">
              UN SDG 6 · Clean Water & Sanitation
            </span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.05] text-primary-foreground mb-6">
            Every Drop <span className="text-teal-glow">Counts.</span>
            <br />
            Map. Report. Act.
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/80 leading-relaxed mb-10 max-w-lg font-body">
            AquaMap empowers communities to monitor water quality, report
            sanitation issues, and drive change — one location at a time.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button
              size="lg"
              className="bg-teal-glow text-ocean-deep hover:bg-teal-glow/90 font-display font-semibold text-base px-8 py-6 rounded-xl shadow-ocean"
            >
              Report an Issue
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 font-display font-semibold text-base px-8 py-6 rounded-xl"
            >
              Explore the Map
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 60L48 52C96 44 192 28 288 24C384 20 480 28 576 40C672 52 768 68 864 72C960 76 1056 68 1152 56C1248 44 1344 28 1392 20L1440 12V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V60Z"
            className="fill-background"
          />
        </svg>
      </div>
    </section>
  );
};

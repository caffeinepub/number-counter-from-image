import { Button } from "@/components/ui/button";
import { ArrowRight, Zap } from "lucide-react";
import { motion } from "motion/react";

interface HeroSectionProps {
  onStartCounting: () => void;
}

export function HeroSection({ onStartCounting }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle gradient bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-accent/30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-accent/80 border border-accent-foreground/10 rounded-full px-3.5 py-1.5 mb-6">
              <Zap className="w-3.5 h-3.5 text-primary" />
              <span className="text-xs font-semibold text-accent-foreground">
                AI-Powered Counting
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl md:text-[3.2rem] leading-[1.1] font-bold text-foreground mb-5">
              Count Your Parts <span className="text-primary">Instantly</span> —{" "}
              No Extra Staff Needed
            </h1>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md">
              Upload a photo of your parts or pieces, and our AI counts them for
              you in seconds. Save time, reduce errors, and scale your business.
            </p>

            <Button
              data-ocid="hero.start_counting.button"
              onClick={onStartCounting}
              className="rounded-full bg-primary text-primary-foreground hover:opacity-90 shadow-orange px-8 py-6 text-base font-semibold gap-2"
              size="lg"
            >
              Start Counting
              <ArrowRight className="w-4 h-4" />
            </Button>

            <div className="flex items-center gap-6 mt-8">
              {[
                { label: "Accuracy", value: "99.2%" },
                { label: "Avg. Time", value: "<5 sec" },
                { label: "Items Counted", value: "50K+" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-bold font-display text-foreground">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — mockup card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="bg-card rounded-2xl shadow-elevated border border-border p-4 w-full max-w-md">
              {/* Mockup image */}
              <div className="rounded-xl overflow-hidden aspect-[3/2] relative bg-secondary">
                <img
                  src="/assets/generated/hero-detection-mockup.dim_600x400.jpg"
                  alt="AI counting metal parts detection"
                  className="w-full h-full object-cover"
                />
                {/* Overlay detection badges */}
                <div className="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                  {["#1", "#2", "#3", "#4"].map((n) => (
                    <span
                      key={n}
                      className="bg-success/90 text-success-foreground text-xs font-bold px-1.5 py-0.5 rounded-md"
                    >
                      {n}
                    </span>
                  ))}
                </div>
              </div>

              {/* Status bar */}
              <div className="mt-3 px-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-medium text-muted-foreground">
                    Detection in progress…
                  </span>
                  <span className="text-xs font-bold text-primary">78%</span>
                </div>
                <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-primary rounded-full"
                    initial={{ width: "0%" }}
                    animate={{ width: "78%" }}
                    transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                  />
                </div>
              </div>

              {/* Count result preview */}
              <div className="mt-3 bg-secondary/60 rounded-xl p-3 flex items-center justify-between">
                <span className="text-sm text-muted-foreground">
                  Detected pieces
                </span>
                <span className="text-2xl font-bold font-display text-primary">
                  24
                </span>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.4 }}
              className="absolute -top-3 -right-3 bg-success text-success-foreground text-xs font-bold px-3 py-1.5 rounded-full shadow-card"
            >
              ✓ Result Ready
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

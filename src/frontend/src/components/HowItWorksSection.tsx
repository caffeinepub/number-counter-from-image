import { Brain, CheckCircle2, Upload } from "lucide-react";
import { motion } from "motion/react";

const steps = [
  {
    icon: Upload,
    step: "01",
    title: "Upload Photo",
    description:
      "Take a photo of your parts or pieces and upload it. Works with any device camera or existing photos.",
    color: "bg-blue-50 text-blue-600",
    borderColor: "border-blue-100",
  },
  {
    icon: Brain,
    step: "02",
    title: "AI Counts Automatically",
    description:
      "Our AI vision model analyzes your image and detects every individual piece with high precision.",
    color: "bg-accent text-accent-foreground",
    borderColor: "border-accent",
  },
  {
    icon: CheckCircle2,
    step: "03",
    title: "Get Exact Count Instantly",
    description:
      "Receive the exact piece count along with a description in seconds. Save to history for records.",
    color: "bg-green-50 text-green-600",
    borderColor: "border-green-100",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 bg-card border-t border-border">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
            How It Works
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg max-w-xl mx-auto">
            Three simple steps to get an accurate count from any photo.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-3 gap-6 relative">
          {/* Connector line */}
          <div className="hidden sm:block absolute top-10 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative"
            >
              <div className="bg-card border border-border rounded-2xl p-6 text-center shadow-card hover:shadow-elevated transition-shadow">
                <div className="relative inline-block mb-4">
                  <div
                    className={`w-14 h-14 rounded-2xl ${step.color} flex items-center justify-center mx-auto`}
                  >
                    <step.icon className="w-6 h-6" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

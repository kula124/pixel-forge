import { motion } from "framer-motion";

const logos = [
  { name: "TechCorp", initial: "TC" },
  { name: "InnovateLabs", initial: "IL" },
  { name: "DesignStudio", initial: "DS" },
  { name: "CreativeFlow", initial: "CF" },
  { name: "StartupHub", initial: "SH" },
  { name: "MediaPro", initial: "MP" },
];

export function CustomerLogos() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-16 border-y border-border bg-muted/30"
    >
      <div className="container mx-auto px-4">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8">
          Trusted by teams at leading companies
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {logos.map((logo, index) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center font-bold text-sm">
                {logo.initial}
              </div>
              <span className="font-semibold hidden sm:block">{logo.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

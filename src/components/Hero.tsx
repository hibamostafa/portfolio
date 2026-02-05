import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, Mail, FileText, ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background">
      {/* Refined Background: Subtle Dot Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[canvas] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]">
          <div className="h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:16px_16px] [opacity:0.3]" />
        </div>
      </div>
      
      {/* Subtle Depth Orbs - Changed from Primary/Accent to Blue */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[400px] h-[400px] bg-blue-400/10 rounded-full blur-[120px]" />
      </div>

      <div className="container relative z-10 px-6 pt-32 pb-20">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Minimalist Status Badge - Dot changed to Blue */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border text-sm font-medium mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              <span className="text-muted-foreground">Available for new projects</span>
            </motion.div>
            
            <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-6 text-foreground">
              Hiba Al Mostafa
            </h1>
            
            <h2 className="text-2xl md:text-4xl font-medium mb-8 text-muted-foreground tracking-tight">
              Building <span className="text-blue-600 dark:text-blue-400">scalable web solutions</span> with precision.
            </h2>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              Full-Stack Developer specializing in modern React architectures 
              and Firebase ecosystems. I turn complex problems into elegant digital products.
            </p>
          </motion.div>

          {/* Action Buttons - Shadow and hover updated to Blue */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4 justify-center mb-24"
          >
            <Button 
              size="lg" 
              className="bg-blue-600 text-white hover:bg-blue-700 px-8 h-14 text-base font-semibold shadow-lg shadow-blue-500/20 transition-all"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="border-border bg-background hover:bg-secondary px-8 h-14 text-base font-semibold transition-all"
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <FileText className="mr-2 h-5 w-5" />
              View Work
            </Button>

            <Button 
              size="lg" 
              variant="ghost"
              className="h-14 px-6 text-muted-foreground hover:text-blue-600 transition-colors"
              asChild
            >
             <a 
  href="https://github.com/hibamostafa" 
  target="_blank" 
  rel="noopener noreferrer"
  className="inline-flex items-center px-4 py-2 bg-white border border-blue-600 text-blue-600 font-medium rounded-lg hover:bg-blue-50 transition-colors"
>
  <Github className="mr-2 h-5 w-5" />
  GitHub
</a>
            </Button>
          </motion.div>

          {/* Modern Bento-style Stats - Hover states updated to Blue */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto"
          >
            {[
              { number: "3+", label: "Years Experience", description: "In Web Development" },
              { number: "10+", label: "Projects Built", description: "Production Ready" },
              { number: "100%", label: "Satisfaction", description: "Client focused" }
            ].map((stat, index) => (
              <div 
                key={index} 
                className="group relative p-8 rounded-2xl bg-card border border-border/50 text-left hover:border-blue-500/50 transition-all duration-300"
              >
                <div className="text-3xl font-bold text-foreground mb-1">{stat.number}</div>
                <div className="text-sm font-semibold text-foreground mb-2">{stat.label}</div>
                <div className="text-xs text-muted-foreground">{stat.description}</div>
                <ChevronRight className="absolute bottom-6 right-6 h-4 w-4 text-muted-foreground group-hover:text-blue-500 transition-colors" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator - Gradient updated to Blue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
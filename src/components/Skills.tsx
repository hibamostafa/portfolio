import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Terminal } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      category: "Web Development",
      skills: ["React", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "MongoDB", ".Net"]
    },
    {
      category: "Website Development",
      skills: ["Firebase Integration", "Real-time Applications", "Responsive Design", "UI/UX Design", "Modern Web Interfaces", "Performance Optimization"]
    },
    {
      category: "Programming Languages",
      skills: [ "Python", "Java", "JavaScript", "PHP", "SQL"]
    },
    {
      category: "Tools & Technologies",
      skills: ["Git", "GitHub", "Firebase", "REST APIs", "Google Studio API", "VS Code"]
    },
    {
      category: "Core Competencies",
      skills: ["Data Structures", "Algorithms", "UI/UX Design", "API Integration"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-6 bg-slate-50 text-zinc-900">
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter text-zinc-900">
            Technical <span className="text-blue-600">Stack</span>
          </h2>
          <div className="w-12 h-1 bg-blue-600 mx-auto mb-6" />
          <p className="text-zinc-500 max-w-2xl mx-auto font-mono text-sm">
            // A comprehensive toolkit for building modern applications
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={catIndex}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: catIndex * 0.1 }}
              className="relative group overflow-hidden"
            >
              {/* Card: Light mode terminal style */}
              <div className="h-full bg-white border border-zinc-200 border-l-4 border-l-blue-600 p-6 transition-all duration-300 group-hover:shadow-xl group-hover:shadow-blue-500/10 group-hover:-translate-y-1">
                <div className="flex items-center gap-2 mb-6">
                  <Terminal className="w-4 h-4 text-blue-600" />
                  <h3 className="text-blue-600 font-mono font-bold uppercase tracking-widest text-xs">
                    {category.category}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skillIndex}
                      whileHover={{ y: -2 }}
                    >
                      <Badge 
                        variant="secondary"
                        className="bg-zinc-100 text-zinc-700 border border-zinc-200 px-3 py-1 text-[11px] font-mono group-hover:border-blue-400 group-hover:bg-blue-50 transition-colors"
                      >
                        <span className="text-blue-600 mr-1 opacity-70">&gt;</span>
                        {skill}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
                
                {/* Background decorative element */}
                <div className="absolute top-0 right-0 p-2 opacity-[0.03] pointer-events-none">
                   <span className="text-4xl font-bold select-none text-black">{catIndex + 1}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom decorative line */}
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          className="h-px bg-zinc-200 mt-20"
        />
      </div>
    </section>
  );
};

export default Skills;
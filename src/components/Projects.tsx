import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "StudyHub And StudentCareer",
      description: "A web platform designed to support students in both academic learning and career development with additional features such as AI chatbot.",
      tags: ["React", "Firebase", "Gemini API", "AI Integration"],
      color: "from-blue-50 to-indigo-50"
    }, 
    {
      title: "CRUD TABLE",
      description: "Implemented a dynamic data grid supporting search, sort, pagination, and editable rows.",
tags: ["React", "CRUD", "Data Management", "UI Components", "Frontend Development"],
      color: "from-sky-50 to-blue-50"
    },
    {
      title: "Unity Academy",
      description: "Modern and responsive school website designed for Unity Academy. Includes academic plans, programs, and integrated location map.",
      tags: ["HTML", "CSS", "JavaScript", "Responsive"],
      color: "from-indigo-50 to-blue-50"
    },
    {
      title: "JobLine ",
      description: "Frontend job finder website designed to help users explore job opportunities through a clean and intuitive interface.",
      tags: ["HTML", "CSS", "JavaScript", "UI/UX"],
      color: "from-blue-50 to-slate-50"
    },
    {
      title: "ElectroHub ",
      description: "Frontend electronic store website showcasing laptops, smartphones, and software products with categorized sections.",
      tags: ["HTML", "CSS", "JavaScript", "E-Commerce"],
      color: "from-sky-50 to-blue-50"
    },
    {
  title: "Precision Focus Timer",
  description: "A productivity-oriented countdown application featuring dynamic time-presets and a smart 'Return-at' calculation logic for improved user time-awareness.",
  tags: ["JavaScript", "CSS3", "DOM Manipulation", "UX Design"],
      color: "from-sky-50 to-blue-50"
}
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-slate-50/50">
      <div className="container max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-slate-900">
            Featured Projects
          </h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A showcase of professional websites and applications built with 
            modern technologies and a focus on user experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="group h-full p-0 overflow-hidden bg-white border-slate-200 hover:border-blue-300 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 cursor-pointer flex flex-col">
                {/* Visual Header/Color Block */}
                <div className={`h-2 w-full bg-gradient-to-r ${project.color}`} />
                
                <div className="p-8 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors duration-300">
                      {project.title}
                    </h3>
                    <div className="p-2 rounded-lg bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <ExternalLink className="w-5 h-5" />
                    </div>
                  </div>
                  
                  <p className="text-slate-600 mb-6 leading-relaxed flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex} 
                        variant="secondary"
                        className="bg-slate-100 text-slate-700 hover:bg-blue-100 hover:text-blue-700 border-none transition-colors duration-200"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
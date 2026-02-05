import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Calendar, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";

const Experience = () => {
  const experiences = [
    {
      title: "Full-Stack Web Development Intern",
      organization: "Ogero",
      period: "2 Months",
      location: "Lebanon",
      items: [
        "Specialized in Full Stack development with a focus on JavaScript and data management.",
        "Developed a data filtering project to optimize information retrieval and accuracy.",
        "Gained hands-on experience in enterprise-level web workflows and data entry precision."
      ]
    },
    
    {
      title: "ITC Academic Assistant",
      organization: "Arab Open University",
      period: "3 Months (Part-time)",
      location: "Beirut, Lebanon",
      items: [
        "Managed academic data entry and student grade systems with high precision.",
        "Utilized advanced Excel formulas for grade calculations and reporting.",
        "Facilitated technical communication between students and academic staff."
      ]
    }
  ];

  const education = [
    {
      title: "Bachelor of Computer Science",
      organization: "Arab Open University",
      location: "Beirut, Lebanon",
      period: "2022-2026",
      gpa: "3.7 / 4.0",
      details: "Focusing on Software Engineering, Data Structures, and  Website Development."
    }
  ];

  const certifications = [
    "IBM Front-End Development",
    "Advanced JavaScript Development",
    "Learn React from Zero to Hero",
    "Bug Bounty Workshop",
  ];

  return (
    <section id="experience" className="py-24 bg-white text-slate-900">
      <div className="container max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">
            Experience & Education
          </h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Side: Experience (Span 2) */}
          <div className="lg:col-span-2 space-y-8">
            <h3 className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-wider text-sm">
              <Briefcase size={18} /> Professional Experience
            </h3>

            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6 bg-white border border-blue-100 shadow-sm hover:shadow-md hover:border-blue-300 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                    <div>
                      <h4 className="text-xl font-bold text-blue-900">{exp.title}</h4>
                      <p className="text-blue-600 font-medium">{exp.organization}</p>
                    </div>
                    <div className="flex flex-col items-start md:items-end text-xs text-slate-500 font-medium">
                      <span className="flex items-center gap-1"><Calendar size={12} /> {exp.period}</span>
                      <span className="flex items-center gap-1"><MapPin size={12} /> {exp.location}</span>
                    </div>
                  </div>
                  <ul className="space-y-3">
                    {exp.items.map((item, i) => (
                      <li key={i} className="flex gap-3 text-slate-600 text-sm leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Right Side: Education & Certs */}
          <div className="space-y-12">
            
            {/* Education Card */}
            <div className="space-y-6">
              <h3 className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-wider text-sm">
                <GraduationCap size={18} /> Education
              </h3>
              {education.map((edu, index) => (
                <div key={index} className="bg-blue-50 border border-blue-100 p-6 rounded-2xl">
                  <div className="inline-block px-2 py-1 bg-blue-600 text-white text-[10px] font-bold rounded mb-3">
                    GPA: {edu.gpa}
                  </div>
                  <h4 className="font-bold text-blue-900 leading-tight">{edu.title}</h4>
                  <p className="text-blue-700 text-sm mt-1">{edu.organization}</p>
                  <p className="text-slate-500 text-xs mt-1 mb-4">{edu.period}</p>
                  <p className="text-slate-600 text-xs leading-relaxed italic border-t border-blue-200 pt-4">
                    {edu.details}
                  </p>
                </div>
              ))}
            </div>

            {/* Certifications List */}
            <div className="space-y-6">
              <h3 className="flex items-center gap-2 text-blue-600 font-bold uppercase tracking-wider text-sm">
                <Award size={18} /> Certifications
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {certifications.map((cert, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl hover:bg-blue-50 hover:border-blue-200 transition-all cursor-default"
                  >
                    <div className="p-1 bg-blue-100 rounded-md">
                      <Award size={14} className="text-blue-600" />
                    </div>
                    <span className="text-sm text-slate-700 font-medium">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
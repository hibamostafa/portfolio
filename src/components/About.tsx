import { Code2, Laptop, Zap } from "lucide-react";
import { motion } from "framer-motion";

const About = () => {
  const highlights = [
    {
      icon: Laptop,
      title: "Web Developer",
      description: "Specialized in building beautiful, responsive cross-platform applications"
    },
    {
      icon: Code2,
      title: "Clean Code",
      description: "Delivering maintainable, scalable solutions with best practices"
    },
    {
      icon: Zap,
      title: "Creative Web Designer",
      description: "Constantly evolving with modern Design and creative look"
    }
  ];

  return (
    <section id="about" className="py-24 px-6 bg-muted/30">
      <div className="container max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About Me</h2>
          {/* Changed gradient to solid blue */}
          <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm a passionate <span className="text-blue-600 dark:text-blue-400 font-semibold">Full-Stack Developer</span> specializing in 
              <span className="font-semibold text-foreground"> Website Development</span>. 
              With over 3 years of hands-on experience, I've built professional websites 
              and cross-platform solutions using Firebase.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I specialize in developing <span className="font-semibold text-foreground">standalone systems</span> 
              composed of two main parts: a <span className="font-semibold text-foreground">User System</span> and an 
              <span className="font-semibold text-foreground">Admin System</span>. These systems are built with full 
              Firebase integration and .NET backend & databases, 
              featuring real-time databases, authentication, role-based access, and cloud storage.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              My projects are developed using modern technologies such as 
              <span className="font-semibold text-foreground"> React</span>, 
              <span className="font-semibold text-foreground"> TypeScript</span>, 
              <span className="font-semibold text-foreground"> .NET</span>, and 
              <span className="font-semibold text-foreground"> Firebase</span>, 
              ensuring scalability, performance, and clean architecture.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              Currently pursuing my Bachelor's in Computer Science at Arab Open University, I have successfully delivered 
              multiple projects ranging from professional websites to complete system-based applications, all while 
              maintaining high standards of code quality and user experience.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              What drives me is the challenge of transforming complex problems into elegant, intuitive solutions. 
              I focus on building modern, responsive, and reliable systems that create real value for businesses 
              and positively impact users’ lives.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                // Updated border hover to blue
                className="flex gap-4 p-6 rounded-xl bg-card border border-border/50 hover:border-blue-500/30 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex-shrink-0">
                  {/* Changed background from gradient to solid blue tint */}
                  <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                    {/* Changed icon color to blue */}
                    <item.icon className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div>
                  {/* Removed text-gradient, replaced with solid blue on hover */}
                  <h3 className="font-semibold text-lg mb-2 group-hover:text-blue-600 transition-all duration-300">{item.title}</h3>
                  <p className="text-muted-foreground group-hover:text-foreground/70 transition-colors">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, MapPin, Github, Linkedin, Send, MessageSquare } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "hibamoustafa93@gmail.com",
      href: "mailto:hibamoustafa93@gmail.com"
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+961 70 793 988",
      href: "tel:+96170793988"
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Beirut, Lebanon",
      href: null
    }
  ];

 const socialLinks = [
  {
    icon: Github,
    label: "GitHub",
    href: "https://github.com/hibamoustafa" 
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hiba-al-mostafa-5a7a03230"
  }
];

  return (
    <section id="contact" className="py-24 px-6 bg-white">
      <div className="container max-w-5xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-extrabold text-blue-900 mb-4">Let's Connect</h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto rounded-full mb-6" />
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            I'm currently open to new opportunities and collaborations. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="p-6 bg-white border border-blue-100 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/5 transition-all duration-300 h-full group">
                <div className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors duration-300">
                    <info.icon className="w-5 h-5 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">{info.label}</p>
                  {info.href ? (
                    <a href={info.href} className="text-slate-900 font-semibold hover:text-blue-600 transition-colors break-all">
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-slate-900 font-semibold">{info.value}</p>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="bg-blue-900 p-8 md:p-12 rounded-3xl overflow-hidden relative border-none shadow-2xl">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -mr-32 -mt-32 opacity-50" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-700 rounded-full -ml-16 -mb-16 opacity-30" />

            <div className="relative z-10 flex flex-col items-center text-center">
              <MessageSquare className="w-12 h-12 text-blue-400 mb-6" />
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Have a project in mind?
              </h3>
              <p className="text-blue-100/80 text-lg mb-10 max-w-lg">
                I am ready to help you build modern web and mobile experiences. Let's create something amazing together.
              </p>
              
              <div className="flex flex-wrap gap-4 justify-center">
                <Button 
                  size="lg"
                  className="bg-white text-blue-900 hover:bg-blue-50 font-bold px-8 py-6 rounded-xl transition-all shadow-xl"
                  asChild
                >
                  <a href="mailto:hibamoustafa93@gmail.com">
                    <Send className="mr-2 h-5 w-5" />
                    Send a Message
                  </a>
                </Button>
                
                <div className="flex gap-3 items-center ml-2">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-xl bg-blue-800 text-white flex items-center justify-center hover:bg-blue-600 transition-all border border-blue-700"
                      aria-label={social.label}
                    >
                      <social.icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
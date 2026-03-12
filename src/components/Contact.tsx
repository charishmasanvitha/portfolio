'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-muted-foreground">Feel free to reach out for collaborations or just a friendly hello!</p>
          <div className="w-20 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="font-bold mb-1">Email</h3>
                <a href="mailto:charishmasanvitha@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                  charishmasanvitha@gmail.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="font-bold mb-1">Location</h3>
                <p className="text-muted-foreground">
                  Visakhapatnam, Andhra Pradesh, India
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-card border border-border flex flex-col items-center justify-center text-center"
          >
            <h3 className="text-xl font-bold mb-6">Social Connect</h3>
            <div className="flex gap-6">
              <a 
                href="#" 
                className="p-4 rounded-full bg-muted hover:bg-primary hover:text-white transition-all transform hover:scale-110"
                aria-label="GitHub"
              >
                <Github size={28} />
              </a>
              <a 
                href="#" 
                className="p-4 rounded-full bg-muted hover:bg-primary hover:text-white transition-all transform hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={28} />
              </a>
              <a 
                href="mailto:charishmasanvitha@gmail.com" 
                className="p-4 rounded-full bg-muted hover:bg-primary hover:text-white transition-all transform hover:scale-110"
                aria-label="Gmail"
              >
                <Mail size={28} />
              </a>
            </div>
            <p className="mt-8 text-sm text-muted-foreground">
              Always open to discussing new opportunities and interesting projects in AI/ML.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Experience</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
      </div>

      <div className="space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-2xl bg-card border border-border text-center"
        >
          <div className="inline-flex p-4 bg-primary/10 rounded-full text-primary mb-4">
            <Briefcase size={32} />
          </div>
          <h3 className="text-xl font-bold mb-2">Academic Projects & Research</h3>
          <p className="text-muted-foreground leading-relaxed">
            Concentrating on developing high-impact AI/ML projects throughout my B.Tech journey. 
            Actively seeking internship opportunities to apply my skills in real-world environments.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

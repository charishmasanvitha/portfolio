'use client';

import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

interface Certification {
  title: string;
  provider: string;
  date: string;
}

const certifications: Certification[] = [
  {
    title: 'Data Analysis with Python',
    provider: 'Coursera',
    date: '2024',
  },
  {
    title: 'Machine Learning Specialization',
    provider: 'Coursera',
    date: '2024',
  },
  {
    title: 'Power BI Desktop',
    provider: 'Udemy',
    date: '2023',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Certifications</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certifications.map((cert, idx) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-colors"
          >
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Award size={24} />
            </div>
            <div>
              <h3 className="font-bold">{cert.title}</h3>
              <p className="text-sm text-muted-foreground">{cert.provider} • {cert.date}</p>
            </div>
            <div className="ml-auto text-primary/40">
              <CheckCircle size={20} />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

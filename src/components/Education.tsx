'use client';

import { motion } from 'framer-motion';
import { GraduationCap } from 'lucide-react';

interface EducationItem {
  degree: string;
  institution: string;
  duration: string;
  details: string;
}

const education: EducationItem[] = [
  {
    degree: 'B.Tech – Artificial Intelligence & Machine Learning',
    institution: 'Raghu Engineering College',
    duration: '2023 – Present',
    details: 'CGPA: 9.3. Specialized in intelligent systems and data-driven problem solving.',
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'Nagabhairava Junior College',
    duration: '2021 – 2023',
    details: 'Percentage: 98.4%. Focused on Mathematics, Physics, and Chemistry.',
  },
  {
    degree: 'Schooling (SSC)',
    institution: 'Ravindra Bharathi Public School',
    duration: '2021',
    details: 'Completed with a strong foundation in science and technology.',
  },
];

export default function Education() {
  return (
    <section id="education" className="py-20 px-4 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="space-y-8">
          {education.map((item, idx) => (
            <motion.div
              key={item.degree}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l-2 border-primary/20 pb-8 last:pb-0"
            >
              <div className="absolute left-[-9px] top-0 p-1 bg-primary rounded-full text-white">
                <GraduationCap size={14} />
              </div>
              <div className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all">
                <span className="text-sm font-bold text-primary mb-1 block uppercase">
                  {item.duration}
                </span>
                <h3 className="text-xl font-bold mb-1">{item.degree}</h3>
                <p className="text-muted-foreground font-medium mb-3">{item.institution}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.details}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

'use client';

import { motion } from 'framer-motion';

interface SkillCategory {
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: 'Programming',
    skills: ['Python', 'C', 'Java', 'HTML', 'CSS', 'SQL'],
  },
  {
    title: 'AI & Machine Learning',
    skills: ['Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Computer Vision'],
  },
  {
    title: 'Tools & Tech',
    skills: ['Power BI', 'Flask', 'Git', 'GitHub', 'VS Code', 'Google Colab'],
  },
  {
    title: 'Concepts',
    skills: ['Data Analysis', 'Data Visualization', 'Software Development', 'Problem Solving'],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {skillCategories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-card border border-border hover:shadow-lg transition-all"
          >
            <h3 className="text-xl font-semibold mb-4 text-primary">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 rounded-full text-sm font-medium bg-muted text-muted-foreground hover:bg-primary hover:text-white transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

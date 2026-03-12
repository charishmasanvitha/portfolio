'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
}

const projects: Project[] = [
  {
    title: 'Data Analysis Dashboard',
    subtitle: 'Power BI',
    description: 'Developed an interactive dashboard for visualizing sales trends and customer behavior, providing actionable insights for business growth.',
    tech: ['Power BI', 'DAX', 'Data Modeling'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Crop Prediction System',
    subtitle: 'Machine Learning',
    description: 'A predictive modeling system that suggests suitable crops based on soil and weather parameters using ML algorithms and Flask.',
    tech: ['Python', 'Scikit-learn', 'Flask', 'Pandas'],
    github: '#',
    demo: '#',
  },
  {
    title: 'Student Management System',
    subtitle: 'Java Desktop App',
    description: 'A robust desktop application for managing student records, grades, and attendance with a secure database backend.',
    tech: ['Java', 'Swing', 'MySQL', 'JDBC'],
    github: '#',
    demo: '#',
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative rounded-2xl overflow-hidden bg-card border border-border"
    >
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary mb-1 block">
              {project.subtitle}
            </span>
            <h3 className="text-2xl font-bold">{project.title}</h3>
          </div>
          <div className="flex gap-2">
            <a href={project.github} className="p-2 hover:text-primary transition-colors">
              <Github size={20} />
            </a>
            <a href={project.demo} className="p-2 hover:text-primary transition-colors">
              <ExternalLink size={20} />
            </a>
          </div>
        </div>
        
        <p className="text-muted-foreground mb-6 line-clamp-3">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tech.map((t) => (
            <span key={t} className="text-[10px] font-bold px-2 py-1 rounded bg-primary/10 text-primary uppercase">
              {t}
            </span>
          ))}
        </div>
      </div>
      
      {/* Hover Effect Decor */}
      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
        <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <ProjectCard key={project.title} project={project} index={idx} />
        ))}
      </div>
    </section>
  );
}

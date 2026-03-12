'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download, Send } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center pt-20 px-4 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4">
          EPURU CHARISHMA <span className="text-primary">SANVITHA</span>
        </h1>
        
        <h2 className="text-xl md:text-2xl font-medium text-muted-foreground mb-8">
          AI & Machine Learning Student
        </h2>
        
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
          Motivated and enthusiastic B.Tech student specializing in Artificial Intelligence and Machine Learning. 
          Passionate about developing intelligent systems and solving real-world problems using data-driven approaches.
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full font-medium hover:bg-primary-light transition-colors"
          >
            View Projects <ArrowRight size={18} />
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/resume.pdf"
            className="flex items-center gap-2 px-8 py-3 glass rounded-full font-medium hover:bg-muted transition-colors"
          >
            Download Resume <Download size={18} />
          </motion.a>
          
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="flex items-center gap-2 px-8 py-3 border border-primary/20 rounded-full font-medium hover:bg-primary/5 transition-colors"
          >
            Contact Me <Send size={18} />
          </motion.a>
        </div>
      </motion.div>
      
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full max-w-4xl h-96 bg-primary/10 blur-[120px] rounded-full opacity-50 pointer-events-none" />
    </section>
  );
}

// components/CTA.tsx
'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="relative py-28 md:py-36">
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
      
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-teal-500/10 via-transparent to-cyan-500/5 p-12 text-center md:p-16"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,224,197,0.08)_0%,_transparent_70%)]" />
          <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-teal-500/20 blur-[100px]" />
          <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-cyan-500/20 blur-[100px]" />
          
          <div className="relative">
            <h2 className="text-3xl font-light tracking-tight text-white sm:text-4xl md:text-5xl">
              Ready to transform your energy infrastructure?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-light text-white/35">
              Join the world's leading enterprises using Nexus to power their energy operations.
            </p>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-medium text-black transition-all hover:bg-white/90"
            >
              Speak with our team
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
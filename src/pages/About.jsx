import React from 'react';
import { motion } from 'framer-motion';
import PageShell from '../components/PageShell';
import Reveal from '../components/Reveal';

const About = () => {
  return (
    <PageShell>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center"
        >
          <motion.div
            animate={{ scale: [1, 1.04, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -inset-4 bg-primary/15 rounded-3xl blur-3xl"
          />
          <div className="hero-photo-shell max-w-md">
            <img src="/tehreem.jpg" alt="Tehreem Fayyaz" className="relative w-48 sm:w-64 md:w-full max-w-md rounded-[28px] border border-white/10 shadow-xl" />
          </div>
        </motion.div>

        <div className="space-y-5 sm:space-y-6 text-center md:text-left">
          <Reveal as="h1" className="section-title" delay={0.1}>
            About Me
          </Reveal>
          <Reveal as="p" delay={0.18} className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
            I'm Tehreem Fayyaz, a MERN Stack Developer with real-world experience taking products from idea to deployment. I was the core developer of Skinzy — a live AI-powered skincare platform built for Pakistani users.
          </Reveal>
          <Reveal as="p" delay={0.26} className="text-sm sm:text-base text-[#94a3b8] leading-relaxed">
            I thrive on solving hard problems, learning fast, and writing code that actually matters. I believe great software starts with understanding people, not just technology.
          </Reveal>
          <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-4">
            {[
              { value: '5+', label: 'Projects' },
              { value: 'Live', label: 'AI Platform' },
              { value: '2+', label: 'Years Exp.' },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ y: -8, boxShadow: '0 20px 45px rgba(99, 102, 241, 0.16)' }}
                className="card stat-card p-4 sm:p-5 text-center cursor-default"
              >
                <div className="text-xl sm:text-2xl font-bold text-primary">{s.value}</div>
                <div className="text-[10px] sm:text-xs text-[#94a3b8] mt-1">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
        </div>

        {/* Experience & Education Section */}
        <div className="section-divider my-12" />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 pt-8">
          {/* Experience Column */}
          <div className="space-y-6">
            <Reveal as="h2" className="text-2xl font-bold tracking-tight mb-6">
              Professional Experience
            </Reveal>
            <div className="space-y-6 border-l border-white/10 pl-5 relative ml-2">
              {/* Exp 1 */}
              <div className="relative space-y-2">
                <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">Full-Stack Developer</h3>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">2023 - Present</span>
                </div>
                <p className="text-sm font-medium text-accent">Freelance | Remote</p>
                <ul className="list-disc list-inside text-sm text-[#94a3b8] space-y-1 pl-1">
                  <li>Delivered MERN stack web apps for clients, deployed on Vercel with CI/CD via GitHub Actions.</li>
                  <li>Built and maintained REST APIs with JWT authentication and clean middleware architecture.</li>
                </ul>
              </div>

              {/* Exp 2 */}
              <div className="relative space-y-2">
                <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-[#475569] ring-4 ring-[#475569]/10" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">Sales Representative</h3>
                  <span className="text-xs font-medium text-[#94a3b8] bg-[#1e293b] px-2.5 py-1 rounded-full border border-white/5">2023</span>
                </div>
                <p className="text-sm font-medium text-accent">NovoTech | Lahore</p>
                <ul className="list-disc list-inside text-sm text-[#94a3b8] space-y-1 pl-1">
                  <li>Consistently exceeded weekly targets; developed strong client communication and negotiation skills.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education & Certs Column */}
          <div className="space-y-6">
            <Reveal as="h2" className="text-2xl font-bold tracking-tight mb-6">
              Education & Certifications
            </Reveal>
            <div className="space-y-6 border-l border-white/10 pl-5 relative ml-2">
              {/* Edu 1 */}
              <div className="relative space-y-2">
                <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-primary ring-4 ring-primary/20" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">BS Software Engineering</h3>
                  <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20">2022 - Present</span>
                </div>
                <p className="text-sm font-medium text-accent">University of Central Punjab (UCP) | Lahore</p>
                <p className="text-sm text-[#94a3b8]">
                  <strong>Relevant Coursework:</strong> DSA, Database Systems, Web Technologies, OOP, Software Engineering.
                </p>
              </div>

              {/* Edu 2 */}
              <div className="relative space-y-2">
                <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-[#475569] ring-4 ring-[#475569]/10" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold text-white">Intermediate - Computer Science</h3>
                  <span className="text-xs font-medium text-[#94a3b8] bg-[#1e293b] px-2.5 py-1 rounded-full border border-white/5">2020 - 2022</span>
                </div>
                <p className="text-sm font-medium text-accent">Punjab College for Women | Lahore</p>
                <p className="text-sm text-[#94a3b8]">Graduated with A Grade.</p>
              </div>

              {/* Certs */}
              <div className="relative space-y-2">
                <div className="absolute -left-[26px] top-1.5 w-3 h-3 rounded-full bg-accent ring-4 ring-accent/20" />
                <h3 className="text-lg font-semibold text-white">Certifications</h3>
                <p className="text-sm text-[#94a3b8] pl-1">
                  Microsoft Office Specialist (MOS) – Certified
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
};
export default About;

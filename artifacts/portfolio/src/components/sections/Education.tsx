import { motion } from "framer-motion";
import { educationData, experienceHighlights } from "@/data/education";
import { GraduationCap, Briefcase, ChevronRight } from "lucide-react";

export function Education() {
  return (
    <section id="experience" className="py-24 bg-secondary/20 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
import { Stagger, staggerItem } from "@/components/ui/reveal";
import { educationData, experienceHighlights } from "@/data/education";
import { GraduationCap, Briefcase, ChevronRight } from "lucide-react";

export function Education() {
  return (
    <section id="experience" className="py-24 bg-secondary/20 relative">
      <div className="container px-4 md:px-6 mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Experience Highlights */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-10">
              <Briefcase className="w-8 h-8 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Experience Highlights</h2>
            </div>
            
            <Stagger className="space-y-8">
              {experienceHighlights.map((highlight, index) => (
                <motion.div key={index} variants={staggerItem} className="flex gap-4 group">
                  <div className="mt-1">
                    <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-lg text-muted-foreground group-hover:text-foreground transition-colors">
                    {highlight}
                  </p>
                </motion.div>
              ))}
            </Stagger>

            {/* Key metrics */}
            <div className="mt-12 p-6 border border-border rounded-xl bg-card">
              <div className="text-sm font-mono text-muted-foreground mb-4">Performance Metrics</div>
              <div className="space-y-3">
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">CGPA</span>
                  <span className="text-primary font-mono">3.4807 / 4.00</span>
                </div>
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">Graduated</span>
                  <span className="text-primary font-mono">2026</span>
                </div>
                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-muted-foreground">Certifications</span>
                  <span className="text-primary font-mono text-right">AWS AI Practitioner · Cisco CCNA</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-10">
              <GraduationCap className="w-8 h-8 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Education &amp; Training</h2>
            </div>
            
            <Stagger className="relative border-l border-border/50 ml-4 space-y-12 pb-4" step={0.1}>
              {educationData.map((edu) => (
                <motion.div key={edu.id} variants={staggerItem} className="relative pl-8">
                  {/* Timeline dot */}
                  <div className="absolute -left-2 top-1.5 w-4 h-4 rounded-full bg-background border-2 border-primary ring-4 ring-background"></div>
                  
                  <div className="flex flex-col">
                    <h3 className="text-xl font-bold text-foreground">{edu.degree}</h3>
                    <span className="text-primary font-medium my-1">{edu.institution}</span>
                    {edu.period && (
                      <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider mt-1">
                        {edu.period}
                      </span>
                    )}
                    <p className="text-muted-foreground mt-2 leading-relaxed">
                      {edu.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </Stagger>
          </motion.div>

        </div>
      </div>
    </section>
  );
          }

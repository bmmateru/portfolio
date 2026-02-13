"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Cloud, Shield, Network, Server } from "lucide-react";

const highlights = [
  {
    icon: Network,
    title: "Network Architecture",
    description: "Expert in designing and implementing complex network solutions including OSPF, BGP, MPLS, and VPN configurations.",
    color: "blue",
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    description: "15+ AWS certifications with deep expertise in EC2, VPC, IAM, Lambda, and containerized deployments.",
    color: "purple",
  },
  {
    icon: Shield,
    title: "Security & Compliance",
    description: "Comprehensive security expertise including firewalls, IDS/IPS, vulnerability assessments, and compliance frameworks.",
    color: "cyan",
  },
  {
    icon: Server,
    title: "DevOps & Automation",
    description: "Proficient in Terraform, CloudFormation, CI/CD pipelines, and infrastructure as code practices.",
    color: "green",
  },
];

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm font-medium mb-4">
            About Me
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Architecting the{" "}
            <span className="gradient-text">Future of Networks</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            With over a decade of experience spanning network engineering, cloud
            infrastructure, and DevOps, I bring a comprehensive approach to building
            scalable, secure, and performant systems.
          </p>
        </motion.div>

        {/* Summary Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="glass-card rounded-3xl p-8 md:p-12 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold mb-4">Results-Driven Professional</h3>
              <p className="text-gray-400 leading-relaxed mb-6">
                Extensive experience in managing technical health and improving
                networking environments. Proven ability in proactive issue resolution
                and effective internal coordination. Dedicated to ensuring cloud
                systems&apos; seamless operation, scalability, and security.
              </p>
              <div className="flex flex-wrap gap-3">
                {[
                  "Technical Leadership",
                  "Cloud Architecture",
                  "Network Security",
                  "Team Mentoring",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-full bg-dark-700 text-sm text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold gradient-text mb-2">10+</div>
                  <div className="text-gray-400">Years of Excellence</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Expertise Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="glass-card rounded-2xl p-6 group cursor-pointer"
            >
              <div
                className={`w-12 h-12 rounded-xl bg-${item.color}-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
              >
                <item.icon className={`w-6 h-6 text-${item.color}-400`} />
              </div>
              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-400">{item.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Key Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: "15+", label: "AWS Certifications" },
            { value: "95%", label: "Customer Satisfaction" },
            { value: "20%", label: "Resolution Time Reduction" },
            { value: "30%", label: "Feature Adoption Increase" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass rounded-xl p-6 text-center"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

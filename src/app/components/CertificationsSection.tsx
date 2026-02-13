"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Award,
  BadgeCheck,
  Shield,
  Cloud,
  Network,
  Server,
  ExternalLink,
} from "lucide-react";

const certifications = {
  aws: {
    title: "AWS Certifications",
    icon: Cloud,
    color: "blue",
    certs: [
      "AWS Solutions Architect – Professional",
      "AWS DevOps Engineer – Professional",
      "AWS Solutions Architect – Associate",
      "AWS SysOps Administrator – Associate",
      "AWS Developer – Associate",
      "AWS Security Specialist",
      "AWS Network Specialist",
    ],
  },
  cisco: {
    title: "Cisco Certifications",
    icon: Network,
    color: "orange",
    certs: [
      "CCNP Enterprise",
      "CCNA Security",
      "CCNA Routing & Switching",
      "Career Grade Network Specialist",
    ],
  },
  security: {
    title: "Security & Platform",
    icon: Shield,
    color: "green",
    certs: [
      "A10 Application Delivery Specialist",
      "Palo Alto Networks PCNSE",
      "Fortinet NSE 4",
      "F5 CTS/CA/CSE",
    ],
  },
};

const education = [
  {
    degree: "Bachelor of Science in Computer Science",
    school: "Western Governors University",
    status: "Currently Enrolled",
  },
];

export default function CertificationsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-24 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-sm font-medium mb-4">
            Certifications
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Professional{" "}
            <span className="gradient-text">Credentials</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Industry-recognized certifications demonstrating expertise across
            cloud, networking, and security domains.
          </p>
        </motion.div>

        {/* Certification Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {Object.entries(certifications).map(([key, category], index) => (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6 group"
            >
              {/* Header */}
              <div className="flex items-center gap-4 mb-6">
                <div
                  className={`w-12 h-12 rounded-xl bg-${category.color}-500/20 flex items-center justify-center`}
                >
                  <category.icon className={`w-6 h-6 text-${category.color}-400`} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">{category.title}</h3>
                  <div className="text-sm text-gray-400">
                    {category.certs.length} certifications
                  </div>
                </div>
              </div>

              {/* Cert List */}
              <div className="space-y-3">
                {category.certs.map((cert, certIndex) => (
                  <motion.div
                    key={cert}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.2 + certIndex * 0.05 }}
                    className="flex items-start gap-3 p-3 rounded-lg bg-dark-700/50 group-hover:bg-dark-700 transition-colors"
                  >
                    <BadgeCheck
                      className={`w-5 h-5 text-${category.color}-400 flex-shrink-0 mt-0.5`}
                    />
                    <span className="text-sm text-gray-300">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {[
            { value: "15+", label: "Total Certifications" },
            { value: "7", label: "AWS Certifications" },
            { value: "4", label: "Cisco Certifications" },
            { value: "4+", label: "Security Vendors" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              className="glass rounded-xl p-6 text-center"
              whileHover={{ scale: 1.05 }}
            >
              <div className="text-3xl font-bold gradient-text">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="glass-card rounded-2xl p-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <Award className="w-5 h-5 text-purple-400" />
            </div>
            <h3 className="text-xl font-bold">Education</h3>
          </div>

          <div className="space-y-4">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-dark-700/30"
              >
                <div>
                  <div className="font-semibold text-lg">{edu.degree}</div>
                  <div className="text-gray-400">{edu.school}</div>
                </div>
                <span className="px-4 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-sm">
                  {edu.status}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

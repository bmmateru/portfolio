"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Cloud,
  Shield,
  Code,
  Terminal,
  Database,
  Lock,
  Network,
  Server,
  ChevronRight,
} from "lucide-react";

const skillCategories = [
  {
    icon: Cloud,
    title: "AWS Cloud",
    color: "blue",
    skills: [
      { name: "EC2, S3, VPC, IAM", level: 95 },
      { name: "Lambda, API Gateway", level: 90 },
      { name: "EKS, ECS, Docker", level: 88 },
      { name: "CloudFormation, Terraform", level: 92 },
      { name: "RDS, DynamoDB", level: 85 },
      { name: "Route 53, CloudFront", level: 90 },
    ],
  },
  {
    icon: Network,
    title: "Networking",
    color: "purple",
    skills: [
      { name: "OSPF, BGP, EIGRP", level: 95 },
      { name: "MPLS, L2VPN", level: 90 },
      { name: "VLANs, STP, EtherChannel", level: 92 },
      { name: "VPN (IPSec/SSL)", level: 88 },
      { name: "TCP/IP Suite", level: 95 },
      { name: "Quality of Service (QoS)", level: 85 },
    ],
  },
  {
    icon: Shield,
    title: "Security",
    color: "cyan",
    skills: [
      { name: "Firewalls (ASA, Palo Alto)", level: 90 },
      { name: "IDS/IPS, DDoS Protection", level: 88 },
      { name: "FortiGate, Check Point", level: 85 },
      { name: "Vulnerability Assessments", level: 90 },
      { name: "Cisco ISE, NAC", level: 85 },
      { name: "DLP, SIEM", level: 82 },
    ],
  },
  {
    icon: Terminal,
    title: "DevOps & Scripting",
    color: "green",
    skills: [
      { name: "Terraform", level: 92 },
      { name: "CloudFormation", level: 88 },
      { name: "Ansible", level: 85 },
      { name: "Bash Scripting", level: 90 },
      { name: "CI/CD Pipelines", level: 88 },
      { name: "Git, GitLab", level: 92 },
    ],
  },
  {
    icon: Server,
    title: "Hardware & Tools",
    color: "orange",
    skills: [
      { name: "Cisco Routers/Switches", level: 95 },
      { name: "Juniper, Fortinet", level: 88 },
      { name: "Palo Alto Networks", level: 90 },
      { name: "F5 Load Balancers", level: 85 },
      { name: "Wireshark, SolarWinds", level: 90 },
      { name: "Infoblox, Netbox", level: 82 },
    ],
  },
  {
    icon: Database,
    title: "Identity & Access",
    color: "pink",
    skills: [
      { name: "Active Directory", level: 88 },
      { name: "SAML, OpenID Connect", level: 85 },
      { name: "Cisco ISE", level: 90 },
      { name: "RADIUS, LDAP", level: 85 },
      { name: "RBAC, SSO", level: 88 },
      { name: "Multi-Factor Auth", level: 85 },
    ],
  },
];

const certifications = [
  "AWS Solutions Architect (Professional)",
  "AWS DevOps Engineer (Professional)",
  "AWS SysOps Administrator",
  "AWS Security Specialty",
  "AWS Network Specialty",
  "CCNP Enterprise",
  "CCNA Security",
  "A10 Application Delivery",
];

export default function SkillsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState(0);

  const IconComponent = skillCategories[activeCategory].icon;
  const activeColor = skillCategories[activeCategory].color;

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-dark-800 to-dark-900" />
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-400 text-sm font-medium mb-4">
            Technical Skills
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Comprehensive{" "}
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            Deep technical knowledge spanning cloud infrastructure, network
            architecture, security, and DevOps practices.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Category Selection */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-1 space-y-3"
          >
            {skillCategories.map((category, index) => (
              <motion.button
                key={category.title}
                onClick={() => setActiveCategory(index)}
                className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                  activeCategory === index
                    ? `bg-${category.color}-500/20 border border-${category.color}-500/50`
                    : "bg-dark-800/50 border border-transparent hover:border-gray-700"
                }`}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className={`w-10 h-10 rounded-lg bg-${category.color}-500/20 flex items-center justify-center`}
                >
                  <category.icon className={`w-5 h-5 text-${category.color}-400`} />
                </div>
                <span className="flex-1 text-left font-medium"
                >{category.title}</span>
                <ChevronRight
                  className={`w-5 h-5 transition-transform ${
                    activeCategory === index ? "rotate-90" : ""
                  } ${activeCategory === index ? `text-${category.color}-400` : "text-gray-600"}`}
                />
              </motion.button>
            ))}

            {/* Certifications Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-8 p-6 rounded-2xl glass-card"
            >
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Lock className="w-5 h-5 text-amber-400" />
                Certifications
              </h3>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert) => (
                  <motion.span
                    key={cert}
                    className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-xs text-amber-300"
                    whileHover={{ scale: 1.05 }}
                  >
                    {cert}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Skill Bars */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-2 glass-card rounded-2xl p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div
                className={`w-12 h-12 rounded-xl bg-${activeColor}-500/20 flex items-center justify-center`}
              >
                <IconComponent className={`w-6 h-6 text-${activeColor}-400`} />
              </div>
              <div>
                <h3 className="text-xl font-bold">
                  {skillCategories[activeCategory].title}
                </h3>
                <p className="text-sm text-gray-400">
                  {skillCategories[activeCategory].skills.length} skills
                </p>
              </div>
            </div>

            <div className="space-y-6">
              {skillCategories[activeCategory].skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">{skill.name}</span>
                    <span className="text-sm text-gray-400">{skill.level}%</span>
                  </div>
                  <div className="h-2 bg-dark-700 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full bg-gradient-to-r from-${activeColor}-500 to-${activeColor}-400 rounded-full`}
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { value: "15+", label: "AWS Cloud Services" },
            { value: "50+", label: "Technical Skills" },
            { value: "8+", label: "Certifications" },
            { value: "6+", label: "Core Technologies" },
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
      </div>
    </section>
  );
}

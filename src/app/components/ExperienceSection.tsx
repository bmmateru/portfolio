"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  Briefcase,
  Calendar,
  MapPin,
  ChevronDown,
  ChevronUp,
  Award,
} from "lucide-react";

const experiences = [
  {
    title: "Sr. Network Engineer/Team Lead",
    company: "Zipply Fiber",
    location: "Seattle, WA",
    period: "07/2023 – Present",
    type: "current",
    highlights: [
      "Served as a cornerstone for escalating network issues, ensuring timely and effective responses for business operations",
      "Led the end-to-end deployment of firewall solutions, ensuring robust network security",
      "Designed and implemented cross-cloud network solutions to optimize connectivity and performance",
      "Organized the network into OSPF areas, including backbone, distribution, and access areas",
      "Enhanced network availability through highly available and redundant products and technology",
      "Utilized BGP to distribute traffic across multiple data centers and exchange routing information with other ISPs",
      "Created and maintained comprehensive network documentation, maps, and processes",
      "Mentored and trained junior network engineers, enhancing team capabilities and knowledge sharing",
    ],
  },
  {
    title: "Sr. Solutions Engineer/Team Lead",
    company: "Wiz (Pre-sales B2B Startup)",
    location: "Seattle, WA",
    period: "12/2022 – June 2023",
    type: "past",
    highlights: [
      "Spearheaded the implementation of robust DevSecOps processes, ensuring security of the software supply chain",
      "Led and mentored a team of 5 engineers, providing training and guidance for high-escalated issues",
      "Delivered comprehensive onboarding mentorship and enablement workshops to empower customers",
      "Collaborated with sales and engineering teams, translating technical features into business benefits",
      "Drove a 30% increase in customer-driven feature enhancements and reduced support cases by 15%",
      "Reduced operational costs by 10% while supporting business growth in fast-paced startup environment",
      "Maintained 95% customer satisfaction rating as highest point of escalation",
    ],
  },
  {
    title: "Sr. Solutions Engineer",
    company: "F5 Networks",
    location: "Seattle, WA",
    period: "02/2022 - 12/2022",
    type: "past",
    highlights: [
      "Designed and deployed high-availability next-generation networks and cloud networks",
      "Acted as primary point of contact for technical health issues for commercial customers",
      "Trained partners and customers on F5's security offerings for modern security challenges",
      "Led sales process by securing technical validation, resulting in 25% increase in closed deals",
      "Provided architecture guidance across solutions, enhancing effectiveness by 60%",
      "Increased customer engagement by 20% through effective technical presentations",
    ],
  },
  {
    title: "Sr. Cloud Operations Engineer",
    company: "Amazon Web Services (AWS)",
    location: "Seattle, WA",
    period: "05/2019 – 02/2022",
    type: "past",
    highlights: [
      "Pivotal role in customers' DevSecOps journey with AWS Global Managed Services",
      "Championed design and implementation of DevOps best practices and CI/CD standards",
      "Developed Runbooks for Change Management, Incident Response, and Alert Monitoring",
      "Designed and coordinated Disaster Recovery solutions meeting RTO/RPO requirements",
      "Created and managed container clusters (Docker/K8) across multiple regions/accounts",
      "Designed portable infrastructure code using Terraform and CloudFormation",
      "Mentored and developed fresh graduates through training and knowledge sharing",
    ],
  },
  {
    title: "Network Engineer III",
    company: "A10 Networks",
    location: "Cary, NC",
    period: "02/2016 – 05/2019",
    type: "past",
    highlights: [
      "Provided enterprise solutions for critical secure application services",
      "Implemented DDoS protection with SSLi solution for complex network deployments",
      "Worked with networking NOC teams on routing and switching solutions (BGP, OSPF)",
      "Provided after-hours support for 24x7 maintenance and support contracts",
      "Escalated and coordinated complex issues to L3 Engineering teams",
      "Supported team members with training and product understanding",
    ],
  },
  {
    title: "Security Engineer II",
    company: "Cisco Systems",
    location: "Morrisville, NC",
    period: "12/2014 – 02/2016",
    type: "past",
    highlights: [
      "Resolved technical issues utilizing resources from multiple business units",
      "Designed and repaired network servers ensuring appropriate hardware and software",
      "Maintained customer contact and provided status updates for all outstanding issues",
      "Identified client needs for additional company services and product development",
      "Assisted customers in understanding security risks and mitigation strategies",
      "Collaborated with development teams for verified software problems and patches",
    ],
  },
];

export default function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedIndex, setExpandedIndex] = useState(0);

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 bg-dark-900" />
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-500/20 to-transparent hidden md:block" />

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm font-medium mb-4">
            Work Experience
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Professional{" "}
            <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-3xl mx-auto">
            A decade of experience across top technology companies, from Cisco and
            AWS to innovative startups like Wiz and Zipply Fiber.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-cyan-500 hidden md:block" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-0 md:pl-16"
              >
                {/* Timeline Dot */}
                <div
                  className={`absolute left-0 md:left-6 top-6 w-4 h-4 rounded-full border-4 border-dark-900 hidden md:block ${
                    exp.type === "current"
                      ? "bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.5)]"
                      : "bg-blue-500"
                  }`}
                />

                {/* Card */}
                <motion.div
                  className={`glass-card rounded-2xl overflow-hidden ${
                    expandedIndex === index ? "ring-1 ring-blue-500/50" : ""
                  }`}
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.2 }}
                >
                  {/* Header */}
                  <button
                    onClick={() =>
                      setExpandedIndex(expandedIndex === index ? -1 : index)
                    }
                    className="w-full p-6 flex items-start gap-4 text-left"
                  >
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                        exp.type === "current"
                          ? "bg-green-500/20"
                          : "bg-blue-500/20"
                      }`}
                    >
                      <Briefcase
                        className={`w-6 h-6 ${
                          exp.type === "current"
                            ? "text-green-400"
                            : "text-blue-400"
                        }`}
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold">{exp.title}</h3>
                        {exp.type === "current" && (
                          <span className="px-2 py-0.5 rounded-full bg-green-500/20 text-green-400 text-xs font-medium">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                        <span className="flex items-center gap-1">
                          <Award className="w-4 h-4" />
                          {exp.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {exp.period}
                        </span>
                      </div>
                    </div>

                    <motion.div
                      animate={{
                        rotate: expandedIndex === index ? 180 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    </motion.div>
                  </button>

                  {/* Expanded Content */}
                  <motion.div
                    initial={false}
                    animate={{
                      height: expandedIndex === index ? "auto" : 0,
                      opacity: expandedIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-gray-800">
                      <ul className="space-y-3">
                        {exp.highlights.map((highlight, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: i * 0.05 }}
                            className="flex items-start gap-3 text-gray-300"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                            <span>{highlight}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="glass-card rounded-2xl p-8 inline-block">
            <p className="text-gray-400 text-lg">
              Over{" "}
              <span className="gradient-text font-bold">10 years</span> of experience
              across{" "}
              <span className="gradient-text font-bold">6 companies</span>,
              delivering exceptional results in network engineering, cloud
              operations, and technical leadership.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

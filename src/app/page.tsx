"use client";

import { motion } from "framer-motion";
import {
  ChevronDown,
  Mail,
  Phone,
  Linkedin,
  Cloud,
  Shield,
  Network,
  Server,
  Code,
  Award,
  Briefcase,
  Download,
  ExternalLink,
} from "lucide-react";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";
import Navigation from "./components/Navigation";

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-900 text-white overflow-x-hidden">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <HeroSection />

      {/* About Section */}
      <AboutSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Experience Section */}
      <ExperienceSection />

      {/* Certifications Section */}
      <CertificationsSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 text-center text-gray-400 border-t border-gray-800">
        <p className="font-mono text-sm">
          &copy; {new Date().getFullYear()} Bernard Materu. Built with Next.js & Tailwind CSS.
        </p>
      </footer>
    </main>
  );
}

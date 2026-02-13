import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bernard Materu | Senior Network Engineer & Cloud Specialist",
  description:
    "Results-driven Senior Network Engineer with 10+ years of experience in network architecture, cloud infrastructure (AWS), and DevOps. Expert in OSPF, BGP, cloud security, and automation.",
  keywords: [
    "Network Engineer",
    "Cloud Engineer",
    "DevOps",
    "AWS",
    "Cisco",
    "Network Security",
    "Infrastructure",
    "Terraform",
    "Automation",
  ],
  authors: [{ name: "Bernard Materu" }],
  openGraph: {
    title: "Bernard Materu | Senior Network Engineer",
    description:
      "Results-driven Senior Network Engineer with 10+ years of experience in network architecture, cloud infrastructure, and DevOps.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

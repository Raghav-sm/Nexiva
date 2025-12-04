import {
  Cloud,
  Shield,
  Lock,
  Server,
  Globe,
  Cpu,
  Activity,
  CheckCircle,
  ArrowRight,
  Database,
  Network,
  Code,
  Layers,
} from "lucide-react";

export interface ServiceData {
  id: string;
  title: string;
  tagline: string;
  overview: string;
  solutions: {
    title: string;
    description: string;
    icon: any;
  }[];
  process: {
    step: string;
    title: string;
    description: string;
  }[];
  techStack: string[];
  benefits: string[];
  caseStudy?: {
    client: string;
    metric: string;
    description: string;
  };
  faq: {
    question: string;
    answer: string;
  }[];
}

export const SERVICE_DATA: Record<string, ServiceData> = {
  "cloud-infrastructure": {
    id: "cloud-infrastructure",
    title: "Cloud Infrastructure",
    tagline: "Resilient. Scalable. Future-Proof.",
    overview:
      "We architect and deploy cloud-native environments that serve as the backbone of modern enterprise. Our approach prioritizes high availability, automated scaling, and cost-efficiency without compromising on performance.",
    solutions: [
      {
        title: "Cloud Migration",
        description:
          "Seamless transition of legacy on-premise systems to AWS, Azure, or GCP with zero downtime strategies.",
        icon: Cloud,
      },
      {
        title: "Serverless Architecture",
        description:
          "Event-driven compute models that scale to zero, reducing operational overhead and infrastructure costs.",
        icon: Cpu,
      },
      {
        title: "Multi-Cloud Strategy",
        description:
          "Redundant, vendor-agnostic architectures that prevent lock-in and maximize global availability.",
        icon: Globe,
      },
      {
        title: "DevOps & CI/CD",
        description:
          "Automated pipelines that accelerate deployment cycles from days to minutes.",
        icon: Activity,
      },
    ],
    process: [
      {
        step: "01",
        title: "Audit & Assessment",
        description:
          "We analyze your current infrastructure, identifying bottlenecks and security gaps.",
      },
      {
        step: "02",
        title: "Architecture Design",
        description:
          "Our engineers draft a blueprint optimized for your specific load and compliance needs.",
      },
      {
        step: "03",
        title: "Migration & Build",
        description:
          "Iterative deployment using Infrastructure as Code (Terraform/Ansible).",
      },
      {
        step: "04",
        title: "Optimization",
        description: "Continuous monitoring and cost-tuning post-launch.",
      },
    ],
    techStack: [
      "AWS",
      "Azure",
      "Kubernetes",
      "Docker",
      "Terraform",
      "Ansible",
      "Prometheus",
      "Grafana",
    ],
    benefits: [
      "99.99% Guaranteed Uptime",
      "Automatic Scaling on Demand",
      "30-40% Reduction in OpEx",
      "Global Content Delivery",
    ],
    caseStudy: {
      client: "FinTech Unicorn",
      metric: "500% throughput increase",
      description:
        "Re-architected a monolithic banking core into microservices, enabling real-time transaction processing for 5M+ users.",
    },
    faq: [
      {
        question: "How long does a typical migration take?",
        answer:
          "Timelines vary by complexity. A lift-and-shift can take 2-4 weeks, while a complete refactor may take 3-6 months. We provide a detailed roadmap during the audit phase.",
      },
      {
        question: "Do you support hybrid cloud setups?",
        answer:
          "Yes. We specialize in bridging on-premise data centers with public cloud resources using secure VPNs and Direct Connect.",
      },
    ],
  },
  "enterprise-security": {
    id: "enterprise-security",
    title: "Enterprise Security",
    tagline: "Zero Trust. Zero Compromise.",
    overview:
      "In an era of sophisticated cyber threats, we build fortresses around your data. Our security protocols are integrated directly into the development lifecycle (DevSecOps), ensuring compliance and resilience from day one.",
    solutions: [
      {
        title: "Penetration Testing",
        description:
          "Rigorous ethical hacking to identify vulnerabilities before bad actors do.",
        icon: Shield,
      },
      {
        title: "Compliance Audits",
        description:
          "Full preparation and remediation for SOC2, HIPAA, GDPR, and ISO 27001 certifications.",
        icon: Lock,
      },
      {
        title: "Identity Management",
        description:
          "Centralized IAM/SSO implementations using Auth0 or Okta with strict RBAC policies.",
        icon: Server,
      },
      {
        title: "Threat Detection",
        description:
          "24/7 SIEM monitoring and automated incident response workflows.",
        icon: Activity,
      },
    ],
    process: [
      {
        step: "01",
        title: "Vulnerability Scan",
        description:
          "Automated and manual scanning of all external and internal assets.",
      },
      {
        step: "02",
        title: "Hardening",
        description:
          "Patching systems, closing open ports, and enforcing encryption standards.",
      },
      {
        step: "03",
        title: "Policy Implementation",
        description:
          "Rolling out Zero Trust access controls and employee security training.",
      },
      {
        step: "04",
        title: "Red Teaming",
        description:
          "Simulated attacks to test the resilience of the new defenses.",
      },
    ],
    techStack: [
      "CrowdStrike",
      "Splunk",
      "Auth0",
      "SonarQube",
      "Burp Suite",
      "HashiCorp Vault",
      "Cloudflare",
    ],
    benefits: [
      "Bank-Grade Encryption",
      "Full Compliance Readiness",
      "Real-time Threat Mitigation",
      "Secure Remote Access",
    ],
    caseStudy: {
      client: "Healthcare Provider",
      metric: "100% HIPAA Compliance",
      description:
        "Secured patient data for a hospital network across 12 locations, passing federal audits with zero non-conformities.",
    },
    faq: [
      {
        question: "What is Zero Trust?",
        answer:
          "Zero Trust is a security framework requiring all users, whether in or outside the organization's network, to be authenticated, authorized, and continuously validated.",
      },
      {
        question: "Can you help with emergency incident response?",
        answer:
          "Yes, we offer retainer packages for immediate deployment in the event of a breach or ransomware attack.",
      },
    ],
  },
};

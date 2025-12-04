import { NavItem, Service, Metric, Testimonial, TeamMember } from "../types";
import { Cloud, Shield, Code2, BarChart3, Cpu, Globe2 } from "lucide-react";

export const COMPANY_NAME = "Nexiva IT Solutions";
export const TAGLINE = "Innovating What Comes Next";

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", path: "/" },
  { label: "Services", path: "/services" },
  { label: "Careers", path: "/careers" }, // Added Careers
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export interface ServiceWithImage extends Service {
  imageUrl: string;
}

export const SERVICES: ServiceWithImage[] = [
  {
    id: "cloud-infrastructure",
    title: "Cloud Infrastructure",
    description:
      "Scalable, secure, and resilient cloud architectures designed for high-performance enterprise workloads.",
    icon: Cloud,
    tags: ["AWS", "Azure", "Kubernetes"],
    imageUrl:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
  },
  {
    id: "cybersecurity",
    title: "Enterprise Security",
    description:
      "Advanced threat protection, compliance auditing, and zero-trust architecture implementation.",
    icon: Shield,
    tags: ["SOC2", "Pen Testing", "Zero Trust"],
    imageUrl:
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "software-dev",
    title: "Custom Software",
    description:
      "Full-cycle software development delivering robust, scalable applications tailored to your business needs.",
    icon: Code2,
    tags: ["React", "Node.js", "Microservices"],
    imageUrl:
      "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "data-analytics",
    title: "Data Analytics",
    description:
      "Transform raw data into actionable insights with our advanced BI and predictive modeling solutions.",
    icon: BarChart3,
    tags: ["BigQuery", "ML/AI", "ETL"],
    imageUrl:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "iot-solutions",
    title: "IoT Engineering",
    description:
      "End-to-end IoT solutions connecting devices, data, and people to drive operational efficiency.",
    icon: Cpu,
    tags: ["MQTT", "Edge Computing", "Sensors"],
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: "digital-transform",
    title: "Digital Transformation",
    description:
      "Strategic consulting to modernize legacy systems and embrace digital-first business models.",
    icon: Globe2,
    tags: ["Legacy Migration", "Agile", "Consulting"],
    imageUrl:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop",
  },
];

export const METRICS: Metric[] = [
  { value: "98%", label: "Client Retention" },
  { value: "500+", label: "Projects Delivered" },
  { value: "24/7", label: "Support Coverage" },
  { value: "15+", label: "Years Experience" },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Nexiva transformed our legacy infrastructure into a modern cloud powerhouse. Their attention to security and scalability is unmatched.",
    author: "Sarah Jenkins",
    role: "CTO",
    company: "FinTech Global",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "2",
    quote:
      "The level of technical expertise the team brought to our AI integration project was impressive. They delivered ahead of schedule.",
    author: "David Chen",
    role: "VP of Engineering",
    company: "HealthCore Systems",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "3",
    quote:
      "Professional, reliable, and truly innovative. Nexiva isn't just a vendor; they are a strategic partner for our growth.",
    author: "Elena Rodriguez",
    role: "Director of Operations",
    company: "Logistics One",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
  },
];

export const TEAM: TeamMember[] = [
  {
    id: "1",
    name: "James Wilson",
    role: "Chief Executive Officer",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=800&auto=format&fit=crop",
    bio: "Visionary leader with 20+ years in enterprise IT and cloud strategy.",
  },
  {
    id: "2",
    name: "Dr. Anita Gupta",
    role: "Head of AI & Data",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop",
    bio: "PhD in Machine Learning, leading our data science initiatives.",
  },
  {
    id: "3",
    name: "Robert Thorne",
    role: "VP of Engineering",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=800&auto=format&fit=crop",
    bio: "Expert in distributed systems and high-scale architecture.",
  },
  {
    id: "4",
    name: "Emily Chang",
    role: "Director of Security",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=800&auto=format&fit=crop",
    bio: "Cybersecurity veteran ensuring zero-trust compliance for all clients.",
  },
];

export const HISTORY = [
  {
    year: "2008",
    title: "The Foundation",
    description:
      "Founded in a small San Francisco loft with a vision to simplify enterprise complexity.",
  },
  {
    year: "2012",
    title: "Cloud First Expansion",
    description:
      "Launched dedicated AWS and Azure divisions, becoming a premier cloud partner.",
  },
  {
    year: "2016",
    title: "Global Footprint",
    description:
      "Opened offices in London and Singapore to support our growing international client base.",
  },
  {
    year: "2020",
    title: "AI & Data Integration",
    description:
      "Established the Nexiva AI Lab to spearhead predictive analytics and machine learning solutions.",
  },
  {
    year: "2024",
    title: "Next Generation",
    description:
      "Launching our proprietary autonomous infrastructure platform, setting new industry standards.",
  },
];

export const JOB_OPENINGS = [
  {
    id: "jr-swe",
    title: "Jr. Software Engineer",
    type: "Full-time",
    location: "Bengaluru / Hybrid",
    postedAt: "2 days ago",
    isNew: true,
    description:
      "We are looking for a passionate Junior Engineer to join our frontend team. You will be working directly with React, TypeScript, and Tailwind to build pixel-perfect enterprise interfaces.",
    requirements: [
      "1+ years experience with React.js",
      "Strong understanding of HTML/CSS/JavaScript",
      "Familiarity with Git and Agile workflows",
      "Willingness to learn new modern stacks",
    ],
  },
  {
    id: "sr-swe",
    title: "Senior Software Engineer",
    type: "Full-time",
    location: "Remote",
    postedAt: "1 week ago",
    isNew: false,
    description:
      "Join our core platform team to architect scalable microservices. You will lead code reviews, design system architecture, and mentor junior developers.",
    requirements: [
      "5+ years experience in Full Stack Development",
      "Expertise in Node.js, Cloud (AWS/Azure), and Database design",
      "Experience with System Design and Scalability",
      "Strong leadership and communication skills",
    ],
  },
  {
    id: "devops",
    title: "DevOps Specialist",
    type: "Contract",
    location: "Remote",
    postedAt: "3 days ago",
    isNew: false,
    description:
      "Help us streamline our CI/CD pipelines and infrastructure automation. You will be responsible for maintaining 99.99% uptime for our global clients.",
    requirements: [
      "Experience with Docker, Kubernetes, and Terraform",
      "Deep knowledge of AWS services (EC2, S3, RDS)",
      "Scripting skills in Python or Bash",
      "Security-first mindset",
    ],
  },
];

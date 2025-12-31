import {
  Download,
  Code,
  Clock,
  GitCommit,
  CheckCircle2,
  CheckCheckIcon,
  Server,
  Layers,
  Database,
  Cloud,
  GitBranch,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import SectionTitle from "@/components/ui/SectionTitle";

const stats = [
  { icon: Clock, value: "2+", label: "Years of Experience" },
  { icon: Code, value: "100k+", label: "Lines of Code Written" },
  { icon: GitCommit, value: "1k+", label: "Code Contributions" },
];

const expertise = [
  {
    title: "Backend & Microservices",
    desc: "Designing scalable APIs and service-oriented architectures",
    icon: Server,
  },
  {
    title: "System Design",
    desc: "Scalable, reliable systems using proven design patterns",
    icon: Layers,
  },
  {
    title: "DSA & Problem Solving",
    desc: "Efficient algorithms and structured problem-solving approaches",
    icon: Cpu,
  },
  {
    title: "Database Engineering",
    desc: "Data modeling, indexing strategies, and performance optimization",
    icon: Database,
  },
  {
    title: "Cloud & Distributed Systems",
    desc: "Building cloud-native, distributed, and resilient applications",
    icon: Cloud,
  },
  {
    title: "DevOps & CI/CD",
    desc: "Automated pipelines, deployments, and reliable delivery workflows",
    icon: GitBranch,
  },
];


const About = () => {
  return (
    <Layout>
      <section className="min-h-screen pt-28 pb-20 px-4">
        <div className="container mx-auto max-w-5xl">
          <SectionTitle
            title="My Digital Identity"
            subtitle="Get to know me better — More than just a role, this is my journey!"
          />

          {/* Career Objective */}
          <div className="glass-card p-6 md:p-8 mb-12 hover-lift">
            <h3 className="text-xl md:text-2xl font-semibold text-primary mb-4">
              Career Objective
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Build scalable, high-quality software solutions while continuously
              learning and applying emerging technologies, with a strong
              interest in AI and modern engineering practices.
            </p>

            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <CheckCheckIcon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Work on real-world, challenging problems and contribute to
                  impactful products.
                </span>
              </li>

              <li className="flex items-start gap-3">
                <CheckCheckIcon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Write clean, efficient, and maintainable code while supporting
                  sound architectural decisions.
                </span>
              </li>
            </ul>
          </div>

          {/* Professional Summary */}

          <div className="glass-card p-6 md:p-8 mb-12 hover-lift">
            <h3 className="text-xl md:text-2xl font-semibold text-primary mb-4">
              Professional Summary
            </h3>

            <p className="text-muted-foreground leading-relaxed mb-4">
              Software Engineer with 2+ years of experience building scalable
              and reliable backend systems. I focus on designing clean,
              maintainable solutions using modern backend technologies and
              microservices architecture, with a strong emphasis on performance
              and long-term scalability.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              I actively explore AI as a productivity and learning tool, using
              it to streamline workflows, automate repetitive tasks, and improve
              how I design and deliver software while staying grounded in solid
              engineering fundamentals.
            </p>

            <ul className="space-y-3 text-muted-foreground mb-6">
              <li className="flex items-start gap-2">
                <CheckCheckIcon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Build and maintain scalable backend systems using
                  microservices architecture
                </span>
              </li>

              <li className="flex items-start gap-2">
                <CheckCheckIcon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Write clean, efficient, and maintainable code with a focus on
                  system reliability
                </span>
              </li>

              <li className="flex items-start gap-2">
                <CheckCheckIcon className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>
                  Leverage AI tools to enhance development workflows and
                  continuous learning
                </span>
              </li>
            </ul>

            <p className="text-muted-foreground leading-relaxed">
              I enjoy solving real-world problems, contributing to architectural
              discussions, and collaborating with teams that value clean code,
              ownership, and continuous improvement. My goal is to build
              software that is not only functional, but reliable, scalable, and
              meaningful.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="glass-card p-6 text-center hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <stat.icon className="w-10 h-10 text-primary mx-auto mb-4" />
                <p className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="glass-card p-6 md:p-8 mb-12 hover-lift">
            <h3 className="text-xl md:text-2xl font-semibold text-primary mb-6">
              Education
            </h3>
            <div className="space-y-6">
              <div className="border-l-2 border-primary/50 pl-6">
                <h4 className="text-lg font-semibold text-foreground">
                  Bachelor of Technology in Computer Science & Engineering
                </h4>
                <p className="text-primary">
                  Dr. A. P. J. Abdul Kalam Technical University
                </p>
                <p className="text-sm text-muted-foreground">2019 - 2023</p>

                <div className="flex flex-wrap gap-2 mt-1">
                  {[
                    "Data Structures & Algorithms",
                    "Database Management Systems",
                    "Computer Networks",
                    "Software Engineering",
                    "Operating Systems",
                    "Artificial Intelligence & Machine Learning",
                  ].map((subject) => (
                    <span
                      key={subject}
                      className="flex items-center px-2 py-1 text-xs bg-surface border border-border/50 rounded-md text-muted-foreground"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Strengths & Values */}
          <div className="glass-card p-6 md:p-8 mb-12">
            <h3 className="text-xl md:text-2xl font-semibold text-primary mb-8">
              Technical Expertise & Core Skills
            </h3>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {expertise.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="group rounded-xl border border-border/50 bg-surface p-4
             hover:border-primary/50 hover:bg-primary/5
             transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className="flex h-8 w-8 items-center justify-center
                 rounded-full bg-primary/10
                 border border-primary/20 shrink-0"
                      >
                        <Icon className="h-3.5 w-3.5 text-primary/80" />
                      </div>

                      <div>
                        <h4 className="font-medium text-foreground group-hover:text-primary">
                          {item.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Resume */}
          <div className="text-center">
            <Button variant="glow" size="xl" asChild>
              <a
                href="https://drive.google.com/file/d/1owOquKqxmfci3gXbyk1VBqpwG_m-ON77/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Download size={22} />
                Download Resume
              </a>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
